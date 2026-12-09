import { useState } from 'react';
import { api, auth } from '../api.js';
export default function Login({ onDone }) {
  const [pw, setPw] = useState(''), [err, setErr] = useState(''), [busy, setBusy] = useState(false);
  const go = async e => {
    e.preventDefault(); setBusy(true); setErr('');
    try { const j = await api('login', 'POST', { password: pw }); auth.set(j.token); onDone(); } catch (x) { setErr(x.message); }
    setBusy(false);
  };
  return <form className="card login" onSubmit={go}><b>Вход в админ-панель</b>
    <input type="password" placeholder="Пароль" autoComplete="current-password" value={pw} onChange={e => setPw(e.target.value)} />
    <button className="pri" disabled={busy}>{busy ? 'Вход…' : 'Войти'}</button><small className="err">{err}</small></form>;
}
