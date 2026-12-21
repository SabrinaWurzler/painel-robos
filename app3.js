async function carregar() {
  const { data, error } = await sb.from("contestacao_painel").select("atualizado_em,dados").eq("id", 1).maybeSingle();
  if (error) { $("#hora").textContent = "Não consegui ler os dados: " + error.message; return; }
  desenhar(data);
}

let timer = null;
async function mostrar() {
  const { data } = await sb.auth.getSession();
  const logado = !!data.session;
  $("#login").hidden = logado; $("#app").hidden = !logado;
  if (logado) { await carregar(); clearInterval(timer); timer = setInterval(carregar, 60000); }
  else clearInterval(timer);
  lucide.createIcons();
}

$("#login").addEventListener("submit", async (e) => {
  e.preventDefault(); $("#lerro").textContent = "";
  const { error } = await sb.auth.signInWithPassword({ email: $("#em").value.trim(), password: $("#pw").value });
  if (error) { $("#lerro").textContent = "E-mail ou senha incorretos."; return; }
  $("#pw").value = ""; mostrar();
});
$("#bt-sair").onclick = async () => { await sb.auth.signOut(); mostrar(); };
mostrar();
