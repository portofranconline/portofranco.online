/* CENTRAL DE CONTATOS · Porto Franco Online
   Monta a página a partir da configuração central (contatos-config.js + o que o
   administrador salvou no banco), liga as animações de rolagem e a área de edição. */
(function () {
'use strict';

/* ---------- ícones (usados nos botões e nas moedas 3D) ---------- */
const ICO = window.PFO_ICONES = {
  ig: ['M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4z', 'M12 8a4 4 0 1 0 0 8a4 4 0 1 0 0-8z', 'M17.5 6.5h.01'],
  fb: ['M15 3h-2.5A3.5 3.5 0 0 0 9 6.5V10H6.5v3.5H9V21h3.5v-7.5H15l.5-3.5h-3V7a1 1 0 0 1 1-1H15z'],
  yt: ['M4 6.5C6 5.8 9 5.5 12 5.5s6 .3 8 1c.6 1.6.8 3.4.8 5.5s-.2 3.9-.8 5.5c-2 .7-5 1-8 1s-6-.3-8-1c-.6-1.6-.8-3.4-.8-5.5s.2-3.9.8-5.5z', 'M10 9v6l5-3z'],
  tt: ['M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5', 'M14 3c.4 2.6 2.4 4.6 5 5'],
  wa: ['M3.5 20.5l1.4-4.2A8.5 8.5 0 1 1 8 19.3z', 'M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.6-2-1-1 .9a5 5 0 0 1-2.3-2.3l.9-1-1-2z'],
  grupo: ['M9 11a3.5 3.5 0 1 0 0-7a3.5 3.5 0 1 0 0 7z', 'M2.5 20c.5-3.5 3.2-5.5 6.5-5.5s6 2 6.5 5.5', 'M16 4.3a3.5 3.5 0 0 1 0 6.4', 'M18 14.8c2 .7 3.3 2.5 3.5 5.2'],
  mail: ['M3.5 5.5h17v13h-17z', 'M3.5 6l8.5 7 8.5-7'],
  mega: ['M3.5 10v4h3l7 4.5V5.5l-7 4.5z', 'M17 9a4 4 0 0 1 0 6', 'M6.5 14l1.5 5h2.5l-1-4.5'],
  cam: ['M4 7.5h3.5L9 5h6l1.5 2.5H20v11.5H4z', 'M12 10a3.2 3.2 0 1 0 0 6.4a3.2 3.2 0 1 0 0-6.4z'],
  pin: ['M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11z', 'M12 7.5a2.5 2.5 0 1 0 0 5a2.5 2.5 0 1 0 0-5z'],
  news: ['M4 5h13v14H6a2 2 0 0 1-2-2z', 'M17 9h3v8a2 2 0 0 1-2 2', 'M7.5 9h6M7.5 12.5h6M7.5 16h4'],
  info: ['M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18z', 'M12 11v5', 'M12 7.5h.01'],
  arr: ['M5 12h14', 'M13 6l6 6-6 6'],
  share: ['M12 3v12', 'M7 8l5-5 5 5', 'M5 14v6h14v-6'],
  copy: ['M8 8h11v11H8z', 'M5 16V5h11'],
  edit: ['M4 20h4L19 9l-4-4L4 16v4z', 'M13.5 6.5l4 4'],
  doc: ['M6 3h8l4 4v14H6z', 'M14 3v4h4', 'M9 12h6M9 16h6'],
  x: ['M6 6l12 12', 'M18 6L6 18'],
  up: ['M12 19V5', 'M6 11l6-6 6 6'],
  clock: ['M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18z', 'M12 7v5l3 2'],
  link: ['M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1', 'M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1'],
  site: ['M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18z', 'M3 12h18', 'M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z'],
  loja: ['M4 9l1.5-5h13L20 9', 'M4 9h16v11H4z', 'M9 20v-6h6v6'],
  play: ['M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18z', 'M10 8.5v7l6-3.5z'],
  tv: ['M3.5 6h17v11h-17z', 'M8 21h8', 'M9 2.5l3 3.5 3-3.5'],
  mic: ['M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3z', 'M5.5 11a6.5 6.5 0 0 0 13 0', 'M12 17.5V21'],
  cal: ['M4 6h16v14H4z', 'M4 10h16', 'M8 3v5M16 3v5'],
  star: ['M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z'],
  plus: ['M12 5v14', 'M5 12h14'],
  trash: ['M4 7h16', 'M9 7V4h6v3', 'M6 7l1 13h10l1-13'],
  sobe: ['M12 19V5', 'M6 11l6-6 6 6'],
  desce: ['M12 5v14', 'M6 13l6 6 6-6']
};
// ícones que o administrador pode escolher para os links extras
const ICONES_EXTRAS = [['link', 'Link'], ['site', 'Site'], ['loja', 'Loja'], ['play', 'Vídeo'], ['tv', 'TV / ao vivo'], ['mic', 'Podcast / rádio'], ['news', 'Notícias'], ['doc', 'Documento'], ['cal', 'Agenda / evento'], ['star', 'Destaque'], ['mega', 'Publicidade'], ['cam', 'Fotos'], ['pin', 'Mapa'], ['ig', 'Instagram'], ['fb', 'Facebook'], ['yt', 'YouTube'], ['tt', 'TikTok'], ['wa', 'WhatsApp'], ['mail', 'E-mail']];
const svg = k => '<svg class="i" viewBox="0 0 24 24" aria-hidden="true">' + (ICO[k] || []).map(d => '<path d="' + d + '"/>').join('') + '</svg>';

/* ---------- utilidades ---------- */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const dig = s => String(s || '').replace(/\D/g, '');
const handle = s => String(s || '').trim().replace(/^https?:\/\/(www\.)?(instagram|tiktok)\.com\//i, '').replace(/^@/, '').replace(/[/?#].*$/, '');
const okUrl = u => { try { const x = new URL(u); return x.protocol === 'https:' ? x.href : ''; } catch (e) { return ''; } };
const okLink = u => { u = String(u || '').trim(); if (/^(mailto|tel):[^\s<>"']+$/i.test(u)) return u; return okUrl(u); };
const okMail = m => /^[^\s@<>"']+@[^\s@<>"']+\.[a-z]{2,}$/i.test(String(m || '').trim()) ? String(m).trim() : '';
const okTel = n => { n = dig(n); return n.length >= 12 && n.length <= 13 ? n : ''; };
const wa = (n, msg) => 'https://wa.me/' + n + (msg ? '?text=' + encodeURIComponent(msg) : '');
const ig = h => 'https://www.instagram.com/' + encodeURIComponent(h) + '/';
const tel = n => { let d = n.replace(/^55/, ''); return '(' + d.slice(0, 2) + ') ' + d.slice(2, d.length - 4) + '-' + d.slice(-4); };
const ttUrl = v => { v = String(v || '').trim(); if (!v) return ''; if (/^https:/i.test(v)) return okUrl(v); const h = handle(v); return h ? 'https://www.tiktok.com/@' + encodeURIComponent(h) : ''; };
function toast(t) { const e = $('#toast'); e.textContent = t; e.classList.add('on'); clearTimeout(toast.k); toast.k = setTimeout(() => e.classList.remove('on'), 2400); }
async function copiar(t) {
  try { await navigator.clipboard.writeText(t); }
  catch (e) { const a = document.createElement('textarea'); a.value = t; document.body.append(a); a.select(); try { document.execCommand('copy'); } catch (x) {} a.remove(); }
  toast('Copiado: ' + t);
}

/* ---------- dados: padrão + banco ---------- */
const PADRAO = window.PFO_CONTATOS_PADRAO || {};
const SB = window.PFO_SUPABASE || {};
const ID = 'central-contatos';
const FOTO_PADRAO = '../../propostas/online/equipe.jpg'; // a mesma foto da equipe usada na proposta de publicidade
const local = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
const qs = new URLSearchParams(location.search);
const TESTE = local && qs.get('teste') === 'admin';
let C = Object.assign({}, PADRAO);

function mistura(d) {
  const o = Object.assign({}, PADRAO);
  if (d && typeof d === 'object') Object.keys(PADRAO).forEach(k => { if (typeof d[k] === 'string') o[k] = d[k]; });
  o.extras = limpaExtras(d && Array.isArray(d.extras) ? d.extras : PADRAO.extras);
  return o;
}
function limpaExtras(a) {
  return (Array.isArray(a) ? a : []).slice(0, 12).map(x => ({ t: String(x && x.t || '').slice(0, 60), s: String(x && x.s || '').slice(0, 90), url: String(x && x.url || '').trim(), ico: ICO[x && x.ico] ? x.ico : 'link' })).filter(x => x.t && okLink(x.url));
}
C.extras = limpaExtras(PADRAO.extras);
async function carregar() {
  if (TESTE) { try { const s = localStorage.getItem('pfo-contatos-teste'); if (s) C = mistura(JSON.parse(s)); } catch (e) {} return; }
  if (!SB.url || !SB.key) return;
  const ctl = new AbortController(), to = setTimeout(() => ctl.abort(), 3500);
  try {
    const r = await fetch(SB.url + '/rest/v1/site_conteudo?id=eq.' + ID + '&select=dados', { headers: { apikey: SB.key }, signal: ctl.signal, cache: 'no-store' });
    if (r.ok) { const j = await r.json(); if (j && j[0] && j[0].dados) C = mistura(j[0].dados); }
  } catch (e) { /* sem rede: fica o padrão */ }
  clearTimeout(to);
}

/* ---------- componentes ---------- */
const btn = (o) => '<a class="b3 ' + (o.cls || '') + '" href="' + esc(o.href) + '"' + (o.ext === false ? '' : ' target="_blank" rel="noopener"') + (o.track ? ' data-l="' + esc(o.track) + '"' : '') + '>' + svg(o.ico) + '<span>' + esc(o.label) + '</span>' + (o.arr ? '<svg class="i arr" viewBox="0 0 24 24"><path d="M5 12h14"/><path d="M13 6l6 6-6 6"/></svg>' : '') + '</a>';
const info = (ico, txt, cp) => '<div class="info">' + svg(ico) + '<span>' + esc(txt) + '</span>' + (cp ? '<button class="cp" type="button" data-cp="' + esc(cp) + '">' + 'Copiar</button>' : '') + '</div>';
const perfil = (o) => '<a class="pf ' + (o.cls || '') + '" href="' + esc(o.href) + '"' + (/^(mailto|tel):/i.test(o.href) ? '' : ' target="_blank" rel="noopener"') + ' data-l="' + esc(o.track || '') + '"><span class="av">' + svg(o.ico) + '</span><span><b>' + esc(o.t) + '</b><small>' + esc(o.s) + '</small></span><span class="go">' + svg('arr') + '</span></a>';
function titulo(t) { // "Fale com o *comercial*" -> palavra com * fica vermelha
  return esc(t).replace(/\*(.+?)\*/g, '<span class="r">$1</span>');
}
function secao(o) {
  return '<section class="sec" id="' + o.id + '" data-coin="' + o.coin + '" data-label="' + esc(o.label) + '">' +
    '<div class="ghost" aria-hidden="true">' + esc(o.ghost || o.label) + '</div>' +
    '<div class="cw"><article class="card tilt"><span class="gl"></span>' +
    '<div class="kick"><span class="n">' + o.n + '</span><span>' + esc(o.kick) + '</span><span class="ic">' + svg(o.coin) + '</span></div>' +
    '<h2 class="tt sp">' + titulo(o.title) + '</h2>' + o.body + '</article></div></section>';
}

/* ---------- montar a página ---------- */
function montar() {
  const L = {
    ig: handle(C.instagram), igr: handle(C.instagramReserva),
    fb: okUrl(C.facebook), yt: okUrl(C.youtube), tt: ttUrl(C.tiktok),
    wc: okTel(C.whatsComercial), wr: okTel(C.whatsRedacao),
    grupo: okUrl(C.grupo), mail: okMail(C.email)
  };
  window.__L = L;
  const secs = [], coins = [];
  const add = (o) => { o.n = String(secs.length + 1).padStart(2, '0'); secs.push(o); if (coins.indexOf(o.coin) < 0) coins.push(o.coin); };

  // 1. apresentação
  const stats = [[C.seguidores, 'seguidores'], [C.alcance, 'contas alcançadas'], [C.visualizacoes, 'visualizações em 30 dias']].filter(s => s[0]);
  add({ id: 'sobre', coin: 'news', label: 'Quem somos', ghost: 'Notícias', kick: 'Apresentação institucional',
    title: 'Quem é o *' + (C.nome || 'Porto Franco Online') + '*',
    body: '<figure class="foto"><img src="' + esc(okUrl(C.foto) || FOTO_PADRAO) + '" alt="Equipe do ' + esc(C.nome || 'Porto Franco Online') + '" loading="lazy" decoding="async"><figcaption>Nossa equipe</figcaption></figure>' +
      '<p>' + esc(C.apresentacao) + '</p>' +
      (stats.length ? '<div class="stats">' + stats.map(s => '<div class="st"><b class="cnt">' + esc(s[0]) + '</b><span>' + esc(s[1]) + '</span></div>').join('') + '</div>' : '') +
      '<div class="seal">' + (C.anos ? '<span class="r">Há mais de ' + esc(C.anos) + ' anos no ar</span>' : '') + (C.drt ? '<span>DRT ' + esc(C.drt) + '</span>' : '') + (C.cidade ? '<span>' + esc(C.cidade) + '</span>' : '') + '</div>' });

  // 2. instagram
  if (L.ig || L.igr) add({ id: 'instagram', coin: 'ig', label: 'Instagram', ghost: 'Instagram', kick: 'Instagram oficial' + (L.igr ? ' e reserva' : ''),
    title: 'Siga no *Instagram*',
    body: '<p>Notícias, divulgações e tudo o que acontece em Porto Franco e região, todos os dias.</p><div class="prof">' +
      (L.ig ? perfil({ href: ig(L.ig), ico: 'ig', t: '@' + L.ig, s: 'Perfil oficial', track: 'instagram' }) : '') +
      (L.igr ? perfil({ href: ig(L.igr), ico: 'ig', t: '@' + L.igr, s: 'Perfil reserva', cls: 'w', track: 'instagram-reserva' }) : '') + '</div>' +
      (L.ig ? '<div class="acts">' + btn({ href: ig(L.ig), ico: 'ig', label: 'Abrir o Instagram', arr: 1, track: 'instagram' }) + '</div>' : '') });

  // 3. facebook, youtube, tiktok (só os cadastrados)
  const redes = [[L.fb, 'fb', 'Facebook'], [L.yt, 'yt', 'YouTube'], [L.tt, 'tt', 'TikTok']].filter(r => r[0]);
  if (redes.length) add({ id: 'redes', coin: redes[0][1], label: 'Redes sociais', ghost: 'Redes', kick: redes.map(r => r[2]).join(' · '),
    title: 'Também estamos no *' + redes.map(r => r[2]).join(', ').replace(/, ([^,]*)$/, ' e $1') + '*',
    body: '<p>Acompanhe o Porto Franco Online onde preferir.</p><div class="prof">' +
      redes.map((r, i) => perfil({ href: r[0], ico: r[1], t: r[2], s: 'Abrir ' + r[2], cls: i % 2 ? 'w' : '', track: r[1] })).join('') + '</div>' });

  // 4. whatsapp comercial
  if (L.wc) add({ id: 'comercial', coin: 'wa', label: 'WhatsApp comercial', ghost: 'Comercial', kick: 'WhatsApp comercial',
    title: 'Fale com o *comercial*',
    body: '<p>Anúncios, parcerias e atendimento a empresas' + (C.whatsComercialNome ? ', direto com ' + esc(C.whatsComercialNome) : '') + '.</p>' +
      info('wa', tel(L.wc), tel(L.wc)) +
      '<div class="acts">' + btn({ href: wa(L.wc, C.whatsComercialMsg), ico: 'wa', label: 'Chamar no WhatsApp', arr: 1, cls: 'g', track: 'whats-comercial' }) + '</div>' });

  // 5. whatsapp da redação
  if (L.wr) add({ id: 'redacao', coin: 'wa', label: 'WhatsApp da redação', ghost: 'Redação', kick: 'WhatsApp da redação',
    title: 'Fale com a *redação*',
    body: '<p>Pautas, informações e contato com a equipe de jornalismo.</p>' + info('wa', tel(L.wr), tel(L.wr)) +
      '<div class="acts">' + btn({ href: wa(L.wr, C.whatsRedacaoMsg), ico: 'wa', label: 'Chamar a redação', arr: 1, cls: 'w', track: 'whats-redacao' }) + '</div>' });

  // 6. grupo oficial
  if (L.grupo) add({ id: 'grupo', coin: 'grupo', label: 'Grupo de notícias', ghost: 'Grupo', kick: 'Grupo oficial de notícias',
    title: 'Entre no *grupo oficial*',
    body: '<p>Receba as notícias do Porto Franco Online direto no seu WhatsApp, assim que forem publicadas.</p>' +
      '<div class="acts">' + btn({ href: L.grupo, ico: 'grupo', label: 'Entrar no grupo', arr: 1, track: 'grupo' }) +
      '<button class="b3 n sm" type="button" data-cp="' + esc(L.grupo) + '">' + svg('copy') + '<span>Copiar convite</span></button></div>' });

  // 7. e-mail
  if (L.mail) add({ id: 'email', coin: 'mail', label: 'E-mail', ghost: 'E-mail', kick: 'E-mail institucional',
    title: 'Escreva para o *e-mail* oficial',
    body: '<p>Para assuntos institucionais, propostas e documentos.</p>' + info('mail', L.mail, L.mail) +
      '<div class="acts">' + btn({ href: 'mailto:' + L.mail + '?subject=' + encodeURIComponent('Contato pelo site · Porto Franco Online'), ico: 'mail', label: 'Enviar e-mail', arr: 1, cls: 'w', ext: false, track: 'email' }) + '</div>' });

  // links extras criados pelo administrador
  const ex = (C.extras || []).filter(x => okLink(x.url));
  if (ex.length) add({ id: 'links', coin: 'link', label: 'Mais links', ghost: 'Links', kick: 'Mais links oficiais',
    title: 'Mais *links* oficiais',
    body: '<p>Outros canais e páginas do ' + esc(C.nome || 'Porto Franco Online') + '.</p><div class="prof">' +
      ex.map((x, i) => perfil({ href: okLink(x.url), ico: x.ico, t: x.t, s: x.s || x.url.replace(/^https:\/\/(www\.)?/, '').replace(/^mailto:|^tel:/, '').replace(/\/$/, ''), cls: i % 2 ? 'w' : '', track: 'extra-' + (i + 1) })).join('') + '</div>' });

  // 8. publicidade e orçamento
  if (L.wc || L.mail) add({ id: 'publicidade', coin: 'mega', label: 'Publicidade', ghost: 'Anuncie', kick: 'Publicidade e orçamento',
    title: 'Anuncie para *toda a região*',
    body: '<p>Feed, Stories, grupos de WhatsApp e Painel de LED. Conte o que você precisa e receba o orçamento.</p>' +
      '<form class="fm" id="fOrc" novalidate>' +
      '<div class="two"><label>Seu nome<input name="nome" autocomplete="name" required maxlength="80"></label>' +
      '<label>Empresa<input name="empresa" autocomplete="organization" required maxlength="80"></label></div>' +
      '<label>O que você quer divulgar?<select name="tipo" required><option value="">Escolha uma opção</option><option>Publicação no feed</option><option>Stories patrocinados</option><option>Plano diário</option><option>Plano quinzenal</option><option>Plano mensal</option><option>Visita com blogueira</option><option>Painel de LED</option><option>Ainda não sei, quero orientação</option></select></label>' +
      '<label>Detalhes (opcional)<textarea name="msg" maxlength="600" placeholder="Ex.: inauguração no próximo sábado, promoção de fim de mês…"></textarea></label>' +
      '<div class="msg" role="status"></div><div class="row">' +
      (L.wc ? '<button class="b3 g" type="submit" data-via="wa">' + svg('wa') + '<span>Pedir orçamento no WhatsApp</span></button>' : '') +
      (L.mail ? '<button class="b3 ' + (L.wc ? 'n' : '') + '" type="submit" data-via="mail">' + svg('mail') + '<span>Pedir por e-mail</span></button>' : '') +
      '</div></form>' +
      '<div class="acts">' + btn({ href: '../../propostas/online/', ico: 'doc', label: 'Ver planos de divulgação', cls: 'w sm', track: 'proposta-online' }) +
      btn({ href: '../../propostas/painel/', ico: 'doc', label: 'Painel de LED', cls: 'n sm', track: 'proposta-led' }) + '</div>' });

  // 9. envio de notícias, fotos e vídeos
  const wn = L.wr || L.wc;
  if (wn || L.mail) add({ id: 'envie', coin: 'cam', label: 'Envie sua notícia', ghost: 'Envie', kick: 'Notícias, fotos e vídeos',
    title: 'Viu algo? *Mande pra gente*',
    body: '<p>Envie notícias, fotos e vídeos do que está acontecendo na sua rua, no seu bairro ou na sua cidade.</p>' +
      '<form class="fm" id="fNot" novalidate>' +
      '<div class="two"><label>Seu nome<input name="nome" autocomplete="name" required maxlength="80"></label>' +
      '<label>Bairro / cidade<input name="local" required maxlength="80"></label></div>' +
      '<label>Tipo de envio<select name="tipo" required><option value="">Escolha uma opção</option><option>Notícia</option><option>Foto</option><option>Vídeo</option><option>Denúncia</option><option>Evento</option><option>Utilidade pública</option></select></label>' +
      '<label>Conte o que aconteceu<textarea name="msg" required maxlength="1200" placeholder="O quê, onde e quando aconteceu"></textarea></label>' +
      '<label class="ck"><input type="checkbox" name="anon"> Não quero meu nome divulgado</label>' +
      '<div class="msg" role="status"></div><div class="row">' +
      (wn ? '<button class="b3 g" type="submit" data-via="wa">' + svg('wa') + '<span>Enviar pelo WhatsApp</span></button>' : '') +
      (L.mail ? '<button class="b3 ' + (wn ? 'n' : '') + '" type="submit" data-via="mail">' + svg('mail') + '<span>Enviar por e-mail</span></button>' : '') +
      '</div><p class="mini">Fotos e vídeos: depois que a conversa abrir, é só anexar os arquivos e enviar.</p></form>' });

  // 10. localização e informações
  const mapa = okUrl(C.mapa) || 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent((C.endereco ? C.endereco + ', ' : '') + (C.cidade || 'Porto Franco - MA'));
  add({ id: 'local', coin: 'pin', label: 'Localização', ghost: 'Porto Franco', kick: 'Localização e informações',
    title: 'De *Porto Franco* para a região',
    body: (C.endereco ? info('pin', C.endereco + (C.cidade ? ' · ' + C.cidade : ''), C.endereco) : (C.cidade ? info('pin', C.cidade) : '')) +
      (C.horario ? info('clock', C.horario) : '') +
      '<div class="seal">' + (C.nome ? '<span class="r">' + esc(C.nome) + '</span>' : '') + (C.drt ? '<span>DRT ' + esc(C.drt) + '</span>' : '') + (C.anos ? '<span>Há mais de ' + esc(C.anos) + ' anos</span>' : '') + '</div>' +
      '<div class="acts">' + btn({ href: mapa, ico: 'pin', label: 'Abrir no mapa', arr: 1, cls: 'w', track: 'mapa' }) +
      '<button class="b3 n sm" type="button" id="shareBtn">' + svg('share') + '<span>Compartilhar esta página</span></button></div>' });

  window.__pfo.coins = coins;
  $('#story').innerHTML = secs.map(secao).join('');

  // abertura
  $('#heroTitle').innerHTML = titulo('Central de *Contatos*');
  $('#heroLead').textContent = (C.slogan ? C.slogan + '. ' : '') + 'Todos os canais oficiais do ' + (C.nome || 'Porto Franco Online') + ' em um só lugar.';
  const q = [];
  const qk = (cls, href, ico, t, sub, track) => '<a class="qk ' + cls + '" href="' + esc(href) + '" target="_blank" rel="noopener" data-l="' + track + '"><span class="qi">' + svg(ico) + '</span><b>' + esc(t) + '</b><small>' + esc(sub) + '</small></a>';
  if (L.wc) q.push(qk('wa', wa(L.wc, C.whatsComercialMsg), 'wa', 'WhatsApp', 'Comercial', 'whats-comercial'));
  if (L.ig) q.push(qk('ig', ig(L.ig), 'ig', 'Instagram', '@' + L.ig, 'instagram'));
  if (L.grupo) q.push(qk('gr', L.grupo, 'grupo', 'Grupo', 'Notícias no Whats', 'grupo'));
  $('#quick').innerHTML = q.join('');
  const caps = [];
  if (C.anos) caps.push(['No ar há mais de', C.anos + ' anos', 'informando Porto Franco e região']);
  if (C.seguidores && L.ig) caps.push(['Instagram', C.seguidores, 'seguidores no @' + L.ig]);
  if (C.alcance) caps.push(['Alcance', C.alcance, 'de contas alcançadas']);
  caps.push(['Um só lugar', 'Contatos', 'role e escolha como falar com a gente']);
  $('#heroStory').innerHTML = caps.map(c => '<div class="sl"><div class="k">' + esc(c[0]) + '</div><div class="big">' + [...c[1]].map(ch => ch === ' ' ? '<span class="ch">&nbsp;</span>' : '<span class="ch">' + esc(ch) + '</span>').join('') + '</div><div class="s">' + esc(c[2]) + '</div></div>').join('');
  $('#hpT').textContent = String(caps.length).padStart(2, '0');

  // navegação lateral e dock
  $('#dots').innerHTML = '<a href="#topo" data-go="topo" class="on"><span>Início</span><i></i></a>' + secs.map(s => '<a href="#' + s.id + '" data-go="' + s.id + '"><span>' + esc(s.label) + '</span><i></i></a>').join('');
  const d = [];
  if (L.wc) d.push('<a class="r" href="' + esc(wa(L.wc, C.whatsComercialMsg)) + '" target="_blank" rel="noopener">' + svg('wa') + 'WhatsApp</a>');
  if (L.ig) d.push('<a href="' + esc(ig(L.ig)) + '" target="_blank" rel="noopener">' + svg('ig') + 'Instagram</a>');
  if (L.grupo) d.push('<a href="' + esc(L.grupo) + '" target="_blank" rel="noopener">' + svg('grupo') + 'Grupo</a>');
  d.push('<a href="#envie" data-go="envie">' + svg('cam') + 'Enviar</a>');
  $('#dock').innerHTML = d.join('');
  $('#ano').textContent = new Date().getFullYear();
  $('#fNome').textContent = C.nome || 'Porto Franco Online';
  document.title = 'Central de Contatos · ' + (C.nome || 'Porto Franco Online');
}

/* ---------- formulários ---------- */
function formularios() {
  const L = window.__L;
  function ler(f) {
    const v = {}; let bad = null;
    $$('input,select,textarea', f).forEach(el => {
      if (el.type === 'checkbox') { v[el.name] = el.checked; return; }
      v[el.name] = el.value.trim();
      const ruim = el.required && !v[el.name];
      el.classList.toggle('bad', ruim);
      if (ruim && !bad) bad = el;
    });
    return { v, bad };
  }
  function enviar(f, via, texto, assunto, num) {
    const url = via === 'wa' ? wa(num, texto) : 'mailto:' + L.mail + '?subject=' + encodeURIComponent(assunto) + '&body=' + encodeURIComponent(texto);
    const m = $('.msg', f);
    m.className = 'msg ok'; m.textContent = via === 'wa' ? 'Abrindo o WhatsApp com a mensagem pronta…' : 'Abrindo o seu e-mail com a mensagem pronta…';
    if (via === 'wa') window.open(url, '_blank', 'noopener'); else location.href = url;
  }
  const orc = $('#fOrc');
  if (orc) orc.addEventListener('submit', e => {
    e.preventDefault();
    const via = (e.submitter && e.submitter.dataset.via) || (L.wc ? 'wa' : 'mail');
    const { v, bad } = ler(orc);
    if (bad) { const m = $('.msg', orc); m.className = 'msg err'; m.textContent = 'Preencha os campos marcados.'; bad.focus(); return; }
    const t = 'Olá! Quero um orçamento de publicidade no ' + (C.nome || 'Porto Franco Online') + '.\n\n' +
      '• Nome: ' + v.nome + '\n• Empresa: ' + v.empresa + '\n• Interesse: ' + v.tipo + (v.msg ? '\n• Detalhes: ' + v.msg : '') + '\n\n(Enviado pela Central de Contatos)';
    enviar(orc, via, t, 'Orçamento de publicidade · ' + v.empresa, L.wc);
  });
  const nt = $('#fNot');
  if (nt) nt.addEventListener('submit', e => {
    e.preventDefault();
    const via = (e.submitter && e.submitter.dataset.via) || ((L.wr || L.wc) ? 'wa' : 'mail');
    const { v, bad } = ler(nt);
    if (bad) { const m = $('.msg', nt); m.className = 'msg err'; m.textContent = 'Preencha os campos marcados.'; bad.focus(); return; }
    const t = 'Olá, redação do ' + (C.nome || 'Porto Franco Online') + '! Tenho um envio.\n\n' +
      '• Tipo: ' + v.tipo + '\n• Local: ' + v.local + '\n• Nome: ' + v.nome + (v.anon ? ' (não quero meu nome divulgado)' : '') + '\n\n' + v.msg +
      '\n\n(Enviado pela Central de Contatos. Vou anexar as fotos/vídeos aqui.)';
    enviar(nt, via, t, v.tipo + ' · ' + v.local, L.wr || L.wc);
  });
  $$('.fm input,.fm select,.fm textarea').forEach(el => el.addEventListener('input', () => el.classList.remove('bad')));
}

/* ---------- cliques gerais ---------- */
document.addEventListener('click', e => {
  const cp = e.target.closest('[data-cp]');
  if (cp) { e.preventDefault(); copiar(cp.dataset.cp); return; }
  const go = e.target.closest('[data-go]');
  if (go) { e.preventDefault(); const id = go.dataset.go, el = id === 'topo' ? document.body : document.getElementById(id); if (!el) return;
    if (window.__lenis) window.__lenis.scrollTo(id === 'topo' ? 0 : el, { offset: innerWidth < 860 ? -10 : 0, duration: 1.6 }); else el.scrollIntoView({ behavior: 'smooth' }); return; }
  if (e.target.closest('#shareBtn,#shareTop')) {
    e.preventDefault();
    const d = { title: document.title, text: 'Todos os contatos oficiais do ' + (C.nome || 'Porto Franco Online'), url: location.origin + location.pathname };
    if (navigator.share) navigator.share(d).catch(() => {}); else copiar(d.url);
  }
});

/* ---------- animações (GSAP + ScrollTrigger + Lenis) ---------- */
function palavras(el) {
  const walk = n => {
    [...n.childNodes].forEach(c => {
      if (c.nodeType === 3) {
        const frag = document.createDocumentFragment();
        c.textContent.split(/(\s+)/).forEach(w => {
          if (!w) return;
          if (/^\s+$/.test(w)) { frag.append(document.createTextNode(w)); return; }
          const o = document.createElement('span'); o.className = 'wd'; const i = document.createElement('span'); i.textContent = w; o.append(i); frag.append(o);
        });
        c.replaceWith(frag);
      } else if (c.nodeType === 1 && !c.classList.contains('wd')) walk(c);
    });
  };
  walk(el);
  return $$('.wd>span', el);
}

function animar() {
  const st = window.__pfo;
  const reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const G = window.gsap, ST = window.ScrollTrigger;
  const prog = $('#prog'), top = $('.top'), dock = $('#dock');
  const focar = (coin, id) => {
    st.focus = coin;
    $$('#dots a').forEach(a => a.classList.toggle('on', a.dataset.go === id));
  };
  const scrollSimples = () => {
    const h = document.documentElement.scrollHeight - innerHeight, p = h > 0 ? scrollY / h : 0;
    st.p = p; prog.style.transform = 'scaleX(' + p + ')';
    top.classList.toggle('on', scrollY > innerHeight * 0.5); dock.classList.toggle('on', scrollY > innerHeight * 0.4);
  };
  $('#curtain') && !G && $('#curtain').remove();
  if (!G || !ST || reduz) {
    // sem animação: só acompanha a rolagem e escolhe a moeda da seção visível
    addEventListener('scroll', scrollSimples, { passive: true }); scrollSimples();
    const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) focar(en.target.dataset.coin, en.target.id); }), { rootMargin: '-45% 0px -45% 0px' });
    $$('.sec').forEach(s => io.observe(s));
    if ($('#curtain')) $('#curtain').remove();
    return;
  }
  G.registerPlugin(ST);

  // rolagem suave (mesma técnica da proposta)
  if (window.Lenis) {
    const lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
    window.__lenis = lenis;
    lenis.on('scroll', ST.update);
    G.ticker.add(t => lenis.raf(t * 1000)); G.ticker.lagSmoothing(0);
  }

  // cortina de entrada
  const cur = $('#curtain');
  const intro = G.timeline({ defaults: { ease: 'expo.inOut' } });
  if (cur) {
    intro.from('#curtain img', { scale: 0.6, opacity: 0, duration: 0.6, ease: 'back.out(2)' })
      .to('#curtain img', { scale: 1.4, opacity: 0, duration: 0.5 }, '+=0.15')
      .to('#curtain .bar.a', { yPercent: -100, duration: 0.9 }, '<0.1')
      .to('#curtain .bar.b', { yPercent: 100, duration: 0.9 }, '<')
      .to(cur, { backgroundColor: 'rgba(5,13,36,0)', duration: 0.7 }, '<0.1')
      .set(cur, { display: 'none' });
  }
  const hw = palavras($('#heroTitle'));
  intro.from('.hero .logo', { y: 40, rotationX: -60, opacity: 0, duration: 1, ease: 'expo.out' }, cur ? '-=0.6' : 0)
    .from('.hero .eyebrow', { y: 20, opacity: 0, duration: 0.7, ease: 'expo.out' }, '<0.15')
    .from(hw, { yPercent: 120, rotationX: -90, duration: 1.1, stagger: 0.08, ease: 'expo.out' }, '<0.1')
    .from('#heroLead', { y: 20, opacity: 0, duration: 0.8, ease: 'expo.out' }, '<0.3')
    .from('#quick .qk', { y: 60, opacity: 0, rotationX: -50, scale: 0.85, duration: 0.9, stagger: 0.1, ease: 'back.out(1.7)' }, '<0.15')
    .from('.scroll-cue', { opacity: 0, duration: 0.6 }, '<0.3');

  // abertura cinematográfica: a tela fica fixa enquanto a câmera mergulha no globo e os capítulos passam
  const caps = $$('#heroStory .sl'), nC = caps.length, hpN = $('#hpN'), hpBar = $('#hpBar');
  const htl = G.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: '.hero', start: 'top top', end: () => '+=' + Math.round(innerHeight * (1 + nC * 0.85)), pin: true, scrub: 1, anticipatePin: 1, invalidateOnRefresh: true,
    onUpdate: x => { st.hp = x.progress; hpBar.style.transform = 'scaleX(' + x.progress + ')'; hpN.textContent = String(Math.min(nC, 1 + Math.floor(x.progress * nC * 0.999))).padStart(2, '0'); },
    onToggle: x => x.isActive && focar('hub', 'topo') } });
  htl.to('.lbx', { scaleY: 1, duration: 0.8, ease: 'power2.inOut' }, 0)
    .to('.hero-in', { z: -520, rotationX: 32, yPercent: -12, opacity: 0, filter: 'blur(10px)', duration: 1, ease: 'power2.in' }, 0)
    .to('.scroll-cue', { opacity: 0, duration: 0.3 }, 0)
    .to('.meter', { opacity: 1, duration: 0.4 }, 0.4)
    .to('.story', { '--sv': 1, duration: 0.6 }, 0.5);
  caps.forEach((c, i) => {
    const ch = $$('.ch', c), k = $('.k', c), sb = $('.s', c), at = 0.9 + i * 1.7, dir = i % 2 ? 1 : -1, last = i === nC - 1;
    htl.set(c, { visibility: 'visible' }, at)
      .fromTo(ch, { opacity: 0, z: -900, rotationY: 95 * dir, yPercent: 70 }, { opacity: 1, z: 0, rotationY: 0, yPercent: 0, duration: 0.8, stagger: { each: 0.035, from: dir > 0 ? 'start' : 'end' }, ease: 'power3.out' }, at)
      .fromTo([k, sb], { opacity: 0, y: 24, letterSpacing: '.6em' }, { opacity: 1, y: 0, letterSpacing: (j, el) => el === k ? '.32em' : 'normal', duration: 0.6, stagger: 0.1, ease: 'power2.out' }, at + 0.2)
      .to(c, { duration: last ? 0.4 : 0.5 });
    if (!last) htl.to(ch, { opacity: 0, z: 520, rotationX: -70, yPercent: -40, duration: 0.6, stagger: { each: 0.02, from: 'center' }, ease: 'power2.in' }, at + 1.3)
      .to([k, sb], { opacity: 0, y: -20, duration: 0.4 }, at + 1.3)
      .set(c, { visibility: 'hidden' });
  });
  const fim = 0.9 + nC * 1.7;
  htl.to(caps[nC - 1], { scale: 1.6, opacity: 0, filter: 'blur(14px)', duration: 0.7, ease: 'power2.in' }, fim - 0.2)
    .to('.lbx', { scaleY: 0, duration: 0.6, ease: 'power2.inOut' }, fim)
    .to('.meter,.story', { opacity: 0, duration: 0.4 }, fim);

  // progresso geral
  ST.create({ start: 0, end: 'max', onUpdate: s => {
    st.p = s.progress; prog.style.transform = 'scaleX(' + s.progress + ')';
    st.v = st.vh = s.getVelocity();
    const y = s.scroll(); top.classList.toggle('on', y > innerHeight * 0.5); dock.classList.toggle('on', y > innerHeight * 0.4);
  } });

  // cada seção: cortina 3D entrando, palavras subindo, texto fantasma correndo, saída em profundidade
  $$('.sec').forEach((s, i) => {
    const card = $('.card', s), ghost = $('.ghost', s), h = $('h2.tt', s), w = palavras(h);
    const kids = $$('p,.stats .st,.prof .pf,.info,.seal span,.acts .b3,.fm>*', card);
    const lado = i % 2 ? 1 : -1;
    const cw = $('.cw', s);
    const tl = G.timeline({ scrollTrigger: { trigger: card, start: 'top bottom', end: 'top 58%', scrub: 0.7 } });
    tl.fromTo(card, { clipPath: 'inset(22% 12% 22% 12% round 40px)', rotationX: -28, rotationY: 10 * lado, y: 160, z: -200, opacity: 0.2 },
      { clipPath: 'inset(0% 0% 0% 0% round 26px)', rotationX: 0, rotationY: 0, y: 0, z: 0, opacity: 1, ease: 'power2.out', duration: 1 })
      .fromTo(w, { yPercent: 115, rotationX: -80 }, { yPercent: 0, rotationX: 0, stagger: 0.05, duration: 0.6, ease: 'power3.out' }, 0.25)
      .fromTo(kids, { y: 40, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.03, duration: 0.5, ease: 'power2.out' }, 0.35);
    // saída em profundidade só quando o cartão inteiro já passou do meio da tela
    G.to(cw, { y: -120, rotationX: 22, scale: 0.92, opacity: 0, ease: 'power2.in',
      scrollTrigger: { trigger: card, start: 'bottom 40%', end: 'bottom top', scrub: 0.7 } });
    if (ghost) G.fromTo(ghost, { xPercent: 25 * lado }, { xPercent: -25 * lado, ease: 'none', scrollTrigger: { trigger: s, start: 'top bottom', end: 'bottom top', scrub: true } });
    ST.create({ trigger: s, start: 'top 55%', end: 'bottom 45%', onToggle: x => x.isActive && focar(s.dataset.coin, s.id) });
    // números contando
    $$('.cnt', s).forEach(el => {
      const m = el.textContent.match(/^([\d.,]+)(.*)$/); if (!m) return;
      const dec = (m[1].split(',')[1] || '').length, alvo = parseFloat(m[1].replace(/\./g, '').replace(',', '.')), resto = m[2], o = { v: 0 };
      ST.create({ trigger: el, start: 'top 90%', once: true, onEnter: () => G.to(o, { v: alvo, duration: 1.8, ease: 'power3.out',
        onUpdate: () => { el.textContent = o.v.toFixed(dec).replace('.', ',') + resto; } }) });
    });
  });

  // foto da equipe com profundidade (parallax)
  $$('.foto img').forEach(im => G.fromTo(im, { yPercent: -12, scale: 1.08 }, { yPercent: 0, scale: 1, ease: 'none', scrollTrigger: { trigger: im.parentNode, start: 'top bottom', end: 'bottom top', scrub: true } }));

  // inclinação com o mouse e brilho
  if (matchMedia('(hover:hover)').matches) $$('.tilt').forEach(c => {
    const rx = G.quickTo(c, 'rotationX', { duration: 0.6, ease: 'power3' }), ry = G.quickTo(c, 'rotationY', { duration: 0.6, ease: 'power3' });
    c.addEventListener('pointermove', e => { const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      c.style.setProperty('--mx', x * 100 + '%'); c.style.setProperty('--my', y * 100 + '%'); ry((x - 0.5) * 8); rx((0.5 - y) * 8); });
    c.addEventListener('pointerleave', () => { rx(0); ry(0); });
  });

  // ícones acompanham a rolagem (dedo ou rodinha) e a posição do dedo/mouse
  const ics = $$('.kick .ic,.pf .av,.info>svg,.acts .b3>svg:first-child,#quick .qi svg,#dock a svg,.b3[data-via]>svg');
  G.set(ics, { transformPerspective: 260, force3D: true });
  const sets = ics.map(el => ({ ry: G.quickSetter(el, 'rotationY', 'deg'), rx: G.quickSetter(el, 'rotationX', 'deg'), x: G.quickSetter(el, 'x', 'px'), y: G.quickSetter(el, 'y', 'px'), s: G.quickSetter(el, 'scale') }));
  let hv = 0, px = 0, py = 0, tx = 0, ty = 0;
  addEventListener('pointermove', e => { tx = e.clientX / innerWidth - 0.5; ty = e.clientY / innerHeight - 0.5; }, { passive: true });
  addEventListener('touchmove', e => { const t = e.touches[0]; if (t) { tx = t.clientX / innerWidth - 0.5; ty = t.clientY / innerHeight - 0.5; } }, { passive: true });
  G.ticker.add((tm, dtm) => {
    const k = Math.min(1, dtm / 16.7);
    hv += ((st.vh || 0) - hv) * 0.18 * k; st.vh = (st.vh || 0) * Math.pow(0.88, k);
    px += (tx - px) * 0.08 * k; py += (ty - py) * 0.08 * k;
    const sv = G.utils.clamp(-1, 1, hv / 2200);
    if (Math.abs(sv) < 0.001 && Math.abs(tx - px) < 0.001 && Math.abs(ty - py) < 0.001 && !animar.mexeu) return;
    animar.mexeu = Math.abs(sv) > 0.001;
    for (let i = 0; i < sets.length; i++) {
      const o = sets[i], f = (i % 3) - 1;
      o.ry(sv * 70 + px * 34 + f * sv * 15); o.rx(-sv * 25 - py * 28); o.x(px * 9); o.y(py * 7 - sv * 8); o.s(1 + Math.abs(sv) * 0.18);
    }
  });

  addEventListener('load', () => ST.refresh());
}

