import { firebaseConfig } from './config.js';

const B = firebaseConfig ? await import('./backend-firebase.js') : await import('./backend-demo.js');

// ---------- ícones (traço simples, herdam a cor do texto) ----------
const P = {
  cart: '<circle cx="6" cy="19" r="2"/><circle cx="17" cy="19" r="2"/><path d="M17 17H6V3H4"/><path d="M6 5l14 1-1 7H6"/>',
  home: '<path d="M5 12H3l9-9 9 9h-2"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/><path d="M10 12h4v4h-4z"/>',
  users: '<circle cx="9" cy="7" r="4"/><path d="M3 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/><path d="M21 21v-2a4 4 0 0 0-3-3.85"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  check: '<path d="M5 12l5 5L20 7"/>',
  alert: '<path d="M12 9v4"/><path d="M10.36 3.6L2.3 17.6A1.9 1.9 0 0 0 3.94 20.5h16.12a1.9 1.9 0 0 0 1.64-2.9L13.64 3.6a1.9 1.9 0 0 0-3.28 0z"/><path d="M12 16.5h.01"/>',
  edit: '<path d="M4 20h4L18.5 9.5a2.83 2.83 0 0 0-4-4L4 16v4"/><path d="M13.5 6.5l4 4"/>',
  trash: '<path d="M4 7h16M10 11v6M14 11v6M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2l1-12M9 7V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3"/>',
  share: '<circle cx="6" cy="12" r="3"/><circle cx="18" cy="6" r="3"/><circle cx="18" cy="18" r="3"/><path d="M8.7 10.7l6.6-3.4M8.7 13.3l6.6 3.4"/>',
  copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
  out: '<path d="M14 8V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h7a2 2 0 0 0 2-2v-2"/><path d="M9 12h12l-3-3M18 15l3-3"/>',
  google: '<path d="M20.9 12.2c0-.7-.1-1.3-.2-1.9H12v3.6h5a4.3 4.3 0 0 1-1.9 2.8v2.3h3A9 9 0 0 0 20.9 12.2z"/><path d="M12 21c2.4 0 4.5-.8 6-2.2l-3-2.3c-.8.6-1.8.9-3 .9-2.3 0-4.3-1.6-5-3.7H4v2.4A9 9 0 0 0 12 21z"/><path d="M7 13.7a5.4 5.4 0 0 1 0-3.4V7.9H4a9 9 0 0 0 0 8.2z"/><path d="M12 6.6c1.3 0 2.5.5 3.4 1.3L18 5.3A9 9 0 0 0 4 7.9l3 2.4c.7-2.1 2.7-3.7 5-3.7z"/>',
};
const ic = (n, cls = '') => `<svg class="ic ${cls}" viewBox="0 0 24 24" aria-hidden="true">${P[n]}</svg>`;
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const $ = (sel, root = document) => root.querySelector(sel);

// ---------- dados fixos ----------
const NIVEIS = [
  { k: 'cheio', t: 'Cheio' },
  { k: 'metade', t: 'Metade' },
  { k: 'acabando', t: 'Acabando' },
  { k: 'acabou', t: 'Acabou' },
];
const ORDEM = { acabou: 0, acabando: 1, metade: 2, cheio: 3 };
const PARENTESCOS = ['Pai', 'Mãe', 'Marido', 'Esposa', 'Filho', 'Filha', 'Avô', 'Avó', 'Irmão', 'Irmã', 'Tio', 'Tia', 'Neto', 'Neta', 'Outro'];
const SUGESTOES = ['Arroz', 'Feijão', 'Açúcar', 'Café', 'Sal', 'Óleo', 'Azeite', 'Macarrão', 'Farinha de trigo', 'Farinha de mandioca', 'Fubá', 'Aveia', 'Leite', 'Leite condensado', 'Creme de leite', 'Manteiga', 'Margarina', 'Queijo', 'Presunto', 'Iogurte', 'Requeijão', 'Ovos', 'Pão', 'Pão de forma', 'Biscoito', 'Bolacha', 'Achocolatado', 'Cereal', 'Carne moída', 'Frango', 'Linguiça', 'Bife', 'Peixe', 'Salsicha', 'Banana', 'Maçã', 'Laranja', 'Limão', 'Mamão', 'Uva', 'Tomate', 'Cebola', 'Alho', 'Batata', 'Cenoura', 'Alface', 'Abobrinha', 'Pimentão', 'Molho de tomate', 'Extrato de tomate', 'Milho', 'Ervilha', 'Atum', 'Sardinha', 'Maionese', 'Ketchup', 'Mostarda', 'Vinagre', 'Tempero', 'Água', 'Suco', 'Refrigerante', 'Papel higiênico', 'Sabonete', 'Shampoo', 'Condicionador', 'Pasta de dente', 'Escova de dente', 'Desodorante', 'Detergente', 'Sabão em pó', 'Sabão líquido', 'Amaciante', 'Água sanitária', 'Desinfetante', 'Esponja', 'Saco de lixo', 'Papel toalha', 'Guardanapo', 'Papel alumínio', 'Filme plástico', 'Fralda', 'Ração'];

