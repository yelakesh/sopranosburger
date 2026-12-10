import { useEffect, useRef } from 'react';

export default function Modal({ title, onClose, children }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog.open) dialog.showModal();
  }, []);

  function handleCancel(event) {
    event.preventDefault();
    onClose();
  }

  return (
    <dialog ref={dialogRef} className="modal card p-6 text-text" onCancel={handleCancel} aria-label={title}>
      <header className="mb-4 flex items-center justify-between gap-4">
        <h2 className="text-xl">{title}</h2>
        <button type="button" className="min-h-10 min-w-10 text-xl" onClick={onClose} aria-label="Cerrar">
          ×
        </button>
      </header>
      {children}
    </dialog>
  );
}
