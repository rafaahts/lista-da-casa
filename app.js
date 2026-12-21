import { firebaseConfig } from './config.js';

// No computador (localhost) dá para testar sem login com ?teste na URL.
const modoTeste = !firebaseConfig || (location.hostname === 'localhost' && new URLSearchParams(location.search).has('teste'));
const B = modoTeste ? await import('./backend-demo.js') : await import('./backend-firebase.js');

// ---------- ícones (traço simples, herdam a cor do texto) ----------
const P = {
  cart: '<circle cx="6" cy="19" r="2"/><circle cx="17" cy="19" r="2"/><path d="M17 17H6V3H4"/><path d="M6 5l14 1-1 7H6"/>',
  home: '<path d="M5 12H3l9-9 9 9h-2"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/><path d="M10 12h4v4h-4z"/>',
  users: '<circle cx="9" cy="7" r="4"/><path d="M3 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/><path d="M21 21v-2a4 4 0 0 0-3-3.85"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  search: '<circle cx="10" cy="10" r="7"/><path d="M21 21l-6-6"/>',
  arrow: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
  chevron: '<path d="M6 9l6 6 6-6"/>',
  x: '<path d="M18 6L6 18M6 6l12 12"/>',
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
// Níveis do que tem em casa. "p" é quanto a barrinha mostra cheio.
const NIVEIS = [
  { k: 'acabou', t: 'Acabou', p: 0 },
  { k: 'acabando', t: 'Pouco', p: 25 },
  { k: 'metade', t: 'Metade', p: 50 },
  { k: 'cheio', t: 'Cheio', p: 100 },
];
const PARENTESCOS = ['Pai', 'Mãe', 'Marido', 'Esposa', 'Filho', 'Filha', 'Avô', 'Avó', 'Irmão', 'Irmã', 'Tio', 'Tia', 'Neto', 'Neta', 'Outro'];
// Lista padrão de produtos de mercado, separada como nas seções do mercado.
// (Dá para adicionar qualquer outro escrevendo; esses vão para "Outros".)
const CATEGORIAS = [
  ['Cesta básica', ['Arroz', 'Feijão', 'Feijão preto', 'Açúcar', 'Açúcar mascavo', 'Sal', 'Óleo', 'Azeite', 'Macarrão', 'Macarrão instantâneo',
    'Farinha de trigo', 'Farinha de mandioca', 'Farofa pronta', 'Fubá', 'Amido de milho', 'Fermento', 'Lentilha', 'Grão-de-bico',
    'Molho de tomate', 'Extrato de tomate', 'Milho em lata', 'Ervilha em lata', 'Seleta de legumes', 'Atum', 'Sardinha', 'Azeitona', 'Palmito']],
  ['Café da manhã', ['Café', 'Café em cápsula', 'Chá', 'Adoçante', 'Achocolatado', 'Leite em pó', 'Cereal matinal', 'Aveia', 'Granola', 'Tapioca',
    'Polvilho', 'Mel', 'Geleia', 'Pasta de amendoim', 'Torrada', 'Biscoito', 'Biscoito recheado', 'Bolacha de água e sal']],
  ['Hortifrúti', ['Banana', 'Maçã', 'Laranja', 'Limão', 'Mamão', 'Melancia', 'Melão', 'Uva', 'Abacaxi', 'Manga', 'Morango', 'Pera', 'Abacate', 'Kiwi',
    'Maracujá', 'Tomate', 'Cebola', 'Alho', 'Batata', 'Batata-doce', 'Mandioca', 'Cenoura', 'Beterraba', 'Abobrinha', 'Abóbora', 'Berinjela', 'Chuchu',
    'Pepino', 'Pimentão', 'Alface', 'Rúcula', 'Couve', 'Repolho', 'Brócolis', 'Couve-flor', 'Espinafre', 'Cheiro-verde', 'Cebolinha', 'Salsinha',
    'Gengibre', 'Milho verde', 'Vagem']],
  ['Açougue e peixaria', ['Carne moída', 'Bife', 'Patinho', 'Acém', 'Costela', 'Picanha', 'Frango', 'Peito de frango', 'Coxa de frango', 'Linguiça',
    'Salsicha', 'Bacon', 'Carne de porco', 'Peixe', 'Filé de tilápia', 'Camarão', 'Hambúrguer']],
  ['Frios e laticínios', ['Leite', 'Leite condensado', 'Creme de leite', 'Manteiga', 'Margarina', 'Requeijão', 'Iogurte', 'Ovos', 'Queijo muçarela',
    'Queijo prato', 'Queijo minas', 'Queijo ralado', 'Cream cheese', 'Presunto', 'Peito de peru', 'Mortadela', 'Salame']],
  ['Padaria', ['Pão francês', 'Pão de forma', 'Pão de queijo', 'Bolo']],
  ['Temperos e molhos', ['Maionese', 'Ketchup', 'Mostarda', 'Molho shoyu', 'Vinagre', 'Tempero pronto', 'Caldo de galinha', 'Caldo de carne',
    'Orégano', 'Pimenta-do-reino', 'Colorau', 'Canela']],
  ['Congelados', ['Pizza congelada', 'Lasanha congelada', 'Batata frita congelada', 'Pão de queijo congelado', 'Nuggets', 'Empanado', 'Polpa de fruta', 'Sorvete']],
  ['Bebidas', ['Água', 'Água com gás', 'Suco', 'Suco em pó', 'Refrigerante', 'Cerveja', 'Vinho', 'Energético', 'Chá gelado', 'Água de coco']],
  ['Doces e petiscos', ['Chocolate', 'Bala', 'Salgadinho', 'Pipoca', 'Gelatina']],
  ['Limpeza', ['Detergente', 'Sabão em pó', 'Sabão líquido', 'Sabão em barra', 'Amaciante', 'Água sanitária', 'Desinfetante', 'Limpador multiuso',
    'Álcool', 'Lustra-móveis', 'Limpa-vidros', 'Tira-manchas', 'Esponja', 'Palha de aço', 'Pano de chão', 'Pano de prato', 'Flanela', 'Vassoura',
    'Rodo', 'Saco de lixo', 'Luva de limpeza', 'Inseticida', 'Pastilha sanitária']],
  ['Higiene e beleza', ['Papel higiênico', 'Sabonete', 'Sabonete líquido', 'Shampoo', 'Condicionador', 'Creme de cabelo', 'Pasta de dente',
    'Escova de dente', 'Fio dental', 'Enxaguante bucal', 'Desodorante', 'Absorvente', 'Aparelho de barbear', 'Espuma de barbear', 'Algodão',
    'Cotonete', 'Hidratante', 'Protetor solar']],
  ['Bebê', ['Fralda', 'Lenço umedecido', 'Pomada para assadura']],
  ['Pet', ['Ração de cachorro', 'Ração de gato', 'Areia de gato', 'Petisco para pet']],
  ['Utilidades', ['Papel toalha', 'Guardanapo', 'Papel alumínio', 'Filme plástico', 'Saco para freezer', 'Fósforo', 'Vela', 'Pilha', 'Lâmpada']],
];
const CATALOGO = CATEGORIAS.flatMap(([, itens]) => itens);
const CATEGORIA_DE = new Map(CATEGORIAS.flatMap(([c, itens]) => itens.map((n) => [n.toLowerCase(), c])));

// ---------- estado ----------
const S = { user: null, profile: null, casa: null, itens: [], tab: 'lista', unsubs: [], mostrarCasa: false, pickerAberto: false, pickCriados: new Set(), busca: '', pkModo: (() => { try { return localStorage.getItem('pkModo') || 'az'; } catch { return 'az'; } })() };
const app = $('#app');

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
const MSG_LOGIN = {
  'auth/invalid-credential': 'E-mail ou senha não conferem. Confira, ou crie uma conta se ainda não tiver.',
  'auth/wrong-password': 'Senha errada. Tente de novo ou toque em "Esqueci minha senha".',
  'auth/user-not-found': 'Não achamos conta com esse e-mail. Toque em "Criar conta".',
  'auth/invalid-email': 'Esse e-mail não parece certo. Confira se digitou tudo.',
  'auth/email-already-in-use': 'Já existe uma conta com esse e-mail. Toque em "Entrar".',
  'auth/weak-password': 'A senha precisa ter pelo menos 6 caracteres.',
  'auth/too-many-requests': 'Muitas tentativas. Espere alguns minutos e tente de novo.',
  'auth/network-request-failed': 'Sem internet. Confira a conexão e tente de novo.',
  'auth/operation-not-allowed': 'Login por e-mail ainda não está ligado no app.',
};

function telaLogin() {
  let criar = false;
  app.innerHTML = `
    <main class="center login">
      <img class="logo-img big" src="icons/icon.svg" alt="">
      <h1 class="brand">Compras da casa</h1>
      <p class="tagline">COMPRAS EM FAMÍLIA</p>
      <form id="fLogin" class="login-box" novalidate>
        <div class="seg seg-dark" role="tablist">
          <button type="button" data-m="entrar" class="on">Entrar</button>
          <button type="button" data-m="criar">Criar conta</button>
        </div>
        <label>Seu e-mail<input name="email" type="email" inputmode="email" autocomplete="email" autocapitalize="none" spellcheck="false" placeholder="voce@hotmail.com" required></label>
        <label>Senha
          <span class="senha">
            <input name="senha" type="password" autocomplete="current-password" minlength="6" required>
            <button type="button" class="ver" id="verSenha">Mostrar</button>
          </span>
        </label>
        <p class="dica" id="dicaSenha" hidden>Use pelo menos 6 caracteres.</p>
        <p class="err" id="errLogin" role="alert" hidden></p>
        <button class="btn btn-light" type="submit" id="btnEmail">Entrar</button>
        <button type="button" class="link-light" id="esqueci">Esqueci minha senha</button>
      </form>
      <div class="ou"><span>ou</span></div>
      <button class="btn btn-outline-light" id="entrarGoogle">${B.mode === 'demo' ? 'Entrar no modo teste (sem senha)' : `${ic('google')} Entrar com Google`}</button>
      ${B.mode === 'demo' ? '<p class="note">Modo teste: os dados ficam só neste aparelho.</p>' : ''}
    </main>`;
  const f = $('#fLogin');
  const errEl = $('#errLogin');
  const mostrarErro = (m) => { errEl.textContent = m; errEl.hidden = !m; errEl.classList.toggle('ok', false); };
  const modo = (c) => {
    criar = c;
    f.querySelectorAll('[data-m]').forEach((b) => b.classList.toggle('on', (b.dataset.m === 'criar') === c));
    $('#btnEmail').textContent = c ? 'Criar conta' : 'Entrar';
    f.senha.autocomplete = c ? 'new-password' : 'current-password';
    $('#dicaSenha').hidden = !c;
    $('#esqueci').hidden = c;
    mostrarErro('');
  };
  f.querySelectorAll('[data-m]').forEach((b) => b.onclick = () => modo(b.dataset.m === 'criar'));
  $('#verSenha').onclick = () => {
    const ver = f.senha.type === 'password';
    f.senha.type = ver ? 'text' : 'password';
    $('#verSenha').textContent = ver ? 'Esconder' : 'Mostrar';
  };
  f.onsubmit = async (e) => {
    e.preventDefault();
    const email = f.email.value.trim();
    const senha = f.senha.value;
    if (!/^\S+@\S+\.\S+$/.test(email)) return mostrarErro(MSG_LOGIN['auth/invalid-email']);
    if (criar && senha.length < 6) return mostrarErro(MSG_LOGIN['auth/weak-password']);
    if (!senha) return mostrarErro('Digite sua senha.');
    const btn = $('#btnEmail');
    btn.disabled = true; btn.textContent = 'Aguarde…';
    try {
      await (criar ? B.emailCriar(email, senha) : B.emailEntrar(email, senha));
    } catch (er) {
      mostrarErro(MSG_LOGIN[er.code] || 'Não deu certo. Tente de novo.');
      btn.disabled = false; btn.textContent = criar ? 'Criar conta' : 'Entrar';
    }
  };
  $('#esqueci').onclick = async () => {
    const email = f.email.value.trim();
    if (!/^\S+@\S+\.\S+$/.test(email)) { mostrarErro('Escreva seu e-mail acima e toque de novo em "Esqueci minha senha".'); f.email.focus(); return; }
    try {
      await B.emailEsqueci(email);
      mostrarErro(`Se existir conta com ${email}, mandamos um link para criar uma senha nova. Olhe também o lixo eletrônico (spam).`);
      errEl.classList.add('ok');
    } catch (er) { mostrarErro(MSG_LOGIN[er.code] || 'Não deu para mandar o e-mail agora.'); }
  };
  $('#entrarGoogle').onclick = () => B.signIn().catch(falhou);
}

function telaBoasVindas() {
  const primeiroNome = (S.user.name || (S.user.email || '').split('@')[0].replace(/[._\d]+/g, ' ').trim() || '').split(' ')[0].toLowerCase();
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
      guardarPerfil();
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
  S.tab = 'lista';
  shell();
  S.unsubs.push(B.watchCasa(casaId, (casa) => {
    if (!casa || !casa.memberIds?.includes(S.user.uid)) {
      desconectar();
      S.profile = { ...S.profile, casaId: null };
      guardarPerfil();
      return telaBoasVindas();
    }
    S.casa = casa;
    atualizar();
  }));
  S.unsubs.push(B.watchItens(casaId, (itens) => { S.itens = itens; atualizar(); }));
}

// ---------- casca principal (cabeçalho, botão de adicionar, abas) ----------
function shell() {
  const t = S.tab;
  const add = t === 'familia' ? '' : `
    <div class="addbar">
      <button type="button" class="addbtn" id="abrirCatalogo">${ic('search')}<span>Adicionar produto</span>${ic('plus', 'plus-end')}</button>
    </div>`;
  app.innerHTML = `
    <header class="top">
      <img class="logo-img tiny" src="icons/icon.svg" alt="">
      <div><h1 id="casaNome">${esc(S.casa?.nome || 'Compras da casa')}</h1><p id="casaSub" class="sub"></p></div>
    </header>
    ${add}
    <main id="content" class="content"></main>
    <nav class="tabs two">
      ${[['lista', 'cart', 'Lista'], ['familia', 'users', 'Família']].map(([k, i, l]) =>
        `<button data-tab="${k}" class="${t === k ? 'on' : ''}">${ic(i)}<span>${l}</span>${k === 'lista' ? '<b id="badge" hidden></b>' : ''}</button>`).join('')}
    </nav>`;
  app.querySelectorAll('[data-tab]').forEach((b) => b.onclick = () => { S.tab = b.dataset.tab; shell(); });
  const ab = $('#abrirCatalogo');
  if (ab) ab.onclick = abrirCatalogo;
  const c = $('#content');
  c.onclick = acao;
  ligarArrastar(c);
  atualizar();
}

function atualizar() {
  if (S.arrastando) { S.renderPendente = true; return; }
  if (S.pickerAberto) desenharCatalogo();
  if (!$('#content')) return;
  const nome = $('#casaNome'); if (nome && S.casa) nome.textContent = S.casa.nome;
  const n = S.casa ? Object.keys(S.casa.membros || {}).length : 0;
  $('#casaSub').textContent = n ? `${n} ${n === 1 ? 'pessoa' : 'pessoas'}` : '';
  const falta = S.itens.filter(precisaComprar).length;
  const badge = $('#badge'); badge.textContent = falta; badge.hidden = !falta;
  badge.classList.toggle('red', S.itens.some((i) => precisaComprar(i) && i.urgente));
  $('#content').innerHTML = S.tab === 'lista' ? vLista() : vFamilia();
  if (S.tab === 'familia') ligarFamilia();
}

// ---------- regras dos níveis ----------
// O nível decide tudo: "Acabou" e "Pouco" ficam na lista de compras; "Metade" e "Cheio", não.
const nivelDe = (i) => i.nivel || 'acabou';
const precisaComprar = (i) => nivelDe(i) === 'acabou' || nivelDe(i) === 'acabando';
function patchNivel(n) {
  const p = { nivel: n, naLista: n === 'acabou' || n === 'acabando' };
  if (!p.naLista) p.urgente = false;
  return p;
}
const acharItem = (nome) => S.itens.find((i) => i.nome.toLowerCase() === nome.toLowerCase());

async function colocarNaLista(nomeBruto) {
  const nome = nomeBruto.trim().replace(/\s+/g, ' ');
  if (!nome || !S.casa) return null;
  const existente = acharItem(nome);
  if (existente) {
    if (!precisaComprar(existente)) await B.updateItem(S.casa.id, existente.id, patchNivel('acabou'));
    return existente.id;
  }
  return B.addItem(S.casa.id, {
    nome: nome[0].toUpperCase() + nome.slice(1), categoria: categoriaDe(nome), qtd: '', ...patchNivel('acabou'), urgente: false,
    por: meuNick(), porUid: S.user.uid, compradoEm: null,
  });
}

// ---------- tela principal: uma lista só ----------
function niveisHtml(i) {
  const atual = nivelDe(i);
  return `<div class="levels" role="group" aria-label="Quanto tem de ${esc(i.nome)} em casa">
    ${NIVEIS.map((n) => `<button data-act="nivel" data-n="${n.k}" data-id="${i.id}" class="lv ${n.k} ${atual === n.k ? 'on' : ''}" aria-pressed="${atual === n.k}">
      <span class="gauge" aria-hidden="true"><span style="width:${n.p}%"></span></span>${n.t}</button>`).join('')}
  </div>`;
}

function itemHtml(i) {
  const comprar = precisaComprar(i);
  const urg = comprar && i.urgente;
  const meta = urg ? `pedido por ${esc(i.por || 'alguém')}`
    : comprar ? esc(i.por || '')
    : i.compradoEm ? `comprado ${diasDesde(i.compradoEm)}` : '';
  return `
    <li class="item ${urg ? 'urg' : ''}" data-swipe="${i.id}">
      <div class="swipe-bg" aria-hidden="true">${ic('trash')} Apagar</div>
      <div class="item-fg">
        <div class="item-top">
          ${comprar ? `<button class="check" data-act="comprei" data-id="${i.id}" aria-label="Comprei ${esc(i.nome)}">${ic('check')}</button>` : ''}
          <div class="grow" data-act="editar" data-id="${i.id}">
            <p class="nome">${esc(i.nome)}${i.qtd ? ` <span class="qtd">${esc(i.qtd)}</span>` : ''}</p>
            ${meta ? `<p class="meta">${meta}</p>` : ''}
          </div>
          <button class="icon-btn ${urg ? 'urg-on' : 'ghost'}" data-act="urgente" data-id="${i.id}" aria-pressed="${urg}"
            aria-label="${urg ? 'Tirar urgência de' : 'Marcar como urgente:'} ${esc(i.nome)}">${ic('alert')}</button>
        </div>
        ${niveisHtml(i)}
      </div>
    </li>`;
}

function vLista() {
  const itens = S.itens;
  if (!itens.length) {
    return `<div class="empty">${ic('cart', 'big')}<h2>Sua lista está vazia</h2>
      <p>Toque em "Adicionar produto" e escolha na lista, ou escreva o que quiser. Todo mundo da casa vê na hora.</p>
      <button class="btn btn-primary" data-act="catalogo" style="max-width:260px">${ic('plus')} Adicionar produto</button></div>`;
  }
  const porNome = (a, b) => a.nome.localeCompare(b.nome, 'pt');
  const urg = itens.filter((i) => precisaComprar(i) && i.urgente).sort((a, b) => b.atualizadoEm - a.atualizadoEm);
  const comprar = itens.filter((i) => precisaComprar(i) && !i.urgente)
    .sort((a, b) => (nivelDe(a) === 'acabou' ? 0 : 1) - (nivelDe(b) === 'acabou' ? 0 : 1) || porNome(a, b));
  const metade = itens.filter((i) => nivelDe(i) === 'metade').sort(porNome);
  const cheio = itens.filter((i) => nivelDe(i) === 'cheio').sort(porNome);
  const bloco = (lista) => `<ul class="items">${lista.map(itemHtml).join('')}</ul>`;
  let h = `<p class="swipe-hint">${ic('arrow')} Arraste um produto para a esquerda para apagar</p>`;
  if (urg.length) h += `<h2 class="sec red">${ic('alert')} Urgente, não pode faltar</h2>${bloco(urg)}`;
  if (comprar.length) h += `<h2 class="sec">Comprar <span class="count">${comprar.length}</span></h2>${bloco(comprar)}`;
  if (!urg.length && !comprar.length) h += `<div class="done-box">${ic('check')} Nada faltando por enquanto</div>`;
  if (metade.length) h += `<h2 class="sec">Na metade, fique de olho <span class="count">${metade.length}</span></h2>${bloco(metade)}`;
  if (cheio.length) {
    h += `<button class="sec sec-btn" data-act="toggleCasa" aria-expanded="${S.mostrarCasa}">
      Tem em casa <span class="count">${cheio.length}</span>${ic('chevron', S.mostrarCasa ? 'rot' : '')}</button>`;
    if (S.mostrarCasa) h += bloco(cheio);
  }
  return h;
}

// ---------- catálogo: busca + índice A–Z ----------
const semAcento = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const letraDe = (s) => { const l = semAcento(s)[0].toUpperCase(); return /[A-Z]/.test(l) ? l : '#'; };
const ALFABETO = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

function abrirCatalogo() {
  S.pickerAberto = true;
  S.pickCriados = new Set();
  S.busca = '';
  const el = document.createElement('div');
  el.id = 'picker';
  el.className = 'picker';
  el.setAttribute('role', 'dialog');
  el.setAttribute('aria-label', 'Adicionar produtos');
  el.innerHTML = `
    <div class="pk-head">
      <h2>Adicionar produtos</h2>
      <button class="icon-btn ghost" id="pkFechar" aria-label="Fechar">${ic('x')}</button>
    </div>
    <div class="pk-search">
      ${ic('search')}
      <input id="pkBusca" type="search" placeholder="Escreva ou procure um produto" autocomplete="off" enterkeyhint="done" aria-label="Escreva ou procure um produto">
    </div>
    <div class="seg pk-modo" role="tablist">
      <button type="button" role="tab" data-modo="az">Lista A–Z</button>
      <button type="button" role="tab" data-modo="cat">Categorias</button>
    </div>
    <div class="pk-chips" id="pkChips"></div>
    <div class="pk-body">
      <div class="pk-list" id="pkList"></div>
      <div class="az" id="az" aria-hidden="true">${ALFABETO.map((l) => `<span data-l="${l}">${l}</span>`).join('')}</div>
      <div class="az-bubble" id="azBubble" hidden></div>
    </div>
    <div class="pk-foot"><span id="pkConta"></span><button class="btn btn-primary" id="pkPronto">Pronto</button></div>`;
  document.body.appendChild(el);
  document.body.classList.add('no-scroll');
  const fechar = () => { S.pickerAberto = false; el.remove(); document.body.classList.remove('no-scroll'); atualizar(); };
  $('#pkFechar').onclick = fechar;
  $('#pkPronto').onclick = fechar;
  const busca = $('#pkBusca');
  busca.oninput = () => { S.busca = busca.value; desenharCatalogo(true); };
  busca.onkeydown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      const q = busca.value.trim();
      if (q) { alternarNoCatalogo(q); busca.value = ''; S.busca = ''; desenharCatalogo(true); }
    }
  };
  $('#pkList').onclick = (e) => {
    const b = e.target.closest('[data-nome]');
    if (!b) return;
    alternarNoCatalogo(b.dataset.nome);
    if (b.classList.contains('pk-novo')) { busca.value = ''; S.busca = ''; desenharCatalogo(true); }
  };
  el.querySelectorAll('[data-modo]').forEach((t) => t.onclick = () => {
    S.pkModo = t.dataset.modo;
    try { localStorage.setItem('pkModo', S.pkModo); } catch {}
    desenharCatalogo(true);
  });
  $('#pkChips').onclick = (e) => {
    const c = e.target.closest('[data-cat]');
    if (!c) return;
    const alvo = document.getElementById(c.dataset.cat);
    if (!alvo) return;
    rolarPara($('#pkList'), alvo.offsetTop);
    $('#pkChips').querySelectorAll('[data-cat]').forEach((x) => x.classList.toggle('on', x === c));
    c.scrollIntoView({ block: 'nearest', inline: 'center' });
  };
  $('#pkList').addEventListener('scroll', marcarCategoriaAtual, { passive: true });
  ligarIndice();
  desenharCatalogo(true);
}

