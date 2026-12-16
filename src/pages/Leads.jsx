import { useEffect, useRef, useState } from 'react';
import { api } from '../api.js';
export default function Leads({ notify, onCount, confirmAction }) {
  const [items, setItems] = useState(null), [filt, setFilt] = useState('new'), [q, setQ] = useState('');
  const loadRef = useRef(() => {});
  const loading = useRef(false), lastLoadFailed = useRef(false);
  const load = async (quiet = false) => {
    if (loading.current) return;
    loading.current = true;
    try {
      const leads = await api('leads');
      setItems(leads);
      onCount(leads.filter(x => x.status === 'new').length);
      lastLoadFailed.current = false;
    } catch (e) {
      if (!quiet || !lastLoadFailed.current) notify(e.message, true);
      lastLoadFailed.current = true;
    } finally {
      loading.current = false;
    }
  };
  loadRef.current = load;
  useEffect(() => {
    loadRef.current();
    const timer = window.setInterval(() => {
      if (!document.hidden) loadRef.current(true);
    }, 2000);
    return () => {
      window.clearInterval(timer);
    };
  }, []);   // eslint-disable-line
  const toggle = async l => {
    try { await api('leads/' + l._id, 'PUT', { status: l.status === 'new' ? 'done' : 'new' }); load(); } catch (e) { notify(e.message, true); }
  };
  const del = async l => {
    const approved = await confirmAction({ title: 'Удалить заявку?', message: 'Заявка будет удалена без возможности восстановления.', confirmLabel: 'Да, удалить' });
    if (!approved) return;
    try { await api('leads/' + l._id, 'DELETE'); load(); } catch (e) { notify(e.message, true); }
  };
  const csv = () => {
    const c = s => '"' + String(s ?? '').replace(/"/g, '""') + '"';
    const rows = [['Дата', 'Имя', 'Контакт', 'Тариф', 'Сообщение', 'Статус'], ...items.map(l => [new Date(l.createdAt).toLocaleString('ru'), l.name, l.contact, l.plan, l.message, l.status])];
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['\ufeff' + rows.map(r => r.map(c).join(',')).join('\n')], { type: 'text/csv' })); a.download = 'leads.csv'; a.click();
  };
  if (!items) return <p className="mut">Загрузка…</p>;
  const nNew = items.filter(l => l.status === 'new').length, s = q.trim().toLowerCase();
  const list = items.filter(l => (filt === 'all' || l.status === 'new') && (!s || [l.name, l.contact, l.message].join(' ').toLowerCase().includes(s)));
  return <div className="stack">
    <div className="bar"><button className={'sm ' + (filt === 'new' ? 'on' : '')} onClick={() => setFilt('new')}>Новые ({nNew})</button><button className={'sm ' + (filt === 'all' ? 'on' : '')} onClick={() => setFilt('all')}>Все ({items.length})</button><button className="sm" style={{ marginLeft: 'auto' }} onClick={csv}>Скачать CSV</button></div>
    <input type="search" placeholder="Поиск по имени, контакту, сообщению" value={q} onChange={e => setQ(e.target.value)} />
    {list.map(l => { const contact = l.contact || '', mail = /@/.test(contact), digits = contact.replace(/\D/g, ''); return (
      <div className="card" key={l._id}><b>{l.name}</b> {l.status === 'done' && <small>· обработана</small>}<br />
        <span>{contact}</span><br />
        <small>{new Date(l.createdAt).toLocaleString('ru')}{l.plan ? ' · тариф: ' + l.plan : ''}</small>{l.message && <p>{l.message}</p>}
        <div className="acts">
          <a className="btn" href={(mail ? 'mailto:' : 'tel:') + contact}>{mail ? 'Написать' : 'Позвонить'}</a>
          {!mail && digits && <a className="btn" href={'https://wa.me/' + digits} target="_blank" rel="noopener noreferrer">WhatsApp</a>}
          <button className="sm" onClick={() => toggle(l)}>{l.status === 'new' ? 'Отметить обработанной' : 'Вернуть в новые'}</button><button className="sm del" onClick={() => del(l)}>Удалить</button></div></div>); })}
    {!list.length && <p className="mut">Заявок нет</p>}
  </div>;
}