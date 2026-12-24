// Only surface changes the publisher explicitly describes. The source remains the full record.
const rules = [
  { label: 'Performance and crashes', terms: /\b(crash(?:es|ing)?|frame.?rate|stutter|performance|freez(?:e|ing)|memory leak)\b/i },
  { label: 'Saves and progression', terms: /\b(save(?:game| file)?s?|quests?|progression|soft.?lock|checkpoints?|objective)\b/i },
  { label: 'Online play', terms: /\b(matchmaking|multiplayer|cross.?play|connect(?:ion|ivity)|servers?|party invites?|co.?op)\b/i },
  { label: 'Combat and builds', terms: /\b(weapons?|skills?|spells?|damage|cooldown|armor|armour|combat|boss(?:es)?|blocking|parry)\b/i },
  { label: 'Controls and accessibility', terms: /\b(controller|keybind|inputs?|remapping|subtitles?|accessibility|dead.?zone)\b/i },
  { label: 'Interface and display', terms: /\b(interface|inventory|tooltips?|menu|display|resolution|rendering|textures?|HUD|brightness|graphics)\b/i },
  { label: 'Trade and settlement', terms: /\b(trade|trading|settlements?|tariffs?|treasury|market|villagers?|fields?|crop|production|demesnes?|horses?|oxen)\b/i },
];

const act = /^(?:[-•]\s*)?(?:fix(?:ed|es)|resolv(?:ed|es)|address(?:ed|es)|add(?:ed|s)|improv(?:ed|es)|adjust(?:ed|s)|chang(?:ed|es)|increas(?:ed|es)|decreas(?:ed|es)|reduc(?:ed|es)|correct(?:ed|s)|remov(?:ed|es)|rebalanc(?:ed|es))\b/i;
const promotion = /\b(?:livestream|streaming event|livestream recap|trailer|community update|community spotlight|anniversary sale|giveaway|merchandise|vinyl|keycap|twitch drops|discount|wishlist|microtransactions|maintenance notice)\b/i;
const relevant = /\b(?:patch|hotfix|update|release|launch|version|ver|expansion)\b/i;

export function eligibleTitle(title) {
  return relevant.test(title) && !promotion.test(title);
}

export function releaseKey(title) {
  const version = title.match(/\b\d+\.\d+(?:\.\d+){0,2}\b/)?.[0];
  const hotfix = title.match(/\bhotfix\s+#?(\d+)\b/i)?.[1];
  const preview = /\b(beta|preview|test build|testing)\b/i.test(title) ? 'preview:' : '';
  return version ? preview + version : hotfix ? 'hotfix:' + hotfix : undefined;
}

export function releaseHighlights(title, contents) {
  if (!eligibleTitle(title)) return;
  const lines = contents
    .replace(/\[(img|previewyoutube|video|code|quote)(?:[ =][^\]]*)?\][\s\S]*?\[\/\1\]/gi, '')
    .replace(/\[(?:\/?(?:h[1-6]|p|list|olist|table|tr|td)|\*|\/\*)[^\]]*\]/gi, '\n')
    .replace(/\[\/?(?:b|i|u|s|url|spoiler)(?:=[^\]]+)?\]/gi, '')
    .split(/\r?\n|(?<=[.!?])\s+(?=[A-Z])/)
    .map(line => line.replace(/\s+/g, ' ').trim())
    .filter(line => act.test(line) && !/https?:|[\[\]<>]|…|\b(subject to change|coming soon|we plan|could|may be added)\b/i.test(line))
    .map(line => ({ line, matched: rules.filter(rule => rule.terms.test(line)) }))
    .filter(item => item.matched.length);
  const first = lines.find(({ line }) => {
    const words = line.split(/\s+/).length;
    return line.length >= 21 && line.length <= 155 && words >= 5 && words <= 15;
  });
  if (!first) return;
  const topics = [...new Set([first, ...lines].flatMap(item => item.matched.map(rule => rule.label)))].slice(0, 4);
  return { excerpt: first.line.replace(/^[-•]\s*/, ''), topics, preview: /\b(beta|preview|test build|testing)\b/i.test(title) };
}

export function dispatchSummary(highlights) {
  const tags = new Intl.ListFormat('en', { style: 'long' }).format(highlights.topics.map(topic => topic.toLowerCase()));
  return 'The studio’s ' + (highlights.preview ? 'test-build notes flag changes to ' : 'release notes flag changes to ') + tags + '.';
}