// destaca a categoria que está no topo da lista enquanto rola
function marcarCategoriaAtual() {
  if (S.pkModo !== 'cat' || S.busca.trim()) return;
  const lista = $('#pkList');
  let atual = null;
  lista.querySelectorAll('.pk-grp[data-cat-id]').forEach((h) => { if (h.offsetTop <= lista.scrollTop + 4) atual = h.id; });
  $('#pkChips').querySelectorAll('[data-cat]').forEach((c) => {
    const on = c.dataset.cat === atual;
    if (on && !c.classList.contains('on')) c.scrollIntoView({ block: 'nearest', inline: 'center' });
    c.classList.toggle('on', on);
  });
}

const categoriaDe = (nome) => CATEGORIA_DE.get(nome.toLowerCase()) || 'Outros';

function nomesDoCatalogo() {
  const vistos = new Map();
  for (const n of CATALOGO) vistos.set(n.toLowerCase(), n);
  for (const i of S.itens) if (!vistos.has(i.nome.toLowerCase())) vistos.set(i.nome.toLowerCase(), i.nome);
  return [...vistos.values()].sort((a, b) => semAcento(a).localeCompare(semAcento(b), 'pt'));
}

function desenharCatalogo(irProTopo = false) {
  const lista = $('#pkList');
  if (!lista) return;
  const topo = lista.scrollTop;
  const q = semAcento(S.busca.trim().toLowerCase());
  const nomes = nomesDoCatalogo();
  const linha = (nome) => {
    const it = acharItem(nome);
    const on = it && precisaComprar(it);
    return `<button class="pk-row ${on ? 'on' : ''}" data-nome="${esc(nome)}" aria-pressed="${!!on}">
      <span>${esc(nome)}${S.pkModo !== 'cat' ? `<small>${esc(categoriaDe(nome))}</small>` : ''}</span>${on ? `<span class="pk-state">${ic('check')} Na lista</span>` : `<span class="pk-add">${ic('plus')}</span>`}</button>`;
  };
  let h = '';
  if (q) {
    const achados = nomes.filter((n) => semAcento(n.toLowerCase()).includes(q));
    const exato = achados.some((n) => semAcento(n.toLowerCase()) === q);
    if (!exato) h += `<button class="pk-row pk-novo" data-nome="${esc(S.busca.trim())}">${ic('plus')}<span>Adicionar "<b>${esc(S.busca.trim())}</b>"</span></button>`;
    h += achados.map(linha).join('');
    if (!achados.length) h += '<p class="pk-vazio">Nenhum produto com esse nome na lista padrão. Toque acima para adicionar mesmo assim.</p>';
  } else if (S.pkModo === 'cat') {
    const grupos = [...CATEGORIAS.map(([c]) => c), 'Outros'];
    grupos.forEach((c, k) => {
      const doGrupo = nomes.filter((n) => categoriaDe(n) === c).sort((x, y) => x.localeCompare(y, 'pt'));
      if (!doGrupo.length) return;
      const naLista = doGrupo.filter((n) => { const it = acharItem(n); return it && precisaComprar(it); }).length;
      h += `<section class="pk-grp" id="cat-${k}" data-cat-id="1"><h3 class="pk-letter pk-cat">${esc(c)}<span>${naLista ? `${naLista} na lista` : ''}</span></h3>`;
      h += doGrupo.map(linha).join('') + '</section>';
    });
  } else {
    let atual = '';
    for (const n of nomes) {
      const l = letraDe(n);
      if (l !== atual) { h += `${atual ? '</section>' : ''}<section class="pk-grp" id="pk-${l}"><h3 class="pk-letter">${l}</h3>`; atual = l; }
      h += linha(n);
    }
    if (atual) h += '</section>';
  }
  lista.innerHTML = h;
  lista.scrollTop = irProTopo ? 0 : topo;
  const modoCat = S.pkModo === 'cat';
  document.querySelectorAll('[data-modo]').forEach((t) => {
    const on = t.dataset.modo === (modoCat ? 'cat' : 'az');
    t.classList.toggle('on', on);
    t.setAttribute('aria-selected', on);
  });
  const chips = $('#pkChips');
  chips.hidden = !modoCat || !!q;
  if (modoCat && !q) {
    chips.innerHTML = [...CATEGORIAS.map(([c]) => c), 'Outros']
      .map((c, k) => (lista.querySelector(`#cat-${k}`) ? `<button type="button" data-cat="cat-${k}">${esc(c)}</button>` : ''))
      .join('');
    marcarCategoriaAtual();
  }
  const presentes = new Set(q ? [] : nomes.map(letraDe));
  $('#az').classList.toggle('off', !!q || modoCat);
  lista.classList.toggle('sem-az', !!q || modoCat);
  $('#az').querySelectorAll('span').forEach((s) => s.classList.toggle('dim', !presentes.has(s.dataset.l)));
  const naLista = S.itens.filter(precisaComprar).length;
  $('#pkConta').textContent = naLista ? `${naLista} ${naLista === 1 ? 'produto' : 'produtos'} na lista` : 'Toque nos produtos para pôr na lista';
}

