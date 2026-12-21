const sb = supabase.createClient("https://urfumtljzwzyizhmzwlv.supabase.co", "sb_publishable_-b59pJ2NL2OQ0Q5ZQRlSnQ_FIKiVydn");
const el = (id) => document.getElementById(id);
let timer = null;

async function carregar() {
  const { data, error } = await sb.from("contestacao_painel").select("atualizado_em,dados").eq("id", 1).maybeSingle();
  if (error) { el("conteudo").textContent = "Não consegui ler os dados: " + error.message; return; }
  const d = (data && data.dados) || {};
  if (!d.html_main) { el("conteudo").textContent = "O computador dos robôs ainda não enviou o painel."; return; }
  el("conteudo").innerHTML = d.html_main;   // HTML montado pelo painel_robos.py (textos já escapados lá)
  const t = new Date(data.atualizado_em);
  const velho = Date.now() - t.getTime() > 5 * 60000;
  el("atualizado").textContent = "· " + (velho ? "sem atualizar desde " : "atualizado às ") + t.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
  if (window.lucide) lucide.createIcons();
}

async function mostrar() {
  const { data } = await sb.auth.getSession();
  const logado = !!data.session;
  el("login").hidden = logado; el("app").hidden = !logado;
  clearInterval(timer);
  if (logado) { await carregar(); timer = setInterval(carregar, 60000); if (typeof U !== "undefined" && U.listar) U.iniciar(); }
  if (window.lucide) lucide.createIcons();
}

el("login").addEventListener("submit", async (e) => {
  e.preventDefault(); el("lerro").textContent = "";
  const { error } = await sb.auth.signInWithPassword({ email: el("em").value.trim(), password: el("pw").value });
  if (error) { el("lerro").textContent = "E-mail ou senha incorretos."; return; }
  el("pw").value = ""; mostrar();
});
el("bt-sair").onclick = async () => { await sb.auth.signOut(); mostrar(); };
mostrar();
// área de usuários (administradores)
const s1 = document.createElement("script"); s1.src = "usuarios.js?v=1";
s1.onload = () => { const s2 = document.createElement("script"); s2.src = "usuarios2.js?v=1"; s2.onload = () => mostrar(); document.body.append(s2); };
document.body.append(s1);
