import { useEffect, useState } from 'react';
import { api } from '../api.js';
import { SETTINGS_GROUPS } from '../extraSchema.js';
import { Field, LangTabs } from '../components/Field.jsx';
export default function Settings({ notify }) {
  const [data, setData] = useState(null), [lang, setLang] = useState('ru'), [busy, setBusy] = useState(false);
  useEffect(() => { api('settings').then(setData).catch(e => notify(e.message, true)); }, []);   // eslint-disable-line
  if (!data) return <p className="mut">Загрузка…</p>;
  const save = async e => { e.preventDefault(); setBusy(true); try { await api('settings', 'PUT', data); notify('Сохранено'); } catch (x) { notify(x.message, true); } setBusy(false); };
  return <form className="stack" onSubmit={save}>
    <div className="card stack"><b>Тексты и контакты сайта</b><LangTabs lang={lang} setLang={setLang} /></div>
    {SETTINGS_GROUPS.map((g, n) => <details className="card" key={g.t} open={n === 0}><summary>{g.t}</summary>
      <div className="fields">{g.f.map(d => <Field key={d.k} def={d} lang={lang} value={data[d.k]} notify={notify} onChange={v => setData(s => ({ ...s, [d.k]: v }))} />)}</div></details>)}
    <div className="sticky card"><button className="pri" disabled={busy}>{busy ? 'Сохраняю…' : 'Сохранить'}</button></div>
  </form>;
}