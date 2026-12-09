import { useEffect, useState } from 'react';
import { api } from '../api.js';
import { FIELDS } from '../schema.js';
import { Field, LangTabs, plainText } from '../components/Field.jsx';
export default function Items({ kind, notify }) {
  const [items, setItems] = useState(null), [edit, setEdit] = useState(null), [lang, setLang] = useState('ru');
  const fields = FIELDS[kind];
  const load = () => api('items/' + kind).then(setItems).catch(e => notify(e.message, true));
  useEffect(() => { setEdit(null); setItems(null); load(); }, [kind]);   // eslint-disable-line
  if (!items) return <p className="mut">Загрузка…</p>;
  const blank = () => ({ data: {}, order: items.length, published: true });
  const cur = edit || blank();
  const upd = (k, v) => setEdit({ ...cur, data: { ...cur.data, [k]: v } });
  const save = async e => {
    e.preventDefault();
    const body = { data: cur.data, order: +cur.order || 0, published: !!cur.published };
    try { cur._id ? await api('items/' + cur._id, 'PUT', body) : await api('items', 'POST', { kind, ...body }); setEdit(null); notify('Сохранено ✔'); load(); } catch (x) { notify(x.message, true); }
  };
  const move = async (n, d) => { const a = [...items];[a[n], a[n + d]] = [a[n + d], a[n]]; await Promise.all(a.map((x, i) => x.order !== i && api('items/' + x._id, 'PUT', { order: i }))); load(); };
  const toggle = async i => { await api('items/' + i._id, 'PUT', { published: !i.published }); load(); };
  const del = async i => { if (confirm('Удалить запись?')) { await api('items/' + i._id, 'DELETE'); load(); } };
  return <>
    <form className="card" onSubmit={save}><b>{edit ? 'Редактирование' : 'Новая запись'}</b><LangTabs lang={lang} setLang={setLang} />
      {fields.map(d => <Field key={d.k} def={d} lang={lang} value={cur.data[d.k]} notify={notify} onChange={v => upd(d.k, v)} />)}
      <label>Порядок (меньше — выше)<input type="number" value={cur.order} onChange={e => setEdit({ ...cur, order: e.target.value })} /></label>
      <label className="chk"><input type="checkbox" checked={!!cur.published} onChange={e => setEdit({ ...cur, published: e.target.checked })} /> Опубликовано на сайте</label>
      <div className="acts"><button className="pri">Сохранить</button>{edit && <button type="button" onClick={() => setEdit(null)}>Отмена</button>}</div></form>
    {items.map((i, n) => { const im = i.data.image || i.data.logo || i.data.photo; return (
      <div className="card" key={i._id}>{im && <img className="thumb" src={im} alt="" />}<b>{plainText(i.data[fields[0].k]) || '(без названия)'}</b> <small>{i.published ? '✅ на сайте' : '⏸ скрыто'}</small>
        <div className="acts"><button className="sm" onClick={() => { setEdit(i); scrollTo(0, 0); }}>Править</button><button className="sm" onClick={() => toggle(i)}>{i.published ? 'Скрыть' : 'Опубликовать'}</button>
          <button className="sm" disabled={!n} onClick={() => move(n, -1)}>↑</button><button className="sm" disabled={n === items.length - 1} onClick={() => move(n, 1)}>↓</button><button className="sm del" onClick={() => del(i)}>Удалить</button></div></div>); })}
    {!items.length && <p className="mut">Пока пусто</p>}
  </>;
}
