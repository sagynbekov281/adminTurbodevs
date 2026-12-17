import { useCallback, useEffect, useRef, useState } from 'react';
import { auth, setUnauthorizedHandler } from './api.js';
import { TABS } from './schema.js';
import Login from './pages/Login.jsx';
import Leads from './pages/Leads.jsx';
import Settings from './pages/Settings.jsx';
import Items from './pages/Items.jsx';
import ConfirmDialog from './components/ConfirmDialog.jsx';

export default function App() {
  const [authed, setAuthed] = useState(!!auth.token);
  const [tab, setTab] = useState('leads');
  const [msg, setMsg] = useState(null);
  const [newCount, setNew] = useState(0);
  const [navOpen, setNavOpen] = useState(false);
  const [confirmation, setConfirmation] = useState(null);
  const confirmationResolver = useRef(null);

  const notify = (text, bad) => { setMsg({ text, bad }); setTimeout(() => setMsg(null), 3500); };
  const confirmAction = options => new Promise(resolve => {
    confirmationResolver.current?.(false);
    confirmationResolver.current = resolve;
    setConfirmation(options);
  });
  const resolveConfirmation = useCallback(answer => {
    confirmationResolver.current?.(answer);
    confirmationResolver.current = null;
    setConfirmation(null);
  }, []);

  useEffect(() => { setUnauthorizedHandler(() => { auth.clear(); setAuthed(false); }); }, []);
  useEffect(() => {
    if (!navOpen) return undefined;
    const closeOnEscape = e => { if (e.key === 'Escape') setNavOpen(false); };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [navOpen]);

  if (!authed) return <Login onDone={() => setAuthed(true)} />;

  return <div className="admin-layout">
    <header className="mobile-header">
      <b>ИП Аманбаев · админка</b>
      <button className="nav-toggle" aria-label="Открыть разделы" aria-expanded={navOpen} onClick={() => setNavOpen(open => !open)}>⋮</button>
    </header>
    <div className="admin-body">
      <aside className={'sidebar' + (navOpen ? ' open' : '')} aria-label="Разделы админки">
        <div className="sidebar-brand"><b>ИП Аманбаев</b><small>Панель управления</small></div>
        <nav className="sidebar-nav">
          {Object.entries(TABS).map(([key, title]) => <button
            type="button"
            key={key}
            className={key === tab ? 'active' : ''}
            aria-current={key === tab ? 'page' : undefined}
            onClick={() => { setTab(key); setNavOpen(false); }}
          >
            <span>{title}</span>
            {key === 'leads' && newCount > 0 && <span className="badge">{newCount}</span>}
          </button>)}
        </nav>
      </aside>
      {navOpen && <button className="nav-backdrop" aria-label="Закрыть меню разделов" onClick={() => setNavOpen(false)} />}
      <main className="admin-main">
        {msg && <div role="status" className={'card notice' + (msg.bad ? ' bad' : '')}>{msg.text}</div>}
        {tab === 'leads'
          ? <Leads notify={notify} onCount={setNew} confirmAction={confirmAction} />
          : tab === 'settings'
            ? <Settings notify={notify} />
            : <Items key={tab} kind={tab} notify={notify} confirmAction={confirmAction} />}
      </main>
    </div>
    <ConfirmDialog confirmation={confirmation} onResolve={resolveConfirmation} />
  </div>;
}
