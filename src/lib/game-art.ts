import { existsSync } from 'node:fs';

export function gameArt(slug: string) {
  if (!/^[a-z0-9-]+$/.test(slug)) return {};
  const path = '/game-art/' + slug;
  return {
    image: existsSync('public' + path + '.webp') ? path + '.webp' : undefined,
    logo: existsSync('public' + path + '-logo.webp') ? path + '-logo.webp' : undefined,
  };
}
