// Versão real: login com e-mail ou Google e lista sincronizada pelo Firebase.
import { firebaseConfig } from './config.js';
import { initializeApp } from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js';
import {
  getAuth, GoogleAuthProvider, signInWithPopup, signInWithRedirect,
  onAuthStateChanged, signOut as fbSignOut,
  signInWithEmailAndPassword, createUserWithEmailAndPassword, sendPasswordResetEmail,
} from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js';
import {
  initializeFirestore, persistentLocalCache, persistentMultipleTabManager,
  doc, getDoc, setDoc, updateDoc, addDoc, deleteDoc, collection, onSnapshot,
  arrayUnion, arrayRemove, deleteField,
} from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js';

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = initializeFirestore(app, {
  localCache: persistentLocalCache({ tabManager: persistentMultipleTabManager() }),
});

export const mode = 'firebase';
const now = () => Date.now();

export function onAuth(cb) {
  onAuthStateChanged(auth, (u) => cb(u ? { uid: u.uid, name: u.displayName || '', email: u.email || '', photo: u.photoURL } : null));
}

export async function signIn() {
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });
  try {
    await signInWithPopup(auth, provider);
  } catch (e) {
    if (e.code === 'auth/popup-blocked' || e.code === 'auth/operation-not-supported-in-this-environment') {
      await signInWithRedirect(auth, provider);
    } else if (e.code !== 'auth/popup-closed-by-user' && e.code !== 'auth/cancelled-popup-request') {
      throw e;
    }
  }
}

export const signOut = () => fbSignOut(auth);

// Login com qualquer e-mail (Gmail, Hotmail, Outlook, iCloud...) e senha.
auth.languageCode = 'pt-BR';
export const emailEntrar = (email, senha) => signInWithEmailAndPassword(auth, email, senha);
export const emailCriar = (email, senha) => createUserWithEmailAndPassword(auth, email, senha);
export const emailEsqueci = (email) => sendPasswordResetEmail(auth, email);

export async function getProfile(uid) {
  const s = await getDoc(doc(db, 'users', uid));
  return s.exists() ? s.data() : null;
}

export const saveProfile = (uid, data) => setDoc(doc(db, 'users', uid), data, { merge: true });

export async function codigoExiste(codigo) {
  return (await getDoc(doc(db, 'codigos', codigo))).exists();
}

export async function createCasa(user, { nome, nick, parentesco, codigo }) {
  const ref = doc(collection(db, 'casas'));
  await setDoc(ref, {
    nome, codigo, criadoEm: now(),
    memberIds: [user.uid],
    membros: { [user.uid]: { nick, parentesco } },
  });
  await setDoc(doc(db, 'codigos', codigo), { casaId: ref.id });
  return ref.id;
}

export async function joinCasa(user, { codigo, nick, parentesco }) {
  const s = await getDoc(doc(db, 'codigos', codigo));
  if (!s.exists()) throw new Error('codigo');
  const casaId = s.data().casaId;
  await updateDoc(doc(db, 'casas', casaId), {
    memberIds: arrayUnion(user.uid),
    [`membros.${user.uid}`]: { nick, parentesco },
  });
  return casaId;
}

export function watchCasa(casaId, cb) {
  return onSnapshot(doc(db, 'casas', casaId),
    (s) => {
      // sem internet e sem cópia guardada: espera, não expulsa a pessoa da casa
      if (!s.exists() && s.metadata.fromCache) return;
      cb(s.exists() ? { id: s.id, ...s.data() } : null);
    },
    () => cb(null));
}

export function watchItens(casaId, cb) {
  return onSnapshot(collection(db, 'casas', casaId, 'itens'),
    (qs) => cb(qs.docs.map((d) => ({ id: d.id, ...d.data() }))));
}

// Sem internet o Firebase grava na hora no aparelho, mas só "termina" quando chega ao servidor.
// Por isso não esperamos: a tela já atualiza na hora e a sincronização acontece quando a internet voltar.
const semEsperar = (p) => { p.catch((e) => console.error('Falha ao sincronizar', e)); };

export async function addItem(casaId, data) {
  const ref = doc(collection(db, 'casas', casaId, 'itens'));
  semEsperar(setDoc(ref, { ...data, criadoEm: now(), atualizadoEm: now() }));
  return ref.id;
}

export async function updateItem(casaId, itemId, patch) {
  semEsperar(updateDoc(doc(db, 'casas', casaId, 'itens', itemId), { ...patch, atualizadoEm: now() }));
}

export async function deleteItem(casaId, itemId) {
  semEsperar(deleteDoc(doc(db, 'casas', casaId, 'itens', itemId)));
}

export const updateMember = (casaId, uid, data) =>
  updateDoc(doc(db, 'casas', casaId), Object.fromEntries(Object.entries(data).map(([k, v]) => [`membros.${uid}.${k}`, v])));

export async function leaveCasa(casaId, uid) {
  await updateDoc(doc(db, 'casas', casaId), { memberIds: arrayRemove(uid), [`membros.${uid}`]: deleteField() });
  await saveProfile(uid, { casaId: null });
}

export const serverNow = now;
