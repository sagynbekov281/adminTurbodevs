import { useEffect, useState } from 'react';
import { api } from '../api.js';
import { FIELDS, TABS } from '../schema.js';
import { Field, LangTabs, plainText } from '../components/Field.jsx';
export default function Items({ kind, notify, confirmAction }) {
  const [items, setItems] = useState(null), [edit, setEdit] = useState(null), [creating, setCreating] = useState(false), [lang, setLang] = useState('ru'), [loadError, setLoadError] = useState('');
  const fields = FIELDS[kind];
  const load = async () => {
    setLoadError('');
    try {
      const result = await api('items/' + kind);
      if (!Array.isArray(result)) throw new Error('Сервер вернул некорректный список записей.');
      setItems(result);
    } catch (e) {
      const message = e instanceof Error ? e.message : 'Не удалось загрузить записи.';
      setLoadError(message);
      notify(message, true);
    }
  };
  useEffect(() => { setEdit(null); setCreating(false); setItems(null); load(); }, [kind]);   // eslint-disable-line
  if (!items) return <>
    <div className="items-toolbar"><div><h1>{TABS[kind] || 'Записи'}</h1></div></div>
    {loadError
      ? <div className="card load-error" role="alert"><p>{loadError}</p><button className="pri" onClick={load}>Повторить</button></div>
      : <p className="mut">Загрузка…</p>}
  </>;
  const blank = () => ({ data: {}, order: items.length, published: true });
  const cur = edit || (creating ? blank() : null);
  const upd = (k, v) => setEdit({ ...cur, data: { ...cur.data, [k]: v } });
  const save = async e => {
    e.preventDefault();
    const body = { data: cur.data, order: +cur.order || 0, published: !!cur.published };
    try { cur._id ? await api('items/' + cur._id, 'PUT', body) : await api('items', 'POST', { kind, ...body }); setEdit(null); setCreating(false); notify('Сохранено ✔'); load(); } catch (x) { notify(x.message, true); }
  };
  const move = async (n, d) => {
    const a = [...items];
    [a[n], a[n + d]] = [a[n + d], a[n]];
    try {
      await Promise.all(a.map((x, i) => x.order !== i ? api('items/' + x._id, 'PUT', { order: i }) : Promise.resolve()));
      load();
    } catch (e) {
      notify(e.message, true);
      load();
    }
  };
  const toggle = async i => {
    try { await api('items/' + i._id, 'PUT', { published: !i.published }); load(); } catch (e) { notify(e.message, true); }
  };
  const del = async i => {
    const approved = await confirmAction({ title: 'Удалить запись?', message: 'Запись будет удалена без возможности восстановления.', confirmLabel: 'Да, удалить' });
    if (!approved) return;
    try { await api('items/' + i._id, 'DELETE'); load(); } catch (e) { notify(e.message, true); }
  };
  const dismissMenu = e => e.currentTarget.closest('details')?.removeAttribute('open');
  return <>
    {loadError && <div className="card bad load-error" role="alert">{loadError}<button className="sm" onClick={load}>Обновить список</button></div>}
    <div className="items-toolbar">
      <div><h1>{TABS[kind] || 'Записи'}</h1><p>{items.length ? `Карточек: ${items.length}` : 'Пока нет карточек'}</p></div>
      {!edit && !creating && <button className="pri" onClick={() => { setCreating(true); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>+ Новая запись</button>}
    </div>
    <div className={'items-layout' + (cur ? ' editing' : '')}>
      {cur && <form className="card item-editor" onSubmit={save}>
        <div className="editor-heading"><b>{edit ? 'Редактирование карточки' : 'Новая запись'}</b><span>{edit ? 'Измените нужные поля и сохраните' : 'Заполните поля новой карточки'}</span></div>
        <LangTabs lang={lang} setLang={setLang} />
        {fields.map(d => <Field key={d.k} def={d} lang={lang} value={cur.data[d.k]} notify={notify} onChange={v => upd(d.k, v)} />)}
        <label>Порядок (меньше — выше)<input type="number" value={cur.order} onChange={e => setEdit({ ...cur, order: e.target.value })} /></label>
        <label className="chk"><input type="checkbox" checked={!!cur.published} onChange={e => setEdit({ ...cur, published: e.target.checked })} /> Опубликовано на сайте</label>
        <div className="acts sticky-save"><button className="pri">Сохранить</button><button type="button" onClick={() => { setEdit(null); setCreating(false); }}>Отмена</button></div>
      </form>}
      <div className="items-list">
        {items.map((item, n) => {
          const i = item || {}, data = i.data && typeof i.data === 'object' ? i.data : {};
          const im = [data.image, data.logo, data.photo].find(value => typeof value === 'string' && value);
          const title = plainText(data[fields[0]?.k]) || '(без названия)';
          const description = plainText(data[fields[1]?.k]);
          const url = typeof data.url === 'string' ? data.url : '';
          return <div className={'card item-card' + (i.published ? '' : ' item-off')} key={i._id || `${kind}-${n}`}>
            <div className="item-content">
              <div className="item-heading">
                {im && <img className="thumb" src={im} alt="" />}
                <div className="item-title"><b>{title}</b><small>{i.published ? 'Опубликовано' : 'Скрыто'}</small></div>
              </div>
              {description && <div className="mut item-description">{description}</div>}
              {/^https?:\/\//.test(url) && <a className="sub" href={url} target="_blank" rel="noopener noreferrer">{url.replace(/^https?:\/\//, '').replace(/\/$/, '')} ↗</a>}
            </div>
            <details className="item-menu">
              <summary aria-label="Действия с записью" title="Действия">⋮</summary>
              <div className="item-menu-panel">
                <button type="button" onClick={e => { dismissMenu(e); setCreating(false); setEdit({ ...i, data }); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>Редактировать</button>
                <button type="button" onClick={e => { dismissMenu(e); toggle(i); }}>{i.published ? 'Скрыть' : 'Опубликовать'}</button>
                <button type="button" disabled={!n} onClick={e => { dismissMenu(e); move(n, -1); }}>Переместить выше</button>
                <button type="button" disabled={n === items.length - 1} onClick={e => { dismissMenu(e); move(n, 1); }}>Переместить ниже</button>
                <button type="button" className="del" onClick={e => { dismissMenu(e); del(i); }}>Удалить</button>
              </div>
            </details>
          </div>;
        })}
        {!items.length && <p className="mut">Пока пусто</p>}
      </div>
    </div>
  </>;
}
