import { useEffect, useState } from 'react';
import { api } from './api.js';
import { TABS } from './schema.js';
import Login from './pages/Login.jsx';
import Items from './pages/Items.jsx';
import Leads from './pages/Leads.jsx';
import Settings from './pages/Settings.jsx';
import './styles.css';

export default function App() {
  const [ok, setOk] = useState(null), [tab, setTab] = useState('leads'), [cnt, setCnt] = useState(0), [toast, setToast] = useState(null), [open, setOpen] = useState(false);
  const notify = (text, bad) => { setToast({ text, bad }); clearTimeout(notify.t); notify.t = setTimeout(() => setToast(null), 3500); };
  // already logged in? any protected request answers that
  useEffect(() => { api('leads').then(l => { setCnt(l.filter(x => x.status === 'new').length); setOk(true); }).catch(() => setOk(false)); }, []);
  // menu: lock page scroll while open, close on Esc
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const esc = e => e.key === 'Escape' && setOpen(false);
    addEventListener('keydown', esc);
    return () => { removeEventListener('keydown', esc); document.body.style.overflow = ''; };
  }, [open]);
  if (ok === null) return <p className="mut" style={{ padding: 16 }}>Загрузка…</p>;
  if (!ok) return <Login onDone={() => setOk(true)} />;
  const go = k => { setTab(k); setOpen(false); scrollTo(0, 0); };
  return <div className="app">
    <header className="top">
      <b>{TABS[tab]}</b>
      <button className="burger" aria-label="Открыть меню" aria-expanded={open} onClick={() => setOpen(true)}>☰{cnt > 0 && <span className="badge">{cnt}</span>}</button>
    </header>
    <div className={'scrim' + (open ? ' on' : '')} onClick={() => setOpen(false)} />
    <nav className={'nav' + (open ? ' open' : '')} aria-label="Разделы">
      <button className="x" aria-label="Закрыть меню" onClick={() => setOpen(false)}>✕</button>
      {Object.entries(TABS).map(([k, t]) => <button key={k} className={'tab' + (k === tab ? ' on' : '')} onClick={() => go(k)}>{t}{k === 'leads' && cnt > 0 && <span className="badge">{cnt}</span>}</button>)}
    </nav>
    <main>
      {tab === 'leads' ? <Leads notify={notify} onCount={setCnt} /> : tab === 'settings' ? <Settings notify={notify} /> : <Items kind={tab} notify={notify} />}
    </main>
    {toast && <div className={'toast' + (toast.bad ? ' bad' : '')} role="status">{toast.text}</div>}
  </div>;
}