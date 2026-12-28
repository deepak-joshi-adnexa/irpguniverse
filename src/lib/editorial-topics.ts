import type { z } from 'zod';
import type { newsBriefingSchema } from '../content/config';
import briefings from '../content/news-briefings.json';

export type EditorialStory = z.infer<typeof newsBriefingSchema>;
type TopicId = NonNullable<EditorialStory['topics']>[number];
export type EditorialTopic = { id: TopicId; label: string; title: string; description: string; summary: string; stories: string[] };

export const editorialTopics: EditorialTopic[] = [
  {
    id: 'whats-hot', label: 'What’s hot', title: 'What’s Hot in Gaming',
    description: 'See what players are talking about, with source-backed coverage of active events, platform changes and upcoming games.',
    summary: 'The ballots, launch debates and game changes driving the conversation.',
    stories: ['warstead-multiplayer-three-maps-first-match', 'where-winds-meet-jiangnan-hangzhou-unlock'],
  },
  {
    id: 'upcoming', label: 'Upcoming', title: 'Upcoming Games and Release Dates',
    description: 'Track upcoming PC and console games by publisher-announced date, platform and whether each release is Early Access or a full launch.',
    summary: 'Find your next game and see exactly which platforms and editions are scheduled.',
    stories: [],
  },
  {
    id: 'fan-questions', label: 'Fan questions', title: 'Gaming Questions, Answered',
    description: 'Get researched answers to practical gaming questions about co-op, crossplay, Steam saves, game editions and PC settings.',
    summary: 'Can we play together? Will my save carry over? Start with the answer.',
    stories: ['steam-deck-offline-mode-after-disconnect'],
  },
  {
    id: 'updates', label: 'What’s new', title: 'What’s New in Gaming',
    description: 'Read the latest gaming news on RPG patches, PC and handheld updates, and expansion releases that change how you play.',
    summary: 'See what shipped, what changed, and what to check before you play.',
    stories: [],
  },
];

export const topicPath = (id: TopicId) => '/news/topics/' + id + '/';

const editorialStories: EditorialStory[] = (briefings as EditorialStory[])
  .filter(story => story.publishedAt && story.image && story.kind)
  .sort((a, b) => Date.parse(b.publishedAt!) - Date.parse(a.publishedAt!));

export function topicsForStory(story: EditorialStory) {
  return editorialTopics.filter(topic => story.topics?.includes(topic.id)
    || topic.stories.includes(story.id)
    || (topic.id === 'fan-questions' && story.kind === 'Explainer'
      && story.game === 'pc-gaming' && story.id !== 'same-usb-c-different-transfer-speeds' && !story.topics?.length)
    || (topic.id === 'updates' && story.kind === 'News'
      && story.game !== 'space-science' && !story.topics?.length));
}

export function storiesForTopic(topic: EditorialTopic) {
  const stories = editorialStories.filter(story => topicsForStory(story).includes(topic));
  return topic.id === 'upcoming'
    ? stories.sort((a, b) => (a.release?.date ?? '').localeCompare(b.release?.date ?? ''))
    : stories;
}

export function scheduledReleases(stories: EditorialStory[], today = new Date().toISOString().slice(0, 10)) {
  return stories.filter(story => story.release && story.release.date >= today);
}
