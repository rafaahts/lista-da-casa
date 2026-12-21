// Modo teste: guarda tudo no próprio aparelho (localStorage).
// Abrir o app em duas abas simula duas pessoas da família vendo a mesma lista.
const KEY = 'lista-da-casa-demo';
const listeners = new Set();

function load() {
  try { return JSON.parse(localStorage.getItem(KEY)) || { users: {}, casas: {}, codigos: {}, session: null }; }
  catch { return { users: {}, casas: {}, codigos: {}, session: null }; }
}
function save(db) {
  localStorage.setItem(KEY, JSON.stringify(db));
  listeners.forEach((fn) => fn());
}
window.addEventListener('storage', (e) => { if (e.key === KEY) listeners.forEach((fn) => fn()); });

const id = () => Math.random().toString(36).slice(2, 12);
const now = () => Date.now();

export const mode = 'demo';

export function onAuth(cb) {
  const fire = () => {
    const s = load().session;
    cb(s ? { uid: s.uid, name: s.name || '', email: s.email || '', photo: null } : null);
  };
  fire();
  let last = JSON.stringify(load().session);
  listeners.add(() => {
    const cur = JSON.stringify(load().session);
    if (cur !== last) { last = cur; fire(); }
  });
}

export async function signIn() {
  const db = load();
  const name = prompt('Modo teste: qual nome usar nesta aba?', 'Rafa') || 'Teste';
  const uid = 'u_' + name.toLowerCase().replace(/\W+/g, '');
  db.session = { uid, name };
  save(db);
}

function erro(code) { const e = new Error(code); e.code = code; return e; }
export async function emailEntrar(email, senha) {
  const db = load();
  const c = (db.contas || {})[email.toLowerCase()];
  if (!c || c.senha !== senha) throw erro('auth/invalid-credential');
  db.session = { uid: c.uid, name: '', email }; save(db);
}
export async function emailCriar(email, senha) {
  const db = load();
  db.contas = db.contas || {};
  const k = email.toLowerCase();
  if (db.contas[k]) throw erro('auth/email-already-in-use');
  if (senha.length < 6) throw erro('auth/weak-password');
  db.contas[k] = { senha, uid: 'u_' + id() };
  db.session = { uid: db.contas[k].uid, name: '', email }; save(db);
}
export async function emailEsqueci() {}

export async function signOut() {
  const db = load();
  db.session = null;
  save(db);
}

export async function getProfile(uid) {
  return load().users[uid] || null;
}

export async function saveProfile(uid, data) {
  const db = load();
  db.users[uid] = { ...(db.users[uid] || {}), ...data };
  save(db);
}

export async function createCasa(user, { nome, nick, parentesco, codigo }) {
  const db = load();
  const casaId = id();
  db.casas[casaId] = {
    nome, codigo, criadoEm: now(),
    memberIds: [user.uid],
    membros: { [user.uid]: { nick, parentesco } },
    itens: {},
  };
  db.codigos[codigo] = casaId;
  save(db);
  return casaId;
}

export async function codigoExiste(codigo) {
  return !!load().codigos[codigo];
}

export async function joinCasa(user, { codigo, nick, parentesco }) {
  const db = load();
  const casaId = db.codigos[codigo];
  if (!casaId) throw new Error('codigo');
  const casa = db.casas[casaId];
  if (!casa.memberIds.includes(user.uid)) casa.memberIds.push(user.uid);
  casa.membros[user.uid] = { nick, parentesco };
  save(db);
  return casaId;
}

export function watchCasa(casaId, cb) {
  const fire = () => {
    const c = load().casas[casaId];
    cb(c ? { id: casaId, nome: c.nome, codigo: c.codigo, memberIds: c.memberIds, membros: c.membros } : null);
  };
  fire();
  listeners.add(fire);
  return () => listeners.delete(fire);
}

export function watchItens(casaId, cb) {
  const fire = () => {
    const c = load().casas[casaId];
    cb(c ? Object.entries(c.itens).map(([k, v]) => ({ id: k, ...v })) : []);
  };
  fire();
  listeners.add(fire);
  return () => listeners.delete(fire);
}

export async function addItem(casaId, data) {
  const db = load();
  const k = id();
  db.casas[casaId].itens[k] = { ...data, criadoEm: now(), atualizadoEm: now() };
  save(db);
  return k;
}

export async function updateItem(casaId, itemId, patch) {
  const db = load();
  const it = db.casas[casaId]?.itens[itemId];
  if (!it) return;
  Object.assign(it, patch, { atualizadoEm: now() });
  save(db);
}

export async function deleteItem(casaId, itemId) {
  const db = load();
  delete db.casas[casaId].itens[itemId];
  save(db);
}

export async function updateMember(casaId, uid, data) {
  const db = load();
  db.casas[casaId].membros[uid] = { ...db.casas[casaId].membros[uid], ...data };
  save(db);
}

export async function leaveCasa(casaId, uid) {
  const db = load();
  const c = db.casas[casaId];
  c.memberIds = c.memberIds.filter((x) => x !== uid);
  delete c.membros[uid];
  db.users[uid] = { ...db.users[uid], casaId: null };
  save(db);
}

export const serverNow = now;
