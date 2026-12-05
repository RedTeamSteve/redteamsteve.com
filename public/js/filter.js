// Filters the lab grid by OWASP LLM risk.
const buttons = document.querySelectorAll('[data-filter]');
buttons.forEach((b) => b.addEventListener('click', () => {
  const f = b.dataset.filter;
  buttons.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
  document.querySelectorAll('[data-owasp]').forEach((card) => {
    card.hidden = f !== 'all' && card.dataset.owasp !== f;
  });
}));
