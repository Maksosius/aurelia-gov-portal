const entityMap: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
  '/': '&#x2F;'
};

export function encodeHtml(input: string): string {
  return input.replace(/[&<>"'/]/g, (char) => entityMap[char] ?? char);
}

export function normalizeText(input: string, maxLength = 500): string {
  return input.trim().replace(/\s+/g, ' ').slice(0, maxLength);
}