// ---------- estado ----------
const S = { user: null, profile: null, casa: null, itens: [], tab: 'comprar', urgenteNovo: false, unsubs: [] };
const app = $('#app');
$('#sugestoes').innerHTML = SUGESTOES.map((s) => `<option value="${esc(s)}">`).join('');

const meuNick = () => S.casa?.membros?.[S.user?.uid]?.nick || S.profile?.nickname || 'alguém';
const diasDesde = (t) => {
  if (!t) return null;
  const d = Math.floor((Date.now() - t) / 86400000);
  return d <= 0 ? 'hoje' : d === 1 ? 'ontem' : `há ${d} dias`;
};

// ---------- toast com "desfazer" ----------
let toastTimer;
function toast(msg, undo) {
  const el = $('#toast');
  el.innerHTML = `<span>${esc(msg)}</span>${undo ? '<button type="button">Desfazer</button>' : ''}`;
  el.hidden = false;
  if (undo) $('button', el).onclick = () => { undo(); el.hidden = true; };
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.hidden = true; }, 4500);
}
const falhou = (e) => { console.error(e); toast('Não deu certo. Confira a internet e tente de novo.'); };

// ---------- telas: entrada ----------
function telaLogin() {
  app.innerHTML = `
    <main class="center">
      <img class="logo-img big" src="icons/icon.svg" alt="">
      <h1 class="brand">Compras da casa</h1>
      <p class="tagline">COMPRAS EM FAMÍLIA</p>
      <button class="btn btn-light" id="entrar">${B.mode === 'demo' ? 'Entrar no modo teste' : `${ic('google')} Entrar com Google`}</button>
      ${B.mode === 'demo' ? '<p class="note">Modo teste: os dados ficam só neste aparelho até o Firebase ser ligado.</p>' : ''}
    </main>`;
  $('#entrar').onclick = () => B.signIn().catch(falhou);
}