async function alternarNoCatalogo(nome) {
  const it = acharItem(nome);
  try {
    if (it && precisaComprar(it)) {
      // tocou de novo: tira da lista (se foi criado agora, apaga de vez)
      if (S.pickCriados.has(it.id)) { S.pickCriados.delete(it.id); await B.deleteItem(S.casa.id, it.id); }
      else await B.updateItem(S.casa.id, it.id, patchNivel('cheio'));
    } else {
      const id = await colocarNaLista(nome);
      if (!it && id) S.pickCriados.add(id);
    }
  } catch (e) { falhou(e); }
}

// Rola a lista na hora, mesmo se ela ainda estiver deslizando de um "peteleco" no iPhone
// (senão o celular ignora o pulo e parece que travou).
function rolarPara(lista, y) {
  lista.style.overflowY = 'hidden';
  lista.scrollTop = y;
  requestAnimationFrame(() => { lista.style.overflowY = ''; lista.scrollTop = y; });
}

function ligarIndice() {
  const az = $('#az');
  const bolha = $('#azBubble');
  const lista = $('#pkList');
  let ativo = false;
  let ultima = -1;
  let esconder = 0;
  const irPara = (y) => {
    const r = az.getBoundingClientRect();
    const k = Math.max(0, Math.min(ALFABETO.length - 1, Math.floor(((y - r.top) / r.height) * ALFABETO.length)));
    if (k === ultima) return;
    ultima = k;
    // se a letra não tem produto, vai para a próxima que tiver
    let alvo = null;
    for (let j = k; j < ALFABETO.length && !alvo; j++) alvo = document.getElementById(`pk-${ALFABETO[j]}`);
    for (let j = k - 1; j >= 0 && !alvo; j--) alvo = document.getElementById(`pk-${ALFABETO[j]}`);
    bolha.textContent = ALFABETO[k];
    bolha.hidden = false;
    if (alvo) rolarPara(lista, alvo.offsetTop);
  };
  const comecar = (y) => {
    if (az.classList.contains('off')) return false;
    ativo = true; ultima = -1; clearTimeout(esconder);
    az.classList.add('ativo');
    irPara(y);
    return true;
  };
  const soltar = () => {
    if (!ativo) return;
    ativo = false;
    az.classList.remove('ativo');
    esconder = setTimeout(() => { bolha.hidden = true; }, 400);
  };
  // Toque (iPhone e Android): eventos de toque seguem o dedo mesmo se ele sair da barrinha.
  az.addEventListener('touchstart', (e) => { if (comecar(e.touches[0].clientY)) e.preventDefault(); }, { passive: false });
  az.addEventListener('touchmove', (e) => { if (ativo) { e.preventDefault(); irPara(e.touches[0].clientY); } }, { passive: false });
  az.addEventListener('touchend', soltar);
  az.addEventListener('touchcancel', soltar);
  // Mouse (computador)
  az.addEventListener('mousedown', (e) => {
    if (!comecar(e.clientY)) return;
    e.preventDefault();
    const mover = (ev) => irPara(ev.clientY);
    const fim = () => { soltar(); removeEventListener('mousemove', mover); removeEventListener('mouseup', fim); };
    addEventListener('mousemove', mover);
    addEventListener('mouseup', fim);
  });
}

