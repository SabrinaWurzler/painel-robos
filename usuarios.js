// Área de usuários (só para administradores): criar login, trocar perfil, nova senha, remover.
// Usa a função "usuarios" do Supabase (a mesma do Gestão à vista).
const U = {};
U.css = `#u-dlg{border:0;padding:0;background:transparent;color:inherit;max-width:760px;width:94vw}
#u-dlg::backdrop{background:rgba(0,0,0,.55)}#u-box{padding:1.4rem;max-height:86vh;overflow:auto}
.dark #u-box{background:#111a28}.light #u-box{background:#f4f6fa}
#u-box h2{margin:0 0 .3rem}#u-box form{display:flex;gap:.5rem;flex-wrap:wrap;margin:.8rem 0}
#u-box input,#u-box select{font:inherit;font-size:16px;min-height:40px;padding:0 .7rem;border-radius:.7rem;border:1px solid rgba(127,140,160,.4);background:transparent;color:inherit}
#u-box input{flex:1;min-width:14rem}#u-box button{font:inherit;cursor:pointer;min-height:40px;padding:0 .9rem;border-radius:.7rem;border:1px solid rgba(127,140,160,.4);background:transparent;color:inherit}
#u-box .prim{background:#3D7BFF;border-color:#3D7BFF;color:#fff}#u-msg{min-height:1.3em;font-size:.85rem}
#u-senha{padding:.8rem;border-radius:.8rem;background:rgba(61,123,255,.15);margin:.6rem 0;font-size:.9rem}
#u-lista td{font-size:.8rem}#u-lista select,#u-lista button{min-height:34px;font-size:.8rem}`;
U.chamar = async (corpo) => {
  const { data, error } = await sb.functions.invoke("usuarios", { body: corpo });
  if (error) { let m = error.message; try { m = (await error.context.json()).erro || m; } catch (e) {} throw new Error(m); }
  if (data && data.erro) throw new Error(data.erro);
  return data;
};
U.msg = (t, ruim) => { const m = el("u-msg"); m.textContent = t; m.style.color = ruim ? "#ff6b62" : ""; };
U.senha = (email, senha) => {
  const b = el("u-senha"); b.hidden = false;
  b.replaceChildren(document.createTextNode("Senha de " + email + ": "));
  const s = document.createElement("b"); s.textContent = senha; b.append(s, " ");
  const c = document.createElement("button"); c.type = "button"; c.textContent = "Copiar";
  c.onclick = () => navigator.clipboard.writeText(senha).then(() => c.textContent = "Copiada");
  b.append(c, document.createElement("br"), "Passe essa senha para a pessoa. Ela não aparece de novo.");
};
U.montar = () => {
  if (el("u-dlg")) return;
  const st = document.createElement("style"); st.textContent = U.css; document.head.append(st);
  const d = document.createElement("dialog"); d.id = "u-dlg";
  d.innerHTML = `<div id="u-box" class="glass"><h2>Usuários</h2>
  <p style="margin:0;opacity:.75;font-size:.85rem">Logins valem para este painel e para o Gestão à vista.</p>
  <form id="u-form"><input id="u-email" type="email" placeholder="e-mail da pessoa" required>
  <select id="u-perfil"><option value="operacional">Operacional</option><option value="administrador">Administrador</option></select>
  <button class="prim" type="submit">Criar login</button></form>
  <div id="u-senha" hidden></div><div id="u-msg"></div>
  <table id="u-lista"><thead><tr><th>E-mail</th><th>Perfil</th><th>Último acesso</th><th></th></tr></thead><tbody></tbody></table>
  <p style="text-align:right"><button type="button" id="u-fechar">Fechar</button></p></div>`;
  document.body.append(d);
  el("u-fechar").onclick = () => d.close();
  el("u-form").onsubmit = async (e) => { e.preventDefault(); U.msg("Criando…");
    try { const r = await U.chamar({ acao: "criar", email: el("u-email").value, perfil: el("u-perfil").value });
      U.senha(r.email, r.senha); U.msg("Login criado."); el("u-email").value = ""; U.listar(); } catch (er) { U.msg(er.message, 1); } };
};
U.iniciar = async () => {
  if (el("bt-usuarios")) return;
  const { data } = await sb.rpc("sou_admin");
  if (!data) return;
  const b = document.createElement("button"); b.id = "bt-usuarios"; b.setAttribute("aria-label", "Usuários");
  b.innerHTML = '<i data-lucide="users"></i> Usuários';
  el("bt-sair").before(b);
  b.onclick = () => { U.montar(); el("u-senha").hidden = true; U.msg(""); el("u-dlg").showModal(); U.listar(); };
  if (window.lucide) lucide.createIcons();
};