function telaBoasVindas() {
  const primeiroNome = (S.user.name || '').split(' ')[0].toLowerCase();
  const nick = S.profile?.nickname || primeiroNome;
  const conviteUrl = new URLSearchParams(location.search).get('convite') || '';
  app.innerHTML = `
    <main class="page narrow">
      <img class="logo-img small" src="icons/icon.svg" alt="">
      <h1>Olá! Vamos começar</h1>
      <form id="f" class="stack" novalidate>
        <label>Seu nickname<input name="nick" value="${esc(nick)}" maxlength="20" autocomplete="nickname" required></label>
        <label>Quem você é na casa
          <select name="par">${PARENTESCOS.map((p) => `<option>${p}</option>`).join('')}</select>
        </label>
        <div class="seg" role="tablist">
          <button type="button" data-m="nova" class="${conviteUrl ? '' : 'on'}">Criar uma casa</button>
          <button type="button" data-m="entrar" class="${conviteUrl ? 'on' : ''}">Tenho um código</button>
        </div>
        <label id="lNome" ${conviteUrl ? 'hidden' : ''}>Nome da casa<input name="nome" placeholder="Casa dos Lopes" maxlength="30"></label>
        <label id="lCod" ${conviteUrl ? '' : 'hidden'}>Código de convite<input name="cod" value="${esc(conviteUrl)}" placeholder="K7P2QX" maxlength="6" autocapitalize="characters" class="mono"></label>
        <p class="err" id="err" hidden></p>
        <button class="btn btn-primary" type="submit">Continuar</button>
      </form>
      <button class="link" id="sair">Sair da conta</button>
    </main>`;
  let modo = conviteUrl ? 'entrar' : 'nova';
  app.querySelectorAll('.seg button').forEach((b) => b.onclick = () => {
    modo = b.dataset.m;
    app.querySelectorAll('.seg button').forEach((x) => x.classList.toggle('on', x === b));
    $('#lNome').hidden = modo !== 'nova';
    $('#lCod').hidden = modo !== 'entrar';
  });
  $('#sair').onclick = () => B.signOut();
  const err = (m) => { const e = $('#err'); e.textContent = m; e.hidden = !m; };
  $('#f').oninput = () => err('');
  $('#f').onsubmit = async (ev) => {
    ev.preventDefault();
    const f = ev.target;
    const nick = f.nick.value.trim();
    const parentesco = f.par.value;
    if (!nick) return err('Escolha um nickname.');
    const btn = $('button[type=submit]', f);
    btn.disabled = true;
    try {
      let casaId;
      if (modo === 'nova') {
        const nome = f.nome.value.trim();
        if (!nome) { btn.disabled = false; return err('Dê um nome para a casa.'); }
        let codigo;
        do { codigo = novoCodigo(); } while (await B.codigoExiste(codigo));
        casaId = await B.createCasa(S.user, { nome, nick, parentesco, codigo });
      } else {
        const codigo = f.cod.value.trim().toUpperCase();
        if (codigo.length !== 6) { btn.disabled = false; return err('O código tem 6 letras e números.'); }
        try { casaId = await B.joinCasa(S.user, { codigo, nick, parentesco }); }
        catch { btn.disabled = false; return err('Código não encontrado. Confira com quem te convidou.'); }
      }
      await B.saveProfile(S.user.uid, { nickname: nick, casaId });
      S.profile = { nickname: nick, casaId };
      if (conviteUrl) history.replaceState(null, '', location.pathname);
      conectar(casaId);
    } catch (e) { btn.disabled = false; falhou(e); }
  };
}

function novoCodigo() {
  const a = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  return Array.from(crypto.getRandomValues(new Uint8Array(6)), (n) => a[n % a.length]).join('');
}

// ---------- conexão com a casa ----------
function desconectar() { S.unsubs.forEach((u) => u()); S.unsubs = []; S.casa = null; S.itens = []; }

function conectar(casaId) {
  desconectar();
  S.tab = 'comprar';
  shell();
  S.unsubs.push(B.watchCasa(casaId, (casa) => {
    if (!casa || !casa.memberIds?.includes(S.user.uid)) {
      desconectar();
      S.profile = { ...S.profile, casaId: null };
      return telaBoasVindas();
    }
    S.casa = casa;
    atualizar();
  }));
  S.unsubs.push(B.watchItens(casaId, (itens) => { S.itens = itens; atualizar(); }));
}

// ---------- casca principal (cabeçalho, campo de adicionar, abas) ----------
function shell() {
  const t = S.tab;
  const add = t === 'familia' ? '' : `
    <form class="addbar" id="add" autocomplete="off">
      <input name="nome" list="sugestoes" placeholder="${t === 'comprar' ? 'O que precisa comprar?' : 'O que tem em casa?'}" maxlength="40" aria-label="Nome do item">
      ${t === 'comprar' ? `<button type="button" class="icon-btn ${S.urgenteNovo ? 'urg-on' : ''}" id="urgNovo" aria-pressed="${S.urgenteNovo}" aria-label="Marcar como urgente">${ic('alert')}</button>` : ''}
      <button class="icon-btn add" aria-label="Adicionar">${ic('plus')}</button>
    </form>`;
  app.innerHTML = `
    <header class="top">
      <img class="logo-img tiny" src="icons/icon.svg" alt="">
      <div><h1 id="casaNome">${esc(S.casa?.nome || 'Compras da casa')}</h1><p id="casaSub" class="sub"></p></div>
    </header>
    ${add}
    <main id="content" class="content"></main>
    <nav class="tabs">
      ${[['comprar', 'cart', 'Comprar'], ['casa', 'home', 'Em casa'], ['familia', 'users', 'Família']].map(([k, i, l]) =>
        `<button data-tab="${k}" class="${t === k ? 'on' : ''}">${ic(i)}<span>${l}</span>${k === 'comprar' ? '<b id="badge" hidden></b>' : ''}</button>`).join('')}
    </nav>`;
  app.querySelectorAll('[data-tab]').forEach((b) => b.onclick = () => { S.tab = b.dataset.tab; shell(); });
  const form = $('#add');
  if (form) {
    form.onsubmit = (ev) => { ev.preventDefault(); adicionar(form.nome.value); form.nome.value = ''; };
    const u = $('#urgNovo');
    if (u) u.onclick = () => { S.urgenteNovo = !S.urgenteNovo; u.classList.toggle('urg-on', S.urgenteNovo); u.setAttribute('aria-pressed', S.urgenteNovo); };
  }
  $('#content').onclick = acao;
  atualizar();
}