// ---------- arrastar para a esquerda para apagar ----------
function ligarArrastar(root) {
  let a = null;
  root.addEventListener('pointerdown', (e) => {
    const li = e.target.closest('[data-swipe]');
    if (!li || e.button > 0) return;
    a = { li, fg: li.querySelector('.item-fg'), x0: e.clientX, y0: e.clientY, dx: 0, ativo: false, id: e.pointerId };
  });
  root.addEventListener('pointermove', (e) => {
    if (!a || e.pointerId !== a.id) return;
    const dx = e.clientX - a.x0;
    const dy = e.clientY - a.y0;
    if (!a.ativo) {
      if (Math.abs(dx) > 12 && Math.abs(dx) > Math.abs(dy) * 1.3 && dx < 0) {
        a.ativo = true;
        S.arrastando = true;
        a.li.classList.add('arrastando');
        try { a.li.setPointerCapture(a.id); } catch {}
      } else if (Math.abs(dy) > 12) { a = null; return; } else return;
    }
    a.dx = Math.min(0, dx);
    a.fg.style.transform = `translateX(${a.dx}px)`;
    a.li.classList.toggle('pronto', a.dx < -a.li.offsetWidth * 0.35);
  });
  const fim = async () => {
    if (!a) return;
    const { li, fg, dx, ativo } = a;
    a = null;
    if (!ativo) return;
    S.suprimirClique = true;
    setTimeout(() => { S.suprimirClique = false; }, 50);
    li.classList.remove('arrastando');
    const apagar = dx < -li.offsetWidth * 0.35;
    if (apagar) {
      fg.style.transform = `translateX(-${li.offsetWidth}px)`;
      li.classList.add('sumindo');
      await new Promise((r) => setTimeout(r, 180));
    } else fg.style.transform = '';
    S.arrastando = false;
    if (apagar) await apagarItem(li.dataset.swipe);
    if (S.renderPendente || apagar) { S.renderPendente = false; atualizar(); }
  };
  root.addEventListener('pointerup', fim);
  root.addEventListener('pointercancel', fim);
}

