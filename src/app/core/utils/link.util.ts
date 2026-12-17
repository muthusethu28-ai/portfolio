/**
 * Matches the placeholder tokens used across portfolio.data.ts:
 * YOUR_*, YOUR-*, example.com and [bracketed] values.
 */
const PLACEHOLDER_PATTERN = /YOUR[_A-Z-]+|example\.com|\[[^\]]+\]/;

export function isPlaceholderValue(value: string): boolean {
  return PLACEHOLDER_PATTERN.test(value);
}
