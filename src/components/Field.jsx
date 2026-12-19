import { useState } from 'react';
import { uploadImage } from '../api.js';
import { LANGS } from '../schema.js';

const asObj = v => (v && typeof v === 'object' ? v : { ru: v || '' });
export const plainText = v => (typeof v === 'string' ? v : v?.ru || '');

export function LangTabs({ lang, setLang }) {
  const labels = { ru: 'Русский', ky: 'Кыргызча', en: 'English' };
  return <div className="langs" role="tablist" aria-label="Язык редактирования">{LANGS.map(l => <button type="button" role="tab" aria-selected={l === lang} key={l} className={'sm ' + (l === lang ? 'on' : '')} onClick={() => setLang(l)}>{labels[l] || l.toUpperCase()}</button>)}</div>;
}

export function Field({ def, value, onChange, lang, notify }) {
  const [busy, setBusy] = useState(false);
  const { l, type } = def;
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
  if (type === 'gallery') {   // several pictures, stored as one URL per line
    const urls = String(value || '').split('\n').map(s => s.trim()).filter(Boolean), set = a => onChange(a.join('\n'));
    const up = async e => {
      const files = [...e.target.files]; if (!files.length) return;
      setBusy(true);
      try { const out = []; for (const f of files) out.push(await uploadImage(f)); set([...urls, ...out]); notify('Фото загружены — нажмите «Сохранить»'); } catch (err) { notify(err.message, true); }
      setBusy(false); e.target.value = '';
    };
    const left = i => { const a = [...urls];[a[i - 1], a[i]] = [a[i], a[i - 1]]; set(a); };
    return <div className="lbl">{l}
      {urls.length > 0 && <div className="gal">{urls.map((u, i) => <div className="gal-i" key={u + i}><img className="thumb" src={u} alt="" /><div><button type="button" className="sm" disabled={!i} onClick={() => left(i)}>←</button><button type="button" className="sm del" onClick={() => set(urls.filter((_, j) => j !== i))}>✕</button></div></div>)}</div>}
      <input type="file" accept="image/*" multiple onChange={up} disabled={busy} /><small>{busy ? 'Загрузка…' : 'Можно выбрать сразу несколько фото. Стрелка ← двигает фото раньше.'}</small></div>;
  }
  return <label>{l}{type === 'plainarea' ? <textarea rows="3" value={value || ''} onChange={e => onChange(e.target.value)} /> : <input value={value || ''} onChange={e => onChange(e.target.value)} />}</label>;
}