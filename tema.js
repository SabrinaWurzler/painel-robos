const H = document.documentElement;
try {
  const t = localStorage.getItem('painel-tema') || 'dark';
  H.classList.remove('dark','light'); H.classList.add(t);
  const a = localStorage.getItem('painel-a') || '';
  if (a) H.classList.add(a);
} catch (e) {}
function logo() {
  document.querySelectorAll('img.logo').forEach(i => i.src = H.classList.contains('light')
    ? 'https://designsystem.novapromotora.com/logo/nova-azul.svg'
    : 'https://designsystem.novapromotora.com/logo/nova-principal.svg');
}
logo();
document.getElementById('bt-tema').onclick = () => {
  const novo = H.classList.contains('light') ? 'dark' : 'light';
  H.classList.remove('dark','light'); H.classList.add(novo); logo();
  try { localStorage.setItem('painel-tema', novo); } catch (e) {}
};
document.querySelectorAll('[data-a]').forEach(b => b.onclick = () => {
  H.classList.remove('a1','a2'); if (b.dataset.a) H.classList.add(b.dataset.a);
  try { localStorage.setItem('painel-a', b.dataset.a); } catch (e) {}
});
