const URL_SB = "https://urfumtljzwzyizhmzwlv.supabase.co";
const CHAVE = "sb_publishable_-b59pJ2NL2OQ0Q5ZQRlSnQ_FIKiVydn";
const sb = supabase.createClient(URL_SB, CHAVE);
const $ = (s) => document.querySelector(s);
const NF = new Intl.NumberFormat("pt-BR");
const h = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
const raiz = document.documentElement;
const guard = (k, v) => { try { v === undefined ? null : localStorage.setItem(k, v); return localStorage.getItem(k); } catch (e) { return null; } };

// tema e acessibilidade (A / A+ / A++)
const aplicarLogo = () => document.querySelectorAll("img.logo").forEach((i) => i.src =
  "https://designsystem.novapromotora.com/logo/" + (raiz.dataset.theme === "light" ? "nova-azul.svg" : "nova-principal.svg"));
raiz.dataset.theme = guard("pr-tema") || "dark";
raiz.dataset.escala = guard("pr-escala") || "0";
aplicarLogo();
$("#bt-tema").onclick = () => { raiz.dataset.theme = raiz.dataset.theme === "light" ? "dark" : "light"; guard("pr-tema", raiz.dataset.theme); aplicarLogo(); };
const rotA = ["A", "A+", "A++"];
$("#bt-a").textContent = rotA[+raiz.dataset.escala];
$("#bt-a").onclick = () => { const n = (+raiz.dataset.escala + 1) % 3; raiz.dataset.escala = n; guard("pr-escala", String(n)); $("#bt-a").textContent = rotA[n]; };

const ST = { ok: ["Ligado", "ok"], rodando: ["Rodando agora", "ok"], espera: ["Esperando a Storm", "warn"],
  atencao: ["Precisa de você", "bad"], fim: ["Rodou e terminou", "ok"], sem: ["Sem sinal", "bad"] };

function kpi(rot, v, tom) { const k = h("div", "kpi glass" + (tom && v ? " " + tom : "")); k.append(h("span", "", rot), h("b", "", NF.format(v || 0))); return k; }

