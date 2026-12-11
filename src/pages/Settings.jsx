import { useEffect, useState } from 'react';
import { api } from '../api.js';
import { SETTINGS } from '../extraSchema.js';
import { Field, LangTabs } from '../components/Field.jsx';
export default function Settings({ notify }) {
  const [data, setData] = useState(null), [lang, setLang] = useState('ru'), [busy, setBusy] = useState(false);
  useEffect(() => { api('settings').then(setData).catch(e => notify(e.message, true)); }, []);   // eslint-disable-line
  if (!data) return <p className="mut">Загрузка…</p>;
  const save = async e => { e.preventDefault(); setBusy(true); try { await api('settings', 'PUT', data); notify('Сохранено ✔'); } catch (x) { notify(x.message, true); } setBusy(false); };
  return <form className="card" onSubmit={save}><b>Тексты и контакты сайта</b><LangTabs lang={lang} setLang={setLang} />
    <div className="settings-fields">{SETTINGS.map(d => <Field key={d.k} def={d} lang={lang} value={data[d.k]} notify={notify} onChange={v => setData(s => ({ ...s, [d.k]: v }))} />)}</div>
    <div className="acts sticky-save"><button className="pri" disabled={busy}>Сохранить</button></div></form>;
}
