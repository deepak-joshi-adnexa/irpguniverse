import tseslint from 'typescript-eslint';

export default tseslint.config(
  { ignores: ['source/**', 'public/**', 'dist/**', '.astro/**', '.tooling/**'] },
  ...tseslint.configs.recommended.map(config => ({ ...config, files: ['**/*.ts'] })),
);
