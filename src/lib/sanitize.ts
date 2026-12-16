import DOMPurify from 'dompurify';

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function sanitizeHref(rawHref: string): string | null {
  const trimmed = rawHref.trim();
  if (trimmed.startsWith('mailto:')) return trimmed;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.href;
    }
  } catch {
    return null;
  }
  return null;
}

function formatInline(escapedLine: string): string {
  return escapedLine
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_m, label: string, url: string) => {
      const safe = sanitizeHref(url);
      if (!safe) return label;
      const attrs = safe.startsWith('mailto:')
        ? ''
        : ' target="_blank" rel="noopener noreferrer"';
      return `<a href="${escapeHtml(safe)}"${attrs}>${label}</a>`;
    });
}

/**
 * Convert markdown-lite text into sanitized HTML via DOMPurify.
 * All raw text is HTML-escaped before formatting, then filtered by DOMPurify.
 */
export function renderSafeMarkdownLite(rawText: string): string {
  const lines = String(rawText || '').replace(/\r\n/g, '\n').split('\n');
  const htmlChunks: string[] = [];
  let activeList: 'ul' | 'ol' | null = null;

  const closeList = () => {
    if (activeList) {
      htmlChunks.push(`</${activeList}>`);
      activeList = null;
    }
  };

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) {
      closeList();
      continue;
    }

    const ulMatch = /^[-*]\s+(.+)$/.exec(trimmed);
    const olMatch = /^\d+\.\s+(.+)$/.exec(trimmed);

    if (ulMatch) {
      if (activeList !== 'ul') {
        closeList();
        activeList = 'ul';
        htmlChunks.push('<ul>');
      }
      htmlChunks.push(`<li>${formatInline(escapeHtml(ulMatch[1]))}</li>`);
    } else if (olMatch) {
      if (activeList !== 'ol') {
        closeList();
        activeList = 'ol';
        htmlChunks.push('<ol>');
      }
      htmlChunks.push(`<li>${formatInline(escapeHtml(olMatch[1]))}</li>`);
    } else {
      closeList();
      htmlChunks.push(`<p>${formatInline(escapeHtml(trimmed))}</p>`);
    }
  }

  closeList();

  return DOMPurify.sanitize(htmlChunks.join(''), {
    ALLOWED_TAGS: ['p', 'ul', 'ol', 'li', 'strong', 'code', 'a', 'br'],
    ALLOWED_ATTR: ['href', 'target', 'rel'],
  });
}
