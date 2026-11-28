// ELSP Eletrônica São Paulo — interações do site
// Número do WhatsApp: só números, com 55 + DDD (ex.: "5511999999999"). Vazio = o WhatsApp abre pra escolher o contato.
const WHATSAPP = "5519981280141";

const linkZap = (texto) => (WHATSAPP ? `https://wa.me/${WHATSAPP}` : "https://wa.me/") + (texto ? `?text=${encodeURIComponent(texto)}` : "");

// ── logo: copia a do topo para o contato e o rodapé ──
const logo = document.querySelector(".logo-novo");
["contatoLogo", "rodapeLogo"].forEach((id) => document.getElementById(id).appendChild(logo.cloneNode(true)));

// ── faixa de fotos (duplicada pra rolar sem emenda) ──
const FOTOS = ["f6-convexo", "f2-banner", "f4-luva", "f1-trackball", "f5-sala", "f3-medico", "f7-transdutores"];
document.getElementById("trilho").innerHTML = [...FOTOS, ...FOTOS].map((f) => `<img src="assets/fotos/${f}.jpg" alt="" loading="lazy">`).join("");

// ── soluções (cards que expandem) ──
const SOLUCOES = [
  ["Ultrassom e transdutores", "Reparo de aparelhos de ultrassom e transdutores: imagem, teclado, trackball, tela touch, fontes e placas.", "f4-luva"],
  ["Monitores e equipamentos de UTI", "Monitores multiparamétricos, desfibriladores, bombas de infusão e ventiladores de volta ao funcionamento.", "f3-medico"],
  ["Reparo de placas e componentes", "Localizamos e substituímos o componente com defeito em vez de trocar a placa inteira: mais economia para você.", "f7-transdutores"],
  ["Manutenção preventiva e contratos", "Revisões programadas e contratos de manutenção para clínicas e hospitais manterem o parque de equipamentos em dia.", "f5-sala"],
  ["Equipamentos veterinários", "Ultrassom, monitores e demais aparelhos de clínicas e hospitais veterinários, com o mesmo cuidado dos equipamentos médicos.", "f6-convexo"],
  ["Eletrônicos em geral", "TVs, som, rádios, fones e telefones, além de placas, fontes, nobreaks e instrumentos. Autorizada Philips Áudio e Vídeo e AOC Gaming.", "f1-trackball"],
];
const acordeao = document.getElementById("acordeao");
acordeao.innerHTML = SOLUCOES.map(([t, d, f], i) => `
  <article class="sol${i === 0 ? " ativo" : ""}" data-i="${i}">
    <div class="sol-foto"><img src="assets/fotos/${f}.jpg" alt="${t}" loading="lazy"></div>
    <div class="sol-corpo"><span class="sol-n">${i + 1}.</span><h3>${t}</h3><p>${d}</p></div>
  </article>`).join("");
const sols = [...acordeao.querySelectorAll(".sol")];
let atual = 0, pausa = false;
const ativar = (i) => { atual = i; sols.forEach((s, k) => s.classList.toggle("ativo", k === i)); };
sols.forEach((s, i) => { s.addEventListener("mouseenter", () => { pausa = true; ativar(i); }); s.addEventListener("click", () => ativar(i)); });
acordeao.addEventListener("mouseleave", () => { pausa = false; });
const celular = window.matchMedia("(max-width: 900px)");
let girando = null;
const pelaRolagem = () => {
  // abre o último card cujo topo já passou de 60% da altura da tela
  const linha = window.innerHeight * 0.6;
  let idx = 0;
  sols.forEach((s, i) => { if (s.getBoundingClientRect().top < linha) idx = i; });
  if (idx !== atual) ativar(idx);
};
let pedido = false;
const aoRolarSol = () => pelaRolagem();
const modo = () => {
  if (celular.matches) {
    clearInterval(girando); girando = null;
    window.addEventListener("scroll", aoRolarSol, { passive: true });
    window.addEventListener("touchmove", aoRolarSol, { passive: true });
    pelaRolagem();
  } else {
    window.removeEventListener("scroll", aoRolarSol);
    window.removeEventListener("touchmove", aoRolarSol);
    if (!girando) girando = setInterval(() => { if (!pausa) ativar((atual + 1) % sols.length); }, 4500);
  }
};
celular.addEventListener("change", modo);
modo();

