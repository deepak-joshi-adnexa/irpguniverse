declare global { interface Window { PagefindUI?: new (options: { element: string }) => { triggerSearch(value: string): void } } }
window.addEventListener('DOMContentLoaded', () => {
  if (!window.PagefindUI) return;
  const search = new window.PagefindUI({ element: '#search' });
  document.querySelector('#search input')?.setAttribute('aria-label', 'Search the Codex');
  const query = new URLSearchParams(location.search).get('q');
  if (query) search.triggerSearch(query.slice(0, 200));
});
export {};
