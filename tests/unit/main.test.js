import { describe, it, expect } from 'vitest';
import { formatGreeting, init } from '../../src/js/main.js';
describe('main.js utilities', () => {
  it('trims whitespace and formats the greeting', () => {
    expect(formatGreeting('  My Portfolio  ')).toBe('Welcome to My Portfolio');
  });
  it('marks the document root as JS-ready on init', () => {
    init();
    expect(document.documentElement.dataset.jsReady).toBe('true');
  });
});
