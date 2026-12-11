import { useState } from 'react';
import { uploadImage } from '../api.js';
import { LANGS } from '../schema.js';

const asObj = v => (v && typeof v === 'object' ? v : { ru: v || '' });
export const plainText = v => (typeof v === 'string' ? v : v?.ru || '');

export function LangTabs({ lang, setLang }) {
  if (LANGS.length < 2) return null;   // one language = no tabs
  return <div className="langs" role="tablist">{LANGS.map(l => <button type="button" key={l} className={'sm ' + (l === lang ? 'on' : '')} onClick={() => setLang(l)}>{l.toUpperCase()}</button>)}</div>;
}

export function Field({ def, value, onChange, lang, notify }) {
  const [busy, setBusy] = useState(false);
  const { k, l, type } = def;
  if ((type === 'text' || type === 'area') && LANGS.length < 2) {   // single language: store a plain string
    const v = plainText(value), set = e => onChange(e.target.value);
    return <label>{l}{type === 'area' ? <textarea rows="4" value={v} onChange={set} /> : <input value={v} onChange={set} />}</label>;
  }
  if (type === 'text' || type === 'area') {
    const o = asObj(value), set = e => onChange({ ...o, [lang]: e.target.value });
    return <label>{l} <small>({lang.toUpperCase()}{lang !== 'ru' && !o[lang] ? ' — пусто, покажется русский' : ''})</small>
      {type === 'area' ? <textarea rows="4" value={o[lang] || ''} onChange={set} /> : <input value={o[lang] || ''} onChange={set} />}</label>;
  }
  if (type === 'image') {
    const up = async e => {
      const file = e.target.files[0]; if (!file) return;
      setBusy(true);
      try { onChange(await uploadImage(file)); notify('Фото загружено — нажмите «Сохранить»'); } catch (err) { notify(err.message, true); }
      setBusy(false); e.target.value = '';
    };
    return <label>{l}{value && <img className="thumb big" src={value} alt="" />}
      <input value={value || ''} onChange={e => onChange(e.target.value)} placeholder="https://… или загрузите файл" />
      <input type="file" accept="image/*" onChange={up} disabled={busy} /><small>{busy ? 'Загрузка…' : 'Фото сжимается автоматически'}</small></label>;
  }
  return <label>{l}{type === 'plainarea' ? <textarea rows="3" value={value || ''} onChange={e => onChange(e.target.value)} /> : <input value={value || ''} onChange={e => onChange(e.target.value)} />}</label>;
}
