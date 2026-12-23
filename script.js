"use strict";
const $ = (s) => document.querySelector(s);
const el = (tag, texto, classe) => {
  const e = document.createElement(tag);
  if (texto) e.textContent = texto;
  if (classe) e.className = classe;
  return e;
};
// cria um parágrafo que entende tags como <span>
const paragrafo = (html) => {
  const p = el("p");
  p.innerHTML = html;
  return p;
};
const plural = (n, um, varios) => `${n} ${n === 1 ? um : varios}`;

$("[data-nome]").textContent = CONFIG.nome;
CONFIG.carta.forEach((t) => $("#carta").append(paragrafo(t)));
$("#carta").append(el("p", CONFIG.assinatura, "assinatura"));
$("#final").innerHTML = CONFIG.final || "";

CONFIG.momentos.forEach((m) => {
  const item = el("li");
  const img = el("img");
  img.alt = m.quando;
  img.loading = "lazy";
  img.addEventListener("error", () => img.remove());
  img.src = m.foto;
  item.append(el("h3", m.quando), img, paragrafo(m.frase));
  $("#linha").append(item);
});

const inicio = new Date(CONFIG.inicio);
function somarMeses(data, n) {
  const d = new Date(data);
  d.setDate(1);
  d.setMonth(d.getMonth() + n);
  const ultimo = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
  d.setDate(Math.min(data.getDate(), ultimo));
  return d;
}
function contar() {
  const agora = new Date();
  let meses = (agora.getFullYear() - inicio.getFullYear()) * 12 + agora.getMonth() - inicio.getMonth();
  if (somarMeses(inicio, meses) > agora) meses--;
  const resto = Math.max(0, agora - somarMeses(inicio, meses));
  const s = Math.floor(resto / 1000);
  $("#tempo").textContent = `${plural(Math.floor(meses / 12), "ano", "anos")}, ${plural(meses % 12, "mês", "meses")} e ${plural(Math.floor(s / 86400), "dia", "dias")}`;
  $("#relogio").textContent = `e mais ${Math.floor(s / 3600) % 24}h ${Math.floor(s / 60) % 60}min ${s % 60}s`;
}
contar();
setInterval(contar, 1000);

$("#envelope").addEventListener("click", () => {
  $("#envelope").classList.add("aberto");
  setTimeout(() => {
    $("#conteudo").hidden = false;
    $("#carta").focus({ preventScroll: true });
    $("#carta").scrollIntoView({ behavior: "smooth" });
  }, 700);
});

$("#amo").addEventListener("click", () => {
  for (let i = 0; i < 40; i++) {
    const c = el("span", "♥", "coracao");
    c.setAttribute("aria-hidden", "true");
    c.style.left = `${Math.random() * 95}vw`;
    c.style.fontSize = `${1 + Math.random() * 1.8}rem`;
    c.style.animationDelay = `${Math.random() * 1.5}s`;
    c.addEventListener("animationend", () => c.remove());
    document.body.append(c);
  }
});