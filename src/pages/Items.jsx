import { useEffect, useState } from 'react';
import { api } from '../api.js';
import { FIELDS, TABS } from '../schema.js';
import { Field, LangTabs, plainText } from '../components/Field.jsx';
export default function Items({ kind, notify }) {
  const [items, setItems] = useState(null), [edit, setEdit] = useState(null), [lang, setLang] = useState('ru');
  const fields = FIELDS[kind];
  const load = () => api('items/' + kind).then(setItems).catch(e => notify(e.message, true));
  useEffect(() => { setEdit(null); setItems(null); load(); }, [kind]);   // eslint-disable-line
  if (!items) return <p className="mut">Загрузка…</p>;
  const upd = (k, v) => setEdit(e => ({ ...e, data: { ...e.data, [k]: v } }));
  const save = async e => {
    e.preventDefault();
    const body = { data: edit.data, order: +edit.order || 0, published: !!edit.published };
    try { edit._id ? await api('items/' + edit._id, 'PUT', body) : await api('items', 'POST', { kind, ...body }); setEdit(null); notify('Сохранено'); load(); } catch (x) { notify(x.message, true); }
  };
  const move = async (n, d) => { const a = [...items];[a[n], a[n + d]] = [a[n + d], a[n]]; await Promise.all(a.map((x, i) => x.order !== i && api('items/' + x._id, 'PUT', { order: i }))); load(); };
  const toggle = async i => { await api('items/' + i._id, 'PUT', { published: !i.published }); load(); };
  const del = async i => { if (confirm('Удалить запись?')) { await api('items/' + i._id, 'DELETE'); load(); } };
  return <div className="stack">
    <div className="bar"><b className="h">{TABS[kind]}</b>
      {!edit && <button className="pri" onClick={() => { setEdit({ data: {}, order: items.length, published: true }); scrollTo(0, 0); }}>+ Добавить</button>}</div>
    {edit && <form className="card stack" onSubmit={save}><b>{edit._id ? 'Редактирование' : 'Новая запись'}</b><LangTabs lang={lang} setLang={setLang} />
      {fields.map(d => <Field key={d.k} def={d} lang={lang} value={edit.data[d.k]} notify={notify} onChange={v => upd(d.k, v)} />)}
      <label>Порядок (меньше — выше)<input type="number" value={edit.order} onChange={e => setEdit(s => ({ ...s, order: e.target.value }))} /></label>
      <label className="chk"><input type="checkbox" checked={!!edit.published} onChange={e => setEdit(s => ({ ...s, published: e.target.checked }))} /> Показывать на сайте</label>
      <div className="sticky"><button className="pri">Сохранить</button><button type="button" onClick={() => setEdit(null)}>Отмена</button></div></form>}
    {items.map((i, n) => { const im = i.data.image || i.data.logo || i.data.photo; return (
      <div className={'card item' + (i.published ? '' : ' off')} key={i._id}>
        <div className="head">{im && <img className="thumb" src={im} alt="" />}<div className="grow"><b>{plainText(i.data[fields[0].k]) || '(без названия)'}</b><small>{i.published ? 'На сайте' : 'Скрыто'}</small></div></div>
        <div className="acts"><button className="sm" onClick={() => { setEdit(i); scrollTo(0, 0); }}>Править</button><button className="sm" onClick={() => toggle(i)}>{i.published ? 'Скрыть' : 'Показать'}</button>
          <button className="sm" aria-label="Выше" disabled={!n} onClick={() => move(n, -1)}>↑</button><button className="sm" aria-label="Ниже" disabled={n === items.length - 1} onClick={() => move(n, 1)}>↓</button><button className="sm del" onClick={() => del(i)}>Удалить</button></div></div>); })}
    {!items.length && !edit && <p className="mut">Пока пусто. Нажмите «Добавить».</p>}
  </div>;
}