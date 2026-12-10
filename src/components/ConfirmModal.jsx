import Modal from './Modal.jsx';

export default function ConfirmModal({ title, message, confirmText, busy, onConfirm, onClose }) {
  return (
    <Modal title={title} onClose={onClose}>
      <p className="mb-6 text-muted">{message}</p>
      <div className="flex flex-wrap justify-end gap-3">
        <button type="button" className="btn-ghost" onClick={onClose}>
          Volver
        </button>
        <button type="button" className="btn-primary" onClick={onConfirm} disabled={busy}>
          {confirmText}
        </button>
      </div>
    </Modal>
  );
}
