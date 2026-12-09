declare global { interface Window { PagefindUI?: new (options: { element: string }) => object } }
window.addEventListener('DOMContentLoaded', () => {
  if (window.PagefindUI) new window.PagefindUI({ element: '#search' });
});
export {};
