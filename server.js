async function start() {
  if (process.env.DATABASE_URL) {
    await import('./scripts/migrate.ts');
  }
  await import('./scripts/start.mjs');
}

start().catch(error => {
  console.error('IRPGUniverse could not start:', error instanceof Error ? error.name : 'UnknownError');
  process.exitCode = 1;
});
