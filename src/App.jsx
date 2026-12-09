import { useEffect, useState } from 'react';
import { auth, setUnauthorizedHandler } from './api.js';
import { TABS } from './schema.js';
import Login from './pages/Login.jsx';
import Leads from './pages/Leads.jsx';
import Settings from './pages/Settings.jsx';
import Items from './pages/Items.jsx';
export default function App() {
  const [authed, setAuthed] = useState(!!auth.token), [tab, setTab] = useState('leads'), [msg, setMsg] = useState(null), [newCount, setNew] = useState(0);
  const notify = (text, bad) => { setMsg({ text, bad }); setTimeout(() => setMsg(null), 3500); };
  useEffect(() => { setUnauthorizedHandler(() => { auth.clear(); setAuthed(false); }); }, []);
  if (!authed) return <Login onDone={() => setAuthed(true)} />;
  return <>
    <div className="top"><b>TURBO DEVS · админка</b><button className="sm out" onClick={() => { auth.clear(); setAuthed(false); }}>Выйти</button>
      <div className="tabs">{Object.entries(TABS).map(([k, v]) => <button key={k} className={k === tab ? 'on' : ''} onClick={() => setTab(k)}>{v}{k === 'leads' && newCount ? <span className="badge">{newCount}</span> : null}</button>)}</div></div>
    <main>{msg && <div role="status" className={'card ' + (msg.bad ? 'bad' : '')}>{msg.text}</div>}
      {tab === 'leads' ? <Leads notify={notify} onCount={setNew} /> : tab === 'settings' ? <Settings notify={notify} /> : <Items key={tab} kind={tab} notify={notify} />}</main>
  </>;
}
