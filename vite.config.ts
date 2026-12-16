import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { Readable } from 'node:stream';

const GEMINI_MODEL = 'gemini-3.5-flash-lite';
const GEMINI_BASE = 'https://generativelanguage.googleapis.com/v1beta/models';

/**
 * Local dev-only middleware that serves POST /api/chat by reading GEMINI_API_KEY
 * from .env / .env.local on the server side so the key never enters the browser.
 */
function geminiDevMiddleware(apiKey: string): Plugin {
  return {
    name: 'gemini-dev-api-proxy',
    configureServer(server) {
      server.middlewares.use('/api/chat', async (req, res) => {
        if (req.method !== 'POST') {
          res.statusCode = 405;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ error: 'Method not allowed' }));
          return;
        }

        if (!apiKey) {
          res.statusCode = 500;
          res.setHeader('Content-Type', 'application/json');
          res.end(
            JSON.stringify({
              error: 'Missing GEMINI_API_KEY in .env or .env.local',
            })
          );
          return;
        }

        try {
          const chunks: Buffer[] = [];
          for await (const chunk of req) {
            chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
          }
          const rawBody = Buffer.concat(chunks).toString('utf-8');
          const parsed = JSON.parse(rawBody);

          const upstreamRes = await fetch(
            `${GEMINI_BASE}/${GEMINI_MODEL}:streamGenerateContent?alt=sse`,
            {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                'x-goog-api-key': apiKey,
              },
              body: JSON.stringify({
                systemInstruction: parsed.systemInstruction,
                contents: parsed.contents,
                generationConfig: parsed.generationConfig ?? {
                  temperature: 0.3,
                  maxOutputTokens: 512,
                },
              }),
            }
          );

          res.statusCode = upstreamRes.status;
          res.setHeader(
            'Content-Type',
            upstreamRes.headers.get('content-type') || 'application/json'
          );

          if (!upstreamRes.body) {
            res.end();
            return;
          }

          const nodeStream = Readable.fromWeb(
            upstreamRes.body as unknown as import('node:stream/web').ReadableStream
          );
          nodeStream.pipe(res);
        } catch (err) {
          res.statusCode = 502;
          res.setHeader('Content-Type', 'application/json');
          res.end(
            JSON.stringify({
              error: err instanceof Error ? err.message : 'Upstream proxy error',
            })
          );
        }
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const geminiKey = (env.GEMINI_API_KEY || '').trim();

  return {
    base: './',
    plugins: [react(), geminiDevMiddleware(geminiKey)],
    build: {
      sourcemap: false,
      rollupOptions: {
        output: {
          manualChunks: {
            'react-vendor': ['react', 'react-dom'],
            motion: ['framer-motion', 'lenis'],
            three: ['three', '@react-three/fiber', '@react-three/drei'],
          },
        },
      },
    },
  };
});
