if (process.env.DATABASE_URL) {
  await import('./scripts/migrate.ts');
}
await import('./scripts/start.mjs');