function atualizar() {
  if (!$('#content')) return;
  const nome = $('#casaNome'); if (nome && S.casa) nome.textContent = S.casa.nome;
  const n = S.casa ? Object.keys(S.casa.membros || {}).length : 0;
  $('#casaSub').textContent = n ? `${n} ${n === 1 ? 'pessoa' : 'pessoas'}` : '';
  const falta = S.itens.filter((i) => i.naLista).length;
  const badge = $('#badge'); badge.textContent = falta; badge.hidden = !falta;
  badge.classList.toggle('red', S.itens.some((i) => i.naLista && i.urgente));
  $('#content').innerHTML = S.tab === 'comprar' ? vComprar() : S.tab === 'casa' ? vCasa() : vFamilia();
  if (S.tab === 'familia') ligarFamilia();
}

// ---------- adicionar ----------
async function adicionar(nomeBruto) {
  const nome = nomeBruto.trim().replace(/\s+/g, ' ');
  if (!nome || !S.casa) return;
  const nomeFmt = nome[0].toUpperCase() + nome.slice(1);
  const existente = S.itens.find((i) => i.nome.toLowerCase() === nome.toLowerCase());
  const naLista = S.tab === 'comprar';
  const urgente = naLista && S.urgenteNovo;
  try {
    if (existente) {
      if (naLista) await B.updateItem(S.casa.id, existente.id, { naLista: true, urgente: urgente || !!existente.urgente, ...(urgente ? { nivel: 'acabou' } : {}) });
      toast(naLista ? `${existente.nome} voltou para a lista` : `${existente.nome} já está em casa`);
    } else {
      await B.addItem(S.casa.id, {
        nome: nomeFmt, qtd: '', nivel: naLista ? (urgente ? 'acabou' : null) : 'cheio', naLista, urgente,
        por: meuNick(), porUid: S.user.uid, compradoEm: naLista ? null : Date.now(),
      });
    }
    if (urgente) { S.urgenteNovo = false; const u = $('#urgNovo'); if (u) { u.classList.remove('urg-on'); u.setAttribute('aria-pressed', 'false'); } }
  } catch (e) { falhou(e); }
}

