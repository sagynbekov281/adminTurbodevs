import { useEffect, useState } from 'react';
import { api } from '../api.js';
export default function Leads({ notify, onCount }) {
  const [items, setItems] = useState(null), [filt, setFilt] = useState('new');
  const load = () => api('leads').then(l => { setItems(l); onCount(l.filter(x => x.status === 'new').length); }).catch(e => notify(e.message, true));
  useEffect(() => { load(); }, []);   // eslint-disable-line
  const toggle = async l => { await api('leads/' + l._id, 'PUT', { status: l.status === 'new' ? 'done' : 'new' }); load(); };
  const del = async l => { if (confirm('Удалить заявку?')) { await api('leads/' + l._id, 'DELETE'); load(); } };
  const csv = () => {
    const q = s => '"' + String(s ?? '').replace(/"/g, '""') + '"';
    const rows = [['Дата', 'Имя', 'Контакт', 'Тариф', 'Сообщение', 'Статус'], ...items.map(l => [new Date(l.createdAt).toLocaleString('ru'), l.name, l.contact, l.plan, l.message, l.status])];
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['\ufeff' + rows.map(r => r.map(q).join(',')).join('\n')], { type: 'text/csv' })); a.download = 'leads.csv'; a.click();
  };
  if (!items) return <p className="mut">Загрузка…</p>;
  const list = items.filter(l => filt === 'all' || l.status === 'new');
  return <>
    <div className="bar"><button className={'sm ' + (filt === 'new' ? 'on' : '')} onClick={() => setFilt('new')}>Новые</button><button className={'sm ' + (filt === 'all' ? 'on' : '')} onClick={() => setFilt('all')}>Все ({items.length})</button><button className="sm" onClick={csv}>Скачать CSV</button></div>
    {list.map(l => { const mail = /@/.test(l.contact), digits = l.contact.replace(/\D/g, ''); return (
      <div className="card" key={l._id}><b>{l.name}</b> {l.status === 'done' && <small>✔ обработана</small>}<br />
        <a href={(mail ? 'mailto:' : 'tel:') + l.contact}>{l.contact}</a>{!mail && <> · <a href={'https://wa.me/' + digits} target="_blank" rel="noopener noreferrer">WhatsApp</a></>}<br />
        <small>{new Date(l.createdAt).toLocaleString('ru')}{l.plan ? ' · тариф: ' + l.plan : ''}</small>{l.message && <p>{l.message}</p>}
        <div className="acts"><button className="sm" onClick={() => toggle(l)}>{l.status === 'new' ? '✔ Обработано' : '↺ В новые'}</button><button className="sm del" onClick={() => del(l)}>Удалить</button></div></div>); })}
    {!list.length && <p className="mut">Заявок нет</p>}
  </>;
}
