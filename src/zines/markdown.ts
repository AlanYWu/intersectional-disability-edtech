/**
 * Tiny inline-markdown renderer for zine body text.
 * Supports: **bold**, *italic*, [link](url), and double-newline paragraph breaks.
 * Escapes HTML before substitution.
 */
function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function inline(text: string): string {
  let out = escapeHtml(text);
  out = out.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  out = out.replace(/\*([^*]+?)\*/g, "<em>$1</em>");
  out = out.replace(
    /\[([^\]]+)\]\(([^)]+)\)/g,
    (_m, label, href) => `<a href="${escapeHtml(href)}">${label}</a>`,
  );
  return out;
}

export function renderInline(text: string): string {
  return inline(text);
}

export function renderBlock(text: string): string {
  return text
    .split(/\n\s*\n/)
    .map((para) => `<p>${inline(para.replace(/\n/g, "<br/>"))}</p>`)
    .join("\n");
}