// ---------- aba Comprar ----------
function vComprar() {
  const lista = S.itens.filter((i) => i.naLista);
  const urg = lista.filter((i) => i.urgente).sort((a, b) => b.atualizadoEm - a.atualizadoEm);
  const resto = lista.filter((i) => !i.urgente).sort((a, b) => (ORDEM[a.nivel] ?? 1.5) - (ORDEM[b.nivel] ?? 1.5) || b.criadoEm - a.criadoEm);
  const metade = S.itens.filter((i) => !i.naLista && i.nivel === 'metade').sort((a, b) => a.nome.localeCompare(b.nome));
  if (!lista.length && !metade.length) {
    return `<div class="empty">${ic('cart', 'big')}<h2>Nada para comprar</h2><p>Escreva acima o que está faltando. Todo mundo da casa vê na hora.</p></div>`;
  }
  let h = '';
  if (urg.length) {
    h += `<h2 class="sec red">${ic('alert')} Urgente, não pode faltar</h2>`;
    h += urg.map((i) => `
      <article class="urg-card">
        <button class="urg-check" data-act="comprei" data-id="${i.id}" aria-label="Comprei ${esc(i.nome)}">${ic('check')}</button>
        <div class="grow" data-act="editar" data-id="${i.id}">
          <p class="urg-nome">${esc(i.nome)}${i.qtd ? ` <span class="qtd">${esc(i.qtd)}</span>` : ''}</p>
          <p class="meta">pedido por ${esc(i.por || 'alguém')}</p>
        </div>
        <button class="icon-btn urg-on" data-act="urgente" data-id="${i.id}" aria-label="Tirar urgência">${ic('alert')}</button>
      </article>`).join('');
  }
  if (resto.length) {
    h += `<h2 class="sec">Para comprar <span class="count">${resto.length}</span></h2><ul class="rows">`;
    h += resto.map((i) => `
      <li class="row">
        <button class="check" data-act="comprei" data-id="${i.id}" aria-label="Comprei ${esc(i.nome)}"></button>
        <div class="grow" data-act="editar" data-id="${i.id}">
          <p class="nome">${esc(i.nome)}${i.qtd ? ` <span class="qtd">${esc(i.qtd)}</span>` : ''}</p>
          <p class="meta">${i.nivel === 'acabando' ? '<span class="pill amber">acabando</span> ' : ''}${esc(i.por || '')}</p>
        </div>
        <button class="icon-btn ghost" data-act="urgente" data-id="${i.id}" aria-label="Marcar ${esc(i.nome)} como urgente">${ic('alert')}</button>
      </li>`).join('');
    h += '</ul>';
  }
  if (metade.length) {
    h += `<h2 class="sec">Na metade, fique de olho <span class="count">${metade.length}</span></h2><ul class="rows">`;
    h += metade.map((i) => `
      <li class="row">
        <span class="half" aria-hidden="true"></span>
        <div class="grow"><p class="nome">${esc(i.nome)}</p><p class="meta">em casa, pela metade</p></div>
        <button class="btn-sm" data-act="pnl" data-id="${i.id}">${ic('plus')} Lista</button>
      </li>`).join('');
    h += '</ul>';
  }
  return h;
}

// ---------- aba Em casa ----------
function vCasa() {
  const itens = [...S.itens].sort((a, b) => (ORDEM[a.nivel] ?? 1.5) - (ORDEM[b.nivel] ?? 1.5) || a.nome.localeCompare(b.nome));
  if (!itens.length) {
    return `<div class="empty">${ic('home', 'big')}<h2>Sua despensa</h2><p>Cadastre o que costuma ter em casa. Quando algo começar a acabar, mude o nível e ele vai sozinho para a lista.</p></div>`;
  }
  return `<p class="hint">Toque no nível quando algo começar a acabar. "Acabando" vai para a lista, "Acabou" vai como urgente.</p>` +
    itens.map((i) => {
      const quando = i.naLista ? (i.urgente ? '<span class="pill red">urgente na lista</span>' : '<span class="pill navy">na lista</span>')
        : i.compradoEm ? `comprado ${diasDesde(i.compradoEm)}` : '';
      return `
      <article class="pantry lvl-${i.nivel || 'cheio'}">
        <div class="pantry-top" data-act="editar" data-id="${i.id}">
          <p class="nome">${esc(i.nome)}${i.qtd ? ` <span class="qtd">${esc(i.qtd)}</span>` : ''}</p>
          <p class="meta">${quando}</p>
        </div>
        <div class="levels" role="group" aria-label="Quanto tem de ${esc(i.nome)}">
          ${NIVEIS.map((n) => `<button data-act="nivel" data-n="${n.k}" data-id="${i.id}" class="lv ${n.k} ${i.nivel === n.k ? 'on' : ''}" aria-pressed="${i.nivel === n.k}">${n.t}</button>`).join('')}
        </div>
      </article>`;
    }).join('');
}