/* ---------- área do administrador ---------- */
const CAMPOS = [
  ['Apresentação', [['nome', 'Nome'], ['slogan', 'Frase curta'], ['foto', 'Foto do Quem somos', 'foto', 'Vazio = foto da equipe da proposta'], ['apresentacao', 'Texto de apresentação', 'area'], ['anos', 'Anos no ar', 'txt', 'Só o número. Ex.: 9'], ['drt', 'Registro DRT'], ['cidade', 'Cidade'], ['seguidores', 'Seguidores no Instagram', 'txt', 'Ex.: 247 mil'], ['alcance', 'Contas alcançadas', 'txt', 'Ex.: 18 milhões'], ['visualizacoes', 'Visualizações em 30 dias', 'txt', 'Ex.: 61,6 mi']]],
  ['Instagram', [['instagram', 'Instagram oficial', 'ig', 'Só o @, sem link'], ['instagramReserva', 'Perfil reserva', 'ig', 'Vazio = não aparece']]],
  ['Facebook, YouTube e TikTok', [['facebook', 'Link do Facebook', 'url', 'Começando com https://  · vazio = não aparece'], ['youtube', 'Link do YouTube', 'url', 'Começando com https://'], ['tiktok', 'TikTok', 'tt', 'O @ ou o link']]],
  ['WhatsApp', [['whatsComercial', 'WhatsApp comercial', 'tel', '55 + DDD + número. Ex.: 5599981150506'], ['whatsComercialNome', 'Quem atende no comercial'], ['whatsComercialMsg', 'Mensagem pronta do comercial', 'area'], ['whatsRedacao', 'WhatsApp da redação', 'tel', 'Vazio = notícias vão para o comercial'], ['whatsRedacaoMsg', 'Mensagem pronta da redação', 'area']]],
  ['Grupo e e-mail', [['grupo', 'Link do grupo oficial de notícias', 'url', 'https://chat.whatsapp.com/…'], ['email', 'E-mail institucional', 'email']]],
  ['Localização', [['endereco', 'Endereço', 'txt', 'Vazio = mostra só a cidade'], ['horario', 'Horário de atendimento'], ['mapa', 'Link do Google Maps', 'url', 'Vazio = busca a cidade no mapa']]]
];
let sbc = null;
function sbLoad() {
  return sbc ? Promise.resolve(sbc) : new Promise((ok, no) => {
    const go = () => { try { sbc = window.supabase.createClient(SB.url, SB.key, { auth: { persistSession: true, autoRefreshToken: true, storageKey: 'pfo-auth' } }); ok(sbc); } catch (e) { no(e); } };
    if (window.supabase && window.supabase.createClient) return go();
    const s = document.createElement('script'); s.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.min.js'; s.onload = go; s.onerror = () => no(new Error('rede')); document.head.append(s);
  });
}
async function ehAdmin() {
  if (TESTE) return true;
  let tem = false; try { tem = !!localStorage.getItem('pfo-auth'); } catch (e) {}
  if (!tem) return false;
  try {
    const c = await sbLoad(); const s = (await c.auth.getSession()).data.session; if (!s) return false;
    const r = await c.from('perfis').select('papel').eq('user_id', s.user.id).maybeSingle();
    return !!(r.data && r.data.papel === 'admin');
  } catch (e) { return false; }
}
function validar(k, tipo, v) {
  v = v.trim(); if (!v) return k === 'nome' ? 'Coloque o nome.' : '';
  if ((tipo === 'url' || tipo === 'foto') && !okUrl(v)) return 'Link inválido: precisa começar com https://';
  if (tipo === 'url' && k === 'grupo' && !/^https:\/\/chat\.whatsapp\.com\//i.test(v)) return 'O link do grupo deve começar com https://chat.whatsapp.com/';
  if (tipo === 'tel' && !okTel(v)) return 'Número inválido: use 55 + DDD + número (12 ou 13 dígitos).';
  if (tipo === 'email' && !okMail(v)) return 'E-mail inválido.';
  if (tipo === 'ig' && !/^[a-z0-9._]{1,30}$/i.test(handle(v))) return 'Instagram inválido: coloque só o @.';
  if (tipo === 'tt' && !ttUrl(v)) return 'TikTok inválido.';
  return '';
}
function editor() {
  const ed = $('#ed'), bd = $('#edBody'), em = $('#edMsg');
  const msg = (t, c) => { em.textContent = t; em.className = 'em ' + (c || ''); };
  const opIco = sel => ICONES_EXTRAS.map(([k, l]) => '<option value="' + k + '"' + (k === sel ? ' selected' : '') + '>' + esc(l) + '</option>').join('');
  const linhaExtra = (x) => '<div class="xr">' +
    '<div class="xh"><span class="xi">' + svg(x.ico || 'link') + '</span><b>Link extra</b><span class="sp"></span>' +
    '<button type="button" class="xb" data-x="sobe" aria-label="Subir">' + svg('sobe') + '</button>' +
    '<button type="button" class="xb" data-x="desce" aria-label="Descer">' + svg('desce') + '</button>' +
    '<button type="button" class="xb r" data-x="apaga" aria-label="Apagar">' + svg('trash') + '</button></div>' +
    '<label>Título do botão<input data-x-t value="' + esc(x.t || '') + '" maxlength="60" placeholder="Ex.: Nosso site"></label>' +
    '<label>Descrição <small>opcional</small><input data-x-s value="' + esc(x.s || '') + '" maxlength="90" placeholder="Ex.: Notícias completas"></label>' +
    '<label>Link <small>https://… (também aceita mailto: e tel:)</small><input data-x-u value="' + esc(x.url || '') + '" inputmode="url" maxlength="300" placeholder="https://"></label>' +
    '<label>Ícone<select data-x-i>' + opIco(x.ico || 'link') + '</select></label></div>';
  function abrir() {
    bd.innerHTML = CAMPOS.map(([g, fs]) => '<fieldset><legend>' + esc(g) + '</legend>' + fs.map(([k, l, t, h]) =>
      '<label>' + esc(l) + (h ? ' <small>' + esc(h) + '</small>' : '') + (t === 'area' ? '<textarea data-k="' + k + '" data-t="area" maxlength="600">' + esc(C[k]) + '</textarea>' :
        '<input data-k="' + k + '" data-t="' + (t || 'txt') + '" value="' + esc(C[k]) + '" maxlength="300"' + (t === 'tel' ? ' inputmode="numeric"' : t === 'email' ? ' inputmode="email"' : (t === 'url' || t === 'foto') ? ' inputmode="url"' : '') + '>') + '</label>' +
      (t === 'foto' ? '<div class="fotoed"><img id="edFotoPv" src="' + esc(okUrl(C.foto) || FOTO_PADRAO) + '" alt=""><div><button type="button" class="b3 n sm" id="edFotoUp">' + svg('cam') + '<span>Enviar outra foto</span></button><button type="button" class="b3 n sm" id="edFotoPad">Usar a foto da proposta</button><input type="file" id="edFotoArq" accept="image/*" hidden></div></div>' : '')).join('') + '</fieldset>').join('') +
      '<fieldset id="edX"><legend>Links extras</legend><p class="xd">Para um site novo, loja, canal ou qualquer outro link. Cada um vira um botão com ícone na seção "Mais links".</p><div id="edXl">' +
      (C.extras || []).map(linhaExtra).join('') + '</div><button type="button" class="b3 sm" id="edXadd">' + svg('plus') + '<span>Acrescentar link</span></button></fieldset>';
    msg(TESTE ? 'Modo de teste local: salva só neste navegador.' : 'Campo vazio = o bloco some da página. Nada é publicado até você salvar.');
    ed.classList.add('on'); if (window.__lenis) window.__lenis.stop();
  }
  function fechar() { ed.classList.remove('on'); if (window.__lenis) window.__lenis.start(); }
  // botões dos links extras e da foto
  bd.addEventListener('click', e => {
    if (e.target.closest('#edXadd')) {
      const l = $('#edXl'); if ($$('.xr', l).length >= 12) { msg('Máximo de 12 links extras.', 'err'); return; }
      l.insertAdjacentHTML('beforeend', linhaExtra({ ico: 'site' })); const r = l.lastElementChild; $('[data-x-t]', r).focus(); r.scrollIntoView({ block: 'nearest' }); return;
    }
    const xb = e.target.closest('[data-x]');
    if (xb) {
      const r = xb.closest('.xr'), a = xb.dataset.x;
      if (a === 'apaga') { if (confirm('Apagar este link? (Só vale depois de salvar.)')) r.remove(); }
      else if (a === 'sobe' && r.previousElementSibling) r.parentNode.insertBefore(r, r.previousElementSibling);
      else if (a === 'desce' && r.nextElementSibling) r.parentNode.insertBefore(r.nextElementSibling, r);
      return;
    }
    if (e.target.closest('#edFotoUp')) { $('#edFotoArq').click(); return; }
    if (e.target.closest('#edFotoPad')) { $('[data-k=foto]', bd).value = ''; $('#edFotoPv').src = FOTO_PADRAO; msg('Vai usar a foto da equipe da proposta. Toque em Salvar.'); }
  });
  bd.addEventListener('change', async e => {
    if (e.target.matches('[data-x-i]')) { e.target.closest('.xr').querySelector('.xi').innerHTML = svg(e.target.value); return; }
    if (e.target.id !== 'edFotoArq') return;
    const f = e.target.files[0]; e.target.value = ''; if (!f) return;
    if (!/^image\//.test(f.type)) { msg('Escolha uma imagem (JPG, PNG ou WebP).', 'err'); return; }
    if (f.size > 8 * 1024 * 1024) { msg('A foto passa de 8 MB. Escolha uma menor.', 'err'); return; }
    if (TESTE) { msg('No teste local a foto não é enviada. Depois de publicado, o envio funciona.', 'err'); return; }
    msg('Enviando a foto…');
    try {
      const c = await sbLoad(), ext = (f.name.split('.').pop() || 'jpg').toLowerCase().replace(/[^a-z0-9]/g, '');
      const nome = 'contatos/' + Date.now() + '-' + Math.random().toString(36).slice(2, 8) + '.' + ext;
      const r = await c.storage.from('site').upload(nome, f, { contentType: f.type, upsert: false }); if (r.error) throw r.error;
      const url = c.storage.from('site').getPublicUrl(nome).data.publicUrl;
      $('[data-k=foto]', bd).value = url; $('#edFotoPv').src = url; msg('Foto enviada. Toque em Salvar para ela aparecer na página.', 'ok');
    } catch (x) { msg('Não foi possível enviar a foto. Entre de novo no sistema e tente outra vez.', 'err'); }
  });
  bd.addEventListener('input', e => { if (e.target.matches('[data-k=foto]')) { const u = okUrl(e.target.value.trim()); $('#edFotoPv').src = u || FOTO_PADRAO; } });
  async function salvar() {
    const d = {}; let erro = '';
    const marca = (el, e) => { el.classList.toggle('bad', !!e); if (e && !erro) { erro = e; el.focus(); } };
    $$('[data-k]', bd).forEach(el => {
      const k = el.dataset.k, t = el.dataset.t; let v = el.value.trim();
      marca(el, validar(k, t, v));
      if (t === 'tel') v = dig(v); if (t === 'ig') v = handle(v);
      d[k] = v;
    });
    d.extras = [];
    $$('#edXl .xr', bd).forEach(r => {
      const t = $('[data-x-t]', r), u = $('[data-x-u]', r), sd = $('[data-x-s]', r), ic = $('[data-x-i]', r);
      const tv = t.value.trim(), uv = u.value.trim();
      if (!tv && !uv) return; // linha em branco é ignorada
      marca(t, tv ? '' : 'Coloque o título do link extra.');
      marca(u, okLink(uv) ? '' : 'Link extra inválido: use https://, mailto: ou tel:');
      d.extras.push({ t: tv, s: sd.value.trim(), url: uv, ico: ic.value });
    });
    if (erro) { msg(erro, 'err'); return; }
    $('#edSave').disabled = true; msg('Salvando…');
    try {
      if (TESTE) localStorage.setItem('pfo-contatos-teste', JSON.stringify(d));
      else {
        const c = await sbLoad(); const s = (await c.auth.getSession()).data.session; if (!s) throw { m: 'Sua sessão terminou. Entre de novo no sistema.' };
        const r = await c.from('site_conteudo').upsert({ id: ID, dados: d }); if (r.error) throw { m: 'O banco não aceitou: ' + r.error.message };
      }
      msg('Salvo! Atualizando a página…', 'ok'); setTimeout(() => location.reload(), 900);
    } catch (e) { msg(e.m || 'Não foi possível salvar. Confira a internet e tente de novo.', 'err'); $('#edSave').disabled = false; }
  }
  $('#edBtn').addEventListener('click', abrir);
  $('#edClose').addEventListener('click', fechar);
  $('#edCancel').addEventListener('click', fechar);
  $('#edSave').addEventListener('click', salvar);
  $('#edReset').addEventListener('click', () => {
    if (!confirm('Voltar todos os campos para os contatos de partida? Os links extras também são apagados. (Só vale depois de salvar.)')) return;
    $$('[data-k]', bd).forEach(el => { el.value = PADRAO[el.dataset.k] || ''; el.classList.remove('bad'); });
    $('#edXl').innerHTML = limpaExtras(PADRAO.extras).map(linhaExtra).join(''); if ($('#edFotoPv')) $('#edFotoPv').src = FOTO_PADRAO;
    msg('Campos voltaram ao padrão. Toque em Salvar para confirmar.');
  });
  ed.addEventListener('click', e => { if (e.target === ed) fechar(); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && ed.classList.contains('on')) fechar(); });
  return abrir;
}
async function admin() {
  const abrir = editor();
  const link = $('#admLink');
  const voltar = location.pathname + '?editar=1';
  link.href = '../../?voltar=' + encodeURIComponent(voltar);
  if (await ehAdmin()) {
    $('#edBtn').style.display = 'inline-flex';
    link.href = '#'; link.addEventListener('click', e => { e.preventDefault(); abrir(); });
    if (qs.get('editar') === '1') abrir();
  } else if (qs.get('editar') === '1') toast('Entre no sistema como administrador para editar os contatos.');
}

/* ---------- início ---------- */
(async function () {
  window.__pfo = window.__pfo || { focus: 'hub', p: 0, coins: [] };
  await carregar();
  montar();
  formularios();
  // a cena 3D é carregada depois que a página sabe quais canais existem
  const m = document.createElement('script'); m.type = 'module'; m.src = 'cena3d.js?v=5'; document.body.append(m);
  animar();
  admin();
})();
})();
