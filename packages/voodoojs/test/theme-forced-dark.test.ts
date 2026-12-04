/**
 * Regression: browsers that force dark pages repainted the light theme.
 *
 * Opera GX "Force dark pages", Chromium Auto Dark Mode and Samsung Internet
 * darken any page that does not opt out. A visitor who picked light on such a
 * browser saw a gray page with white text, and the toggle looked broken.
 * `color-scheme: only light` is the opt out, and a `<meta name="color-scheme">`
 * in the page has to say the same thing.
 */

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const root = () => document.documentElement;
let meta: HTMLMetaElement;

/** A fresh copy of the module, so no earlier choice leaks between tests. */
async function freshTheme() {
  vi.resetModules();
  return (await import('../src/storage')).theme;
}

beforeEach(() => {
  localStorage.clear();
  vi.stubGlobal('matchMedia', (query: string) => ({
    matches: query.includes('dark'),
    media: query,
    addEventListener() {},
    removeEventListener() {},
    addListener() {},
    removeListener() {},
  }));
  meta = document.createElement('meta');
  meta.name = 'color-scheme';
  meta.content = 'light dark';
  document.head.appendChild(meta);
});

afterEach(() => {
  vi.unstubAllGlobals();
  localStorage.clear();
  meta.remove();
  root().removeAttribute('data-theme');
  root().style.removeProperty('color-scheme');
});

describe('a theme the visitor picked', () => {
  it('forbids the browser from forcing its own scheme on light', async () => {
    const theme = await freshTheme();
    theme.set('light');
    expect(root().style.colorScheme).toBe('only light');
    expect(meta.content).toBe('only light');
  });

  it('does the same for dark', async () => {
    const theme = await freshTheme();
    theme.set('dark');
    expect(root().style.colorScheme).toBe('only dark');
    expect(meta.content).toBe('only dark');
  });

  it('leaves the meta alone while nobody has chosen', async () => {
    const theme = await freshTheme();
    theme.init();
    expect(meta.content).toBe('light dark');
  });
});