// ── equipamentos médicos (ícones desenhados) ──
const EQUIP = [
  ["Ultrassom", "Aparelhos e transdutores", '<rect x="4" y="6" width="28" height="22" rx="3"/><path d="M10 22a8 8 0 0 1 16 0"/><path class="ac" d="M36 18c3 0 6 3 6 6l-2 14h-8l-2-14c0-3 3-6 6-6z"/>'],
  ["Monitor multiparamétrico", "ECG, SpO₂, PNI e temperatura", '<rect x="5" y="7" width="38" height="27" rx="3"/><path class="ac" d="M9 21h7l3-7 5 14 3-7h12"/><path d="M18 41h12M24 34v7"/>'],
  ["Desfibrilador / DEA", "Cardioversores e desfibriladores", '<rect x="5" y="12" width="38" height="28" rx="4"/><path d="M14 12V8h20v4"/><path class="ac" d="M26 17l-6 9h7l-5 9"/>'],
  ["Bomba de infusão", "Volumétricas e de seringa", '<rect x="9" y="16" width="30" height="26" rx="3"/><path d="M20 4h8v8h-8zM24 12v4"/><rect x="14" y="21" width="20" height="8" rx="1.5"/><path class="ac" d="M16 35h4M24 35h8"/>'],
  ["Ventilador pulmonar", "UTI, transporte e anestesia", '<path d="M24 8v14"/><path d="M24 20c-6 0-14 4-14 14 0 4 3 6 6 6 5 0 8-5 8-12"/><path d="M24 20c6 0 14 4 14 14 0 4-3 6-6 6-5 0-8-5-8-12"/><path class="ac" d="M24 8h6"/>'],
  ["Eletrocardiógrafo", "ECG de repouso e Holter", '<rect x="5" y="10" width="38" height="28" rx="3"/><path class="ac" d="M5 26h9l3-8 4 14 3-10 3 4h16"/>'],
  ["Oxímetro de pulso", "De mesa e portáteis", '<rect x="8" y="14" width="32" height="22" rx="8"/><path d="M14 25h6"/><path class="ac" d="M26 21v8M30 19v12M34 23v4"/>'],
  ["Bisturi elétrico", "Eletrocirúrgicos", '<rect x="4" y="18" width="22" height="20" rx="3"/><path d="M10 26h10M10 31h6"/><path class="ac" d="M26 26l16-14M38 10l5 5"/>'],
  ["Aspirador cirúrgico", "Aspiradores e vácuo", '<rect x="12" y="12" width="20" height="28" rx="4"/><path d="M16 22h12"/><path class="ac" d="M32 18h6c3 0 5 2 5 5v10"/><path d="M16 6h12v6H16z"/>'],
  ["Autoclave", "Esterilização a vapor", '<rect x="5" y="8" width="38" height="32" rx="4"/><circle cx="20" cy="24" r="9"/><circle class="ac" cx="20" cy="24" r="4"/><path d="M34 16v4M34 26v8"/>'],
  ["Odontológicos", "Fotopolimerizador, ultrassom e mais", '<path d="M16 8c-6 0-9 5-8 11 1 5 3 7 4 13 1 5 2 8 4 8 3 0 3-8 8-8s5 8 8 8c2 0 3-3 4-8 1-6 3-8 4-13 1-6-2-11-8-11-4 0-5 2-8 2s-4-2-8-2z"/><path class="ac" d="M20 16c2 1 6 1 8 0"/>'],
  ["Fisioterapia e estética", "Eletroestimulação, laser e ultrassom", '<path d="M8 38l10-10M18 28l6 6 14-14-6-6z"/><path class="ac" d="M32 14l6-6M36 20l6-2M28 10l2-6"/>'],
];
document.getElementById("gradeEquip").innerHTML = EQUIP.map(([n, d, svg]) => `<article class="equip revela"><svg viewBox="0 0 48 48">${svg}</svg><h3>${n}</h3><p>${d}</p></article>`).join("");

