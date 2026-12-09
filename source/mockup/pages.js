// Shared behaviour for the inner pages: theme toggle and spoiler reveal.
const th = document.getElementById('theme');
if (th) th.onclick = () => {
  const light = document.documentElement.dataset.theme === 'light';
  document.documentElement.dataset.theme = light ? '' : 'light';
  th.textContent = light ? '☾' : '☀';
};
document.querySelectorAll('.spoil button').forEach(b => b.onclick = () => b.parentElement.classList.add('open'));
