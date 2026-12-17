export const API = import.meta.env.VITE_API_URL || (import.meta.env.DEV ? 'http://localhost:4000' : 'https://turbodevsback.onrender.com');
export const auth = {
  get token() { return localStorage.getItem('tk') || ''; },
  set(t) { localStorage.setItem('tk', t); },
  clear() { localStorage.removeItem('tk'); }
};
let onUnauthorized = () => {};
export const setUnauthorizedHandler = fn => { onUnauthorized = fn; };

export async function api(path, method = 'GET', body) {
  let r;
  try {
    r = await fetch(`${API}/api/admin/${path}`, {
      method, headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + auth.token }, body: body && JSON.stringify(body)
    });
  } catch (e) {
    if (e instanceof TypeError) throw new Error(`Не удалось подключиться к серверу API (${API}). Проверьте адрес, доступность backend и настройки CORS.`);
    throw e;
  }
  if (r.status === 401 && path !== 'login') { onUnauthorized(); throw new Error('auth'); }
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(j.error || 'Ошибка');
  return j;
}

// shrink to max 1600px and convert to WebP before upload (image optimisation)
async function shrink(file) {
  if (file.type === 'image/gif') return file;
  const b = await createImageBitmap(file), k = Math.min(1, 1600 / Math.max(b.width, b.height)), c = document.createElement('canvas');
  c.width = Math.round(b.width * k); c.height = Math.round(b.height * k);
  c.getContext('2d').drawImage(b, 0, 0, c.width, c.height);
  return new Promise(res => c.toBlob(res, 'image/webp', 0.85));
}
export async function uploadImage(file) {
  const blob = await shrink(file);
  const r = await fetch(`${API}/api/admin/upload`, { method: 'POST', headers: { 'Content-Type': blob.type, Authorization: 'Bearer ' + auth.token }, body: blob });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(j.error || 'Не удалось загрузить');
  return j.url;
}
