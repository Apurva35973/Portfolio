/**
 * Cloudflare Worker Proxy for Gemini API
 * Keeps GEMINI_API_KEY secret on the server side while serving a GitHub Pages frontend.
 *
 * Environment variables / secrets:
 * - GEMINI_API_KEY (Secret): set via `npx wrangler secret put GEMINI_API_KEY`
 * - ALLOWED_ORIGIN (Var): e.g. "https://apurva35973.github.io"
 */

const MODEL = 'gemini-3.5-flash-lite';
const GEMINI_BASE = 'https://generativelanguage.googleapis.com/v1beta/models';
const MAX_TURNS_MESSAGES = 22;
const MAX_PAYLOAD_BYTES = 32768;

function getCorsHeaders(origin, allowedOrigin) {
  const isLocal =
    origin &&
    (origin.startsWith('http://localhost:') ||
      origin.startsWith('http://127.0.0.1:'));
  const isAllowed =
    origin && (origin === allowedOrigin || isLocal || allowedOrigin === '*');

  return {
    'Access-Control-Allow-Origin': isAllowed ? origin : allowedOrigin || 'null',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Max-Age': '86400',
    Vary: 'Origin',
  };
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin') || '';
    const allowedOrigin = env.ALLOWED_ORIGIN || 'https://portfolio.shindeapurva84.workers.dev';
    const corsHeaders = getCorsHeaders(origin, allowedOrigin);

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders });
    }

    if (request.method !== 'POST') {
      return new Response(JSON.stringify({ error: 'Method not allowed' }), {
        status: 405,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    if (!env.GEMINI_API_KEY) {
      return new Response(
        JSON.stringify({ error: 'Server missing GEMINI_API_KEY secret' }),
        {
          status: 500,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }

    // Enforce origin check when Origin header is present
    const isLocal =
      origin.startsWith('http://localhost:') ||
      origin.startsWith('http://127.0.0.1:');
    if (origin && origin !== allowedOrigin && !isLocal && allowedOrigin !== '*') {
      return new Response(JSON.stringify({ error: 'Origin not allowed' }), {
        status: 403,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    try {
      const rawBody = await request.text();
      if (rawBody.length > MAX_PAYLOAD_BYTES) {
        return new Response(JSON.stringify({ error: 'Payload too large' }), {
          status: 413,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }

      const body = JSON.parse(rawBody);
      if (!Array.isArray(body.contents) || body.contents.length === 0) {
        return new Response(JSON.stringify({ error: 'Invalid contents array' }), {
          status: 400,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }

      const trimmedContents = body.contents.slice(-MAX_TURNS_MESSAGES);

      const upstreamBody = {
        systemInstruction: body.systemInstruction,
        contents: trimmedContents,
        generationConfig: {
          temperature: 0.3,
          maxOutputTokens: 512,
        },
      };

      const upstreamUrl = `${GEMINI_BASE}/${MODEL}:streamGenerateContent?alt=sse`;
      const upstreamRes = await fetch(upstreamUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': env.GEMINI_API_KEY,
        },
        body: JSON.stringify(upstreamBody),
      });

      const responseHeaders = new Headers(corsHeaders);
      responseHeaders.set(
        'Content-Type',
        upstreamRes.headers.get('Content-Type') || 'application/json'
      );

      return new Response(upstreamRes.body, {
        status: upstreamRes.status,
        headers: responseHeaders,
      });
    } catch {
      return new Response(JSON.stringify({ error: 'Invalid request payload' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }
  },
};
