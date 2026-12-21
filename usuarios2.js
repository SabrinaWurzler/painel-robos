// Lista de usuários (continuação de usuarios.js)
U.listar = async () => {
  const tb = el("u-lista").tBodies[0]; tb.innerHTML = "<tr><td colspan=4>Carregando…</td></tr>";
  try {
    const { usuarios } = await U.chamar({ acao: "listar" });
    tb.replaceChildren(...usuarios.map((u) => {
      const tr = document.createElement("tr"), td = () => tr.appendChild(document.createElement("td"));
      td().textContent = u.email + (u.voce ? " (você)" : "");
      const sel = document.createElement("select");
      for (const p of ["operacional", "administrador"]) sel.add(new Option(p === "administrador" ? "Administrador" : "Operacional", p));
      sel.value = u.administrador ? "administrador" : "operacional"; sel.disabled = u.voce;
      sel.onchange = async () => { try { await U.chamar({ acao: "perfil", id: u.id, perfil: sel.value }); U.msg("Perfil alterado."); } catch (e) { U.msg(e.message, 1); U.listar(); } };
      td().append(sel);
      td().textContent = u.ultimo_acesso ? new Date(u.ultimo_acesso).toLocaleString("pt-BR") : "nunca entrou";
      const a = td();
      const ns = document.createElement("button"); ns.textContent = "Nova senha";
      ns.onclick = async () => { if (!confirm("Gerar nova senha para " + u.email + "?")) return;
        try { const r = await U.chamar({ acao: "nova_senha", id: u.id }); U.senha(r.email, r.senha); U.msg(""); } catch (e) { U.msg(e.message, 1); } };
      a.append(ns);
      if (!u.voce) { const rm = document.createElement("button"); rm.textContent = "Remover";
        rm.onclick = async () => { if (!confirm("Remover o acesso de " + u.email + "? Isso não tem volta.")) return;
          try { await U.chamar({ acao: "remover", id: u.id }); U.msg("Acesso removido."); U.listar(); } catch (e) { U.msg(e.message, 1); } };
        a.append(" ", rm); }
      return tr;
    }));
  } catch (e) { tb.innerHTML = ""; U.msg(e.message, 1); }
};
