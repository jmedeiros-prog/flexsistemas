// Cole aqui o link do App da Web do Apps Script (termina em /exec)
const API_URL = 'https://script.google.com/macros/s/AKfycbyTtdGuGCjRnwdWa67J7ytrHWBCXoHRDRoeqxE5PL3np8q4Bcena_7Wj4CKFzU_zzFS-A/exec';

/* ⚡ barra fina no topo enquanto o sistema responde: o clique dá retorno na hora */
let _pend = 0, _barT = null;
function _barra(on) {
  let b = document.getElementById('carregaBar');
  if (!b) { b = document.createElement('div'); b.id = 'carregaBar'; b.setAttribute('role', 'progressbar'); b.setAttribute('aria-label', 'Carregando'); document.body.appendChild(b); }
  if (on) { clearTimeout(_barT); _barT = setTimeout(() => b.classList.add('on'), 120); } else { clearTimeout(_barT); b.classList.remove('on'); }
}
async function api(dados) {
  _pend++; _barra(true);
  try {
    const r = await fetch(API_URL, { method: 'POST', body: JSON.stringify(dados) });
    if (!r.ok) throw new Error('Falha de conexão (' + r.status + ')');
    return await r.json();
  } finally { if (--_pend <= 0) { _pend = 0; _barra(false); } }
}
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const negrito = s => esc(s).replace(/\*(.+?)\*/g, '<b>$1</b>');
function guarda(k, v) { try { v === undefined ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch (e) { } }
function pega(k) { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } }
function reduzImagem(file, max = 1280, q = 0.72) {
  return new Promise(ok => {
    const fr = new FileReader();
    fr.onload = () => { const im = new Image(); im.onload = () => { const k = Math.min(1, max / Math.max(im.width, im.height)), cv = document.createElement('canvas'); cv.width = Math.round(im.width * k); cv.height = Math.round(im.height * k); cv.getContext('2d').drawImage(im, 0, 0, cv.width, cv.height); ok(cv.toDataURL('image/jpeg', q)); }; im.onerror = () => ok(null); im.src = fr.result; };
    fr.readAsDataURL(file);
  });
}
