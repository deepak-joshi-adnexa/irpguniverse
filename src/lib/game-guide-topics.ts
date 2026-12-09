export const specialistTopics = {
  boss: 'Boss strategies',
  build: 'Character builds',
  endings: 'Ending requirements',
} as const;

export const specialistRoute = /^\/games\/[a-z0-9-]+\/(?:boss|build|endings)\/$/;
