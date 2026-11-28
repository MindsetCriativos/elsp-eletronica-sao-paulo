// ELSP Eletrônica São Paulo — interações do site
// Número do WhatsApp: só números, com 55 + DDD (ex.: "5511999999999"). Vazio = o WhatsApp abre pra escolher o contato.
const WHATSAPP = "";

// ── equipamentos médicos (ícones desenhados) ──
const EQUIP = [
  ["Monitor multiparamétrico", "ECG, SpO₂, PNI e temperatura", '<rect x="5" y="7" width="38" height="27" rx="3"/><path class="ac" d="M9 21h7l3-7 5 14 3-7h12"/><path d="M18 41h12M24 34v7"/>'],
  ["Desfibrilador / DEA", "Cardioversores e desfibriladores externos", '<rect x="5" y="12" width="38" height="28" rx="4"/><path d="M14 12V8h20v4"/><path class="ac" d="M26 17l-6 9h7l-5 9"/>'],
  ["Bomba de infusão", "Volumétricas e de seringa", '<rect x="9" y="16" width="30" height="26" rx="3"/><path d="M20 4h8v8h-8zM24 12v4"/><rect x="14" y="21" width="20" height="8" rx="1.5"/><path class="ac" d="M16 35h4M24 35h8"/>'],
  ["Ventilador pulmonar", "UTI, transporte e anestesia", '<path d="M24 8v14"/><path d="M24 20c-6 0-14 4-14 14 0 4 3 6 6 6 5 0 8-5 8-12"/><path d="M24 20c6 0 14 4 14 14 0 4-3 6-6 6-5 0-8-5-8-12"/><path class="ac" d="M24 8h6"/>'],
  ["Eletrocardiógrafo", "ECG de repouso e Holter", '<rect x="5" y="10" width="38" height="28" rx="3"/><path class="ac" d="M5 26h9l3-8 4 14 3-10 3 4h16"/>'],
  ["Ultrassom", "Aparelhos e transdutores", '<rect x="4" y="6" width="28" height="22" rx="3"/><path d="M10 22a8 8 0 0 1 16 0"/><path class="ac" d="M36 18c3 0 6 3 6 6l-2 14h-8l-2-14c0-3 3-6 6-6z"/>'],
  ["Oxímetro de pulso", "De mesa e portáteis", '<rect x="8" y="14" width="32" height="22" rx="8"/><path d="M14 25h6"/><path class="ac" d="M26 21v8M30 19v12M34 23v4"/>'],
  ["Bisturi elétrico", "Eletrocirúrgicos", '<rect x="4" y="18" width="22" height="20" rx="3"/><path d="M10 26h10M10 31h6"/><path class="ac" d="M26 26l16-14M38 10l5 5"/>'],
  ["Aspirador cirúrgico", "Aspiradores e vácuo", '<rect x="12" y="12" width="20" height="28" rx="4"/><path d="M16 22h12"/><path class="ac" d="M32 18h6c3 0 5 2 5 5v10"/><path d="M16 6h12v6H16z"/>'],
  ["Autoclave", "Esterilização a vapor", '<rect x="5" y="8" width="38" height="32" rx="4"/><circle cx="20" cy="24" r="9"/><circle class="ac" cx="20" cy="24" r="4"/><path d="M34 16v4M34 26v8"/>'],
  ["Equipamento odontológico", "Fotopolimerizador, ultrassom e mais", '<path d="M16 8c-6 0-9 5-8 11 1 5 3 7 4 13 1 5 2 8 4 8 3 0 3-8 8-8s5 8 8 8c2 0 3-3 4-8 1-6 3-8 4-13 1-6-2-11-8-11-4 0-5 2-8 2s-4-2-8-2z"/><path class="ac" d="M20 16c2 1 6 1 8 0"/>'],
  ["Fisioterapia e estética", "Eletroestimulação, laser e ultrassom", '<path d="M8 38l10-10M18 28l6 6 14-14-6-6z"/><path class="ac" d="M32 14l6-6M36 20l6-2M28 10l2-6"/>'],
];

const grade = document.getElementById("gradeEquip");
grade.innerHTML = EQUIP.map(([n, d, svg]) => `<article class="equip revela"><svg viewBox="0 0 48 48">${svg}</svg><h3>${n}</h3><p>${d}</p></article>`).join("");

// ── topo muda ao rolar ──
const topo = document.getElementById("topoBar");
const aoRolar = () => topo.classList.toggle("rolou", window.scrollY > 30);
window.addEventListener("scroll", aoRolar, { passive: true });
aoRolar();

// ── menu do celular ──
const menu = document.getElementById("menu");
document.getElementById("menuMobile").addEventListener("click", () => menu.classList.toggle("aberto"));
menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => menu.classList.remove("aberto")));

// ── revelar ao rolar ──
const obs = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("visivel"); obs.unobserve(e.target); } }), { threshold: 0.12 });
document.querySelectorAll(".revela").forEach((el, i) => { el.style.transitionDelay = `${(i % 4) * 70}ms`; obs.observe(el); });

// ── botão "Quero um contrato" já escolhe o assunto ──
document.querySelectorAll('[data-assunto="contrato"]').forEach((b) => b.addEventListener("click", () => { document.getElementById("campoAssunto").value = "contrato"; }));

// ── formulário → WhatsApp ──
document.getElementById("formOrc").addEventListener("submit", (ev) => {
  ev.preventDefault();
  const f = new FormData(ev.target);
  const v = (k) => (f.get(k) || "").toString().trim();
  const assunto = v("assunto") === "contrato" ? "Contrato de manutenção" : v("assunto");
  const linhas = [
    `Olá, ELSP! Vim pelo site e quero um orçamento.`,
    ``,
    `*Atendimento:* ${assunto}`,
    `*Equipamento:* ${v("equip")}`,
    (v("marca") ? `*Marca:* ${v("marca")}` : null),
    (v("modelo") ? `*Modelo:* ${v("modelo")}` : null),
    (v("defeito") ? `*Defeito:* ${v("defeito")}` : null),
    ``,
    `*Nome:* ${v("nome")}`,
    (v("cidade") ? `*Cidade:* ${v("cidade")}` : null),
  ].filter((l) => l !== null);
  const texto = encodeURIComponent(linhas.join("\n"));
  const url = WHATSAPP ? `https://wa.me/${WHATSAPP}?text=${texto}` : `https://wa.me/?text=${texto}`;
  window.open(url, "_blank");
  document.getElementById("formAviso").hidden = false;
});

document.getElementById("rodapeLogo").appendChild(document.querySelector(".logo-svg").cloneNode(true));
document.getElementById("ano").textContent = new Date().getFullYear();
