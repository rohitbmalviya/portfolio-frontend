import { describe, expect, it } from 'vitest';
import { socialSlug } from '@/lib/social-slug';

describe('socialSlug', () => {
  it('correctly cleans brand names directly to slugs without aliases', () => {
    expect(socialSlug('figma')).toBe('figma');
    expect(socialSlug('reddit')).toBe('reddit');
    expect(socialSlug('leetcode')).toBe('leetcode');
    expect(socialSlug('medium')).toBe('medium');
    expect(socialSlug('github')).toBe('github');
    expect(socialSlug('linkedin')).toBe('linkedin');
  });

  it('normalizes spaces, uppercase, and special characters', () => {
    expect(socialSlug('  LeetCode  ')).toBe('leetcode');
    expect(socialSlug('Reddit!')).toBe('reddit');
    expect(socialSlug('Hacker-Rank')).toBe('hackerrank');
    expect(socialSlug('Twitter')).toBe('twitter');
    expect(socialSlug('Blogger')).toBe('blogger');
  });
});