// ---------- aba Família ----------
function vFamilia() {
  const c = S.casa;
  if (!c) return '';
  const membros = Object.entries(c.membros || {}).sort(([a], [b]) => (a === S.user.uid ? -1 : b === S.user.uid ? 1 : 0));
  const cores = ['c1', 'c2', 'c3', 'c4', 'c5'];
  return `
    <ul class="rows">
      ${membros.map(([uid, m], k) => `
        <li class="row">
          <span class="av ${cores[k % cores.length]}">${esc((m.nick || '?')[0].toUpperCase())}</span>
          <div class="grow"><p class="nome">${esc(m.nick)}${uid === S.user.uid ? ' <span class="pill navy">você</span>' : ''}</p><p class="meta">${esc(m.parentesco || '')}</p></div>
          ${uid === S.user.uid ? `<button class="icon-btn ghost" id="editMe" aria-label="Editar seu nickname">${ic('edit')}</button>` : ''}
        </li>`).join('')}
    </ul>
    <section class="invite">
      <p class="meta">Código de convite da casa</p>
      <p class="code">${esc(c.codigo)}</p>
      <div class="two">
        <button class="btn btn-primary" id="share">${ic('share')} Convidar</button>
        <button class="btn btn-light" id="copy">${ic('copy')} Copiar</button>
      </div>
      <p class="note">Quem receber o link entra com a conta Google e já cai direto na sua casa.</p>
    </section>
    <div class="danger-zone">
      <button class="link" id="leave">Sair desta casa</button>
      <button class="link" id="logout">${ic('out')} Sair da conta</button>
    </div>
    ${B.mode === 'demo' ? '<p class="note">Modo teste ligado. Os dados ficam só neste aparelho.</p>' : ''}`;
}

function ligarFamilia() {
  const c = S.casa;
  const url = `${location.origin}${location.pathname}?convite=${c.codigo}`;
  const msg = `Entra no nosso Compras da casa, "${c.nome}": ${url}\nSe pedir código: ${c.codigo}`;
  $('#share').onclick = async () => {
    if (navigator.share) { try { await navigator.share({ title: 'Compras da casa', text: msg }); } catch {} }
    else window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, '_blank');
  };
  $('#copy').onclick = async () => { try { await navigator.clipboard.writeText(msg); toast('Convite copiado'); } catch { toast(c.codigo); } };
  $('#logout').onclick = () => { desconectar(); B.signOut(); };
  $('#leave').onclick = () => confirmar('Sair desta casa?', 'Você deixa de ver a lista. Dá para voltar depois com o código.', 'Sair da casa', async () => {
    const id = c.id; desconectar(); await B.leaveCasa(id, S.user.uid); S.profile = { ...S.profile, casaId: null }; telaBoasVindas();
  });
  $('#editMe').onclick = () => editarEu();
}

// ---------- ações nas listas ----------
async function acao(ev) {
  const el = ev.target.closest('[data-act]');
  if (!el) return;
  const it = S.itens.find((i) => i.id === el.dataset.id);
  if (!it) return;
  const cid = S.casa.id;
  try {
    switch (el.dataset.act) {
      case 'comprei': {
        const antes = { naLista: it.naLista, urgente: !!it.urgente, nivel: it.nivel, compradoEm: it.compradoEm ?? null };
        el.closest('.row, .urg-card')?.classList.add('saindo');
        await B.updateItem(cid, it.id, { naLista: false, urgente: false, nivel: 'cheio', compradoEm: Date.now(), compradoPor: meuNick() });
        toast(`${it.nome} comprado`, () => B.updateItem(cid, it.id, antes));
        break;
      }
      case 'urgente':
        await B.updateItem(cid, it.id, { urgente: !it.urgente, ...(it.urgente ? {} : { naLista: true }) });
        break;
      case 'pnl':
        await B.updateItem(cid, it.id, { naLista: true, nivel: 'metade' });
        toast(`${it.nome} foi para a lista`);
        break;
      case 'nivel': {
        const n = el.dataset.n;
        const patch = { nivel: n };
        if (n === 'cheio') Object.assign(patch, { naLista: false, urgente: false });
        if (n === 'acabando') patch.naLista = true;
        if (n === 'acabou') Object.assign(patch, { naLista: true, urgente: true });
        await B.updateItem(cid, it.id, patch);
        if (n === 'acabando' && !it.naLista) toast(`${it.nome} foi para a lista`);
        if (n === 'acabou' && !it.urgente) toast(`${it.nome} foi para a lista como urgente`);
        break;
      }
      case 'editar':
        editarItem(it);
        break;
    }
  } catch (e) { falhou(e); }
}

