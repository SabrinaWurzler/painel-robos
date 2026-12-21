function desenhar(linha) {
  const d = (linha && linha.dados) || {};
  if (!d.robos) { $("#cards").replaceChildren(h("p", "vazio", "O computador dos robôs ainda não enviou dados.")); return; }
  const velho = Date.now() - new Date(linha.atualizado_em).getTime() > 5 * 60000;
  const hr = new Date(linha.atualizado_em).toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
  $("#hora").textContent = (velho ? "Sem atualizar desde " : "Atualizado às ") + hr;
  const t = d.total || {};
  $("#kpis").replaceChildren(kpi("Robôs ligados", d.ligados), kpi("Cadastradas hoje", t.ok), kpi("Já estavam na Storm", t.ja),
    kpi("Com erro", t.erro, "bad"), kpi("Régua em branco", t.regua, "warn"));
  $("#cards").replaceChildren(...d.robos.map((r) => {
    const [rot, tom] = ST[r.chave] || [r.texto || "—", ""];
    const c = h("article", "card" + (tom === "bad" ? " bad" : ""));
    const top = h("div", "t"); const st = h("span", "st"); st.append(h("i", "dot " + (velho ? "warn" : tom)), document.createTextNode(velho ? rot + " (antigo)" : rot));
    top.append(h("span", "n", r.nome), st); c.append(top);
    c.append(h("div", "m", (r.texto || "") + " · última atividade " + (r.ultima && r.ultima !== "—" ? "às " + r.ultima : "hoje: nenhuma")));
    if (r.agora) c.append(h("div", "m", "Agora: " + r.agora));
    const k = r.cont || {};
    c.append(h("div", "m", `${NF.format(k.ok || 0)} cadastradas · ${NF.format(k.ja || 0)} já estavam · ${NF.format(k.erro || 0)} erro(s)` + (k.regua ? ` · ${k.regua} régua em branco` : "")));
    if (r.erro) c.append(h("div", "err", (r.erro_hora ? r.erro_hora + " · " : "") + r.erro));
    return c;
  }));
  const tb = $("#pend tbody"), p = d.pendencias || [];
  if (!p.length) { const tr = h("tr"); const td = h("td", "vazio", "Nenhum erro ou pendência hoje."); td.colSpan = 6; tr.append(td); tb.replaceChildren(tr); }
  else tb.replaceChildren(...p.map((x) => { const tr = h("tr");
    [x.hora, x.robo, x.ade, x.cliente, x.resultado, x.detalhe].forEach((v, i) => tr.append(h("td", i === 4 ? (/RÉGUA/.test(v || "") ? "r-regua" : "r-erro") : "", v || ""))); return tr; }));
}