async function apagarItem(id) {
  const it = S.itens.find((i) => i.id === id);
  if (!it) return;
  const copia = { ...it }; delete copia.id;
  try {
    await B.deleteItem(S.casa.id, id);
    toast(`${it.nome} apagado`, () => B.addItem(S.casa.id, copia).catch(falhou));
  } catch (e) { falhou(e); }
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
    const id = c.id; desconectar(); await B.leaveCasa(id, S.user.uid); S.profile = { ...S.profile, casaId: null }; guardarPerfil(); telaBoasVindas();
  });
  $('#editMe').onclick = () => editarEu();
}

// ---------- ações na lista ----------
async function acao(ev) {
  if (S.suprimirClique) return;
  const el = ev.target.closest('[data-act]');
  if (!el) return;
  const act = el.dataset.act;
  if (act === 'catalogo') return abrirCatalogo();
  if (act === 'toggleCasa') { S.mostrarCasa = !S.mostrarCasa; return atualizar(); }
  const it = S.itens.find((i) => i.id === el.dataset.id);
  if (!it) return;
  const cid = S.casa.id;
  try {
    switch (act) {
      case 'comprei': {
        const antes = { nivel: it.nivel ?? null, naLista: !!it.naLista, urgente: !!it.urgente, compradoEm: it.compradoEm ?? null };
        el.closest('.item')?.classList.add('saindo');
        await B.updateItem(cid, it.id, { ...patchNivel('cheio'), compradoEm: Date.now(), compradoPor: meuNick() });
        toast(`${it.nome} comprado`, () => B.updateItem(cid, it.id, antes).catch(falhou));
        break;
      }
      case 'urgente':
        if (it.urgente) await B.updateItem(cid, it.id, { urgente: false });
        else await B.updateItem(cid, it.id, { urgente: true, ...(precisaComprar(it) ? {} : patchNivel('acabou')) });
        break;
      case 'nivel': {
        const n = el.dataset.n;
        if (n === nivelDe(it)) break;
        await B.updateItem(cid, it.id, patchNivel(n));
        if ((n === 'acabou' || n === 'acabando') && !precisaComprar(it)) toast(`${it.nome} foi para "Comprar"`);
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
    try { await B.updateItem(S.casa.id, it.id, { nome, qtd: f.qtd.value.trim(), urgente: urg, ...(urg && !precisaComprar(it) ? patchNivel('acabou') : {}), ...(urg ? { urgente: true } : {}) }); } catch (e) { falhou(e); }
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
      S.profile = { ...S.profile, nickname: nick }; guardarPerfil();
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
// O perfil (apelido e casa) fica guardado no aparelho: o app abre na hora, até sem internet,
// e confere com o servidor em segundo plano.
const PERFIL_KEY = 'perfil-v1';
function perfilGuardado(uid) {
  try { const p = JSON.parse(localStorage.getItem(PERFIL_KEY)); return p?.uid === uid ? p.dados : null; } catch { return null; }
}
function guardarPerfil() {
  try { localStorage.setItem(PERFIL_KEY, JSON.stringify({ uid: S.user?.uid, dados: S.profile })); } catch {}
}
const pronto = (p) => !!(p?.casaId && p?.nickname);

B.onAuth(async (user) => {
  desconectar();
  S.user = user;
  if (!user) { try { localStorage.removeItem(PERFIL_KEY); } catch {} telaLogin(); return window.fecharAbertura?.(); }
  const local = perfilGuardado(user.uid);
  if (pronto(local)) {
    S.profile = local;
    conectar(local.casaId);
    window.fecharAbertura?.();
    B.getProfile(user.uid).then((p) => {
      if (!p || S.user?.uid !== user.uid) return;
      const mudouCasa = p.casaId !== S.profile?.casaId;
      S.profile = p; guardarPerfil();
      if (mudouCasa) { if (pronto(p)) conectar(p.casaId); else telaBoasVindas(); }
    }).catch(() => {});
    return;
  }
  try { S.profile = await B.getProfile(user.uid); } catch (e) { S.profile = null; console.error(e); }
  guardarPerfil();
  if (pronto(S.profile)) conectar(S.profile.casaId);
  else telaBoasVindas();
  window.fecharAbertura?.();
});

// Guarda o app no aparelho (abre rápido e funciona sem internet).
// Quando sai versão nova, ela é baixada em segundo plano e o app recarrega sozinho uma vez.
if ('serviceWorker' in navigator && location.protocol === 'https:') {
  const tinha = !!navigator.serviceWorker.controller;
  let recarregou = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!tinha || recarregou) return;
    recarregou = true;
    location.reload();
  });
  navigator.serviceWorker.register('sw.js').then((reg) => {
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') reg.update().catch(() => {}); });
  }).catch(() => {});
}