// ---------- janelas ----------
const dlg = $('#dlg');
function editarItem(it) {
  dlg.innerHTML = `
    <form method="dialog" class="stack" id="fe">
      <h2>Editar item</h2>
      <label>Nome<input name="nome" value="${esc(it.nome)}" maxlength="40" required></label>
      <label>Quantidade ou detalhe<input name="qtd" value="${esc(it.qtd || '')}" placeholder="2 pacotes, marca tal…" maxlength="30"></label>
      <label class="check-line"><input type="checkbox" name="urg" ${it.urgente ? 'checked' : ''}> Urgente, não pode faltar</label>
      <p class="meta">Adicionado por ${esc(it.por || 'alguém')}${it.compradoPor ? ` · última compra: ${esc(it.compradoPor)}` : ''}</p>
      <div class="two">
        <button type="button" class="btn btn-danger-ghost" id="del">${ic('trash')} Apagar</button>
        <button class="btn btn-primary" value="ok">Salvar</button>
      </div>
      <button type="button" class="link" id="cancel">Cancelar</button>
    </form>`;
  dlg.showModal();
  $('#cancel', dlg).onclick = () => dlg.close();
  $('#del', dlg).onclick = async () => {
    dlg.close();
    const copia = { ...it }; delete copia.id;
    try { await B.deleteItem(S.casa.id, it.id); toast(`${it.nome} apagado`, () => B.addItem(S.casa.id, copia)); } catch (e) { falhou(e); }
  };
  $('#fe', dlg).onsubmit = async (ev) => {
    const f = ev.target;
    const nome = f.nome.value.trim();
    if (!nome) { ev.preventDefault(); return; }
    const urg = f.urg.checked;
    try { await B.updateItem(S.casa.id, it.id, { nome, qtd: f.qtd.value.trim(), urgente: urg, ...(urg ? { naLista: true } : {}) }); } catch (e) { falhou(e); }
  };
}

function editarEu() {
  const m = S.casa.membros[S.user.uid] || {};
  dlg.innerHTML = `
    <form method="dialog" class="stack" id="fm">
      <h2>Seu perfil</h2>
      <label>Nickname<input name="nick" value="${esc(m.nick)}" maxlength="20" required></label>
      <label>Quem você é na casa<select name="par">${PARENTESCOS.map((p) => `<option ${p === m.parentesco ? 'selected' : ''}>${p}</option>`).join('')}</select></label>
      <div class="two"><button type="button" class="btn btn-light" id="cancel">Cancelar</button><button class="btn btn-primary">Salvar</button></div>
    </form>`;
  dlg.showModal();
  $('#cancel', dlg).onclick = () => dlg.close();
  $('#fm', dlg).onsubmit = async (ev) => {
    const nick = ev.target.nick.value.trim();
    if (!nick) { ev.preventDefault(); return; }
    try {
      await B.updateMember(S.casa.id, S.user.uid, { nick, parentesco: ev.target.par.value });
      await B.saveProfile(S.user.uid, { nickname: nick });
    } catch (e) { falhou(e); }
  };
}

function confirmar(titulo, texto, botao, fn) {
  dlg.innerHTML = `
    <form method="dialog" class="stack">
      <h2>${esc(titulo)}</h2><p>${esc(texto)}</p>
      <div class="two"><button class="btn btn-light" value="no">Cancelar</button><button class="btn btn-danger" value="yes">${esc(botao)}</button></div>
    </form>`;
  dlg.onclose = () => { dlg.onclose = null; if (dlg.returnValue === 'yes') fn().catch(falhou); };
  dlg.returnValue = '';
  dlg.showModal();
}

// ---------- início ----------
B.onAuth(async (user) => {
  desconectar();
  S.user = user;
  if (!user) return telaLogin();
  try { S.profile = await B.getProfile(user.uid); } catch (e) { S.profile = null; console.error(e); }
  if (S.profile?.casaId && S.profile?.nickname) conectar(S.profile.casaId);
  else telaBoasVindas();
});

if ('serviceWorker' in navigator && location.protocol === 'https:') {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
