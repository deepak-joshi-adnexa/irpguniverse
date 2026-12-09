module.exports = { ci: {
  collect: {
    startServerCommand: 'npm run start',
    startServerReadyPattern: 'listening',
    url: ['http://localhost:4321/','http://localhost:4321/games/elden-ring/','http://localhost:4321/games/elden-ring/boss/','http://localhost:4321/news/','http://localhost:4321/legal/privacy/'],
    numberOfRuns: 1,
  },
  assert: { assertions: {
    'categories:performance': ['error',{minScore:0.90}],
    'categories:accessibility': ['error',{minScore:0.95}],
    'categories:best-practices': ['error',{minScore:0.95}],
    'categories:seo': ['error',{minScore:0.95}],
  }},
  upload: { target: 'filesystem', outputDir: '.lighthouseci/reports' },
}};
