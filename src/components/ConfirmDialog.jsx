import { useEffect, useRef } from 'react';

export default function ConfirmDialog({ confirmation, onResolve }) {
  const yesButton = useRef(null);

  useEffect(() => {
    if (!confirmation) return undefined;
    const previousFocus = document.activeElement;
    yesButton.current?.focus();
    const handleKeyDown = event => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onResolve(false);
      } else if (event.key === 'Tab') {
        event.preventDefault();
        const buttons = event.currentTarget.querySelectorAll('button');
        const next = event.shiftKey ? buttons[0] : buttons[1];
        next?.focus();
      }
    };
    const dialog = document.querySelector('.confirm-dialog');
    dialog?.addEventListener('keydown', handleKeyDown);
    return () => {
      dialog?.removeEventListener('keydown', handleKeyDown);
      previousFocus?.focus?.();
    };
  }, [confirmation, onResolve]);

  if (!confirmation) return null;
  return <div className="confirm-overlay" onMouseDown={event => {
    if (event.target === event.currentTarget) onResolve(false);
  }}>
    <section className="confirm-dialog" role="alertdialog" aria-modal="true" aria-labelledby="confirm-title" aria-describedby="confirm-message">
      <div className="confirm-icon" aria-hidden="true">?</div>
      <h2 id="confirm-title">{confirmation.title}</h2>
      <p id="confirm-message">{confirmation.message}</p>
      <div className="confirm-actions">
        <button type="button" onClick={() => onResolve(false)}>Нет</button>
        <button type="button" className="confirm-yes" ref={yesButton} onClick={() => onResolve(true)}>{confirmation.confirmLabel || 'Да'}</button>
      </div>
    </section>
  </div>;
}
