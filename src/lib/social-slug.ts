/**
 * Converts any link type directly to a clean alphanumeric slug without any aliases.
 */
export function socialSlug(type: string): string {
  return (type || '')
    .trim()
    .toLowerCase()
    .replace(/\+/g, 'plus')
    .replace(/\./g, 'dot')
    .replace(/[^a-z0-9]/g, '');
}