// ── como trabalhamos (cards no estilo "ecossistema") ──
const ETAPAS = [
  ["Diagnóstico", "Diagnóstico que encontra a causa", "O equipamento passa pela bancada e a gente localiza o defeito com precisão, até o componente.", '<circle cx="11" cy="11" r="7"/><path d="M21 21l-5-5"/>'],
  ["Orçamento", "Orçamento claro antes do reparo", "Você recebe o valor e o prazo e só autoriza se fizer sentido. Sem surpresa.", '<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h6"/>'],
  ["Reparo", "Reparo em nível de componente", "Substituímos só o que está com defeito, preservando placas e peças que ainda funcionam.", '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z"/>'],
  ["Testes", "Testes antes da entrega", "Todo equipamento é testado na bancada para voltar ao trabalho funcionando.", '<path d="M3 12h4l2-5 4 10 2-5h6"/>'],
  ["Contrato", "Manutenção que evita parada", "Para clínicas e hospitais, contratos de manutenção preventiva e prioridade quando algo parar.", '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4M8 14l2 2 4-4"/>'],
];
document.getElementById("ecoCards").innerHTML = ETAPAS.map(([tag, t, d, svg]) => `<article class="eco-card revela"><svg viewBox="0 0 24 24">${svg}</svg><span class="eco-tag">${tag}</span><h3>${t}</h3><p>${d}</p></article>`).join("");

// ── topo muda ao rolar ──
const topo = document.getElementById("topoBar");
const aoRolar = () => topo.classList.toggle("rolou", window.scrollY > 40);
window.addEventListener("scroll", aoRolar, { passive: true });
aoRolar();

// ── menu do celular ──
const menu = document.getElementById("menu");
document.getElementById("menuMobile").addEventListener("click", () => menu.classList.toggle("aberto"));
menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => menu.classList.remove("aberto")));

// ── revelar ao rolar ──
const obs = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("visivel"); obs.unobserve(e.target); } }), { threshold: 0.12 });
document.querySelectorAll(".revela").forEach((el, i) => { el.style.transitionDelay = `${(i % 4) * 80}ms`; obs.observe(el); });

// ── números contando (hero) ──
const contar = (el) => {
  const fim = +el.dataset.conta, ini = +(el.dataset.de || 0), t0 = performance.now(), dur = 1600;
  const passo = (t) => { const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3); el.textContent = Math.round(ini + (fim - ini) * e); if (p < 1) requestAnimationFrame(passo); };
  requestAnimationFrame(passo);
  setTimeout(() => { el.textContent = fim; }, dur + 150); // garante o valor final mesmo com a aba em segundo plano
};
setTimeout(() => document.querySelectorAll("[data-conta]").forEach(contar), 400);

// ── links de WhatsApp ──
document.querySelectorAll(".link-zap").forEach((a) => { a.href = linkZap("Olá, ELSP! Vim pelo site e quero um orçamento."); a.target = "_blank"; a.rel = "noopener"; });

// ── formulário → WhatsApp ──
document.getElementById("formOrc").addEventListener("submit", (ev) => {
  ev.preventDefault();
  const f = new FormData(ev.target);
  const v = (k) => (f.get(k) || "").toString().trim();
  const linhas = [
    "Olá, ELSP! Vim pelo site e quero um orçamento.",
    "",
    `*Nome:* ${v("nome")}`,
    v("telefone") ? `*Telefone:* ${v("telefone")}` : null,
    v("empresa") ? `*Clínica/empresa:* ${v("empresa")}` : null,
    `*Equipamento:* ${v("equip")}`,
    v("msg") ? `*Mensagem:* ${v("msg")}` : null,
  ].filter((l) => l !== null);
  window.open(linkZap(linhas.join("\n")), "_blank");
  document.getElementById("formAviso").hidden = false;
});

document.getElementById("ano").textContent = new Date().getFullYear();
