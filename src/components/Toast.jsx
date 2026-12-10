// notice: { type: 'success' | 'error', text } o null
export default function Toast({ notice, onClose }) {
  if (!notice) return null;
  const isError = notice.type === 'error';
  const colors = isError ? 'border-error bg-error-container' : 'border-success bg-container';

  return (
    <div className={`flex items-center justify-between gap-4 rounded-md border p-4 ${colors}`} role={isError ? 'alert' : 'status'}>
      <p className="text-sm">{notice.text}</p>
      {onClose && (
        <button type="button" className="min-h-10 min-w-10 text-xl" onClick={onClose} aria-label="Cerrar aviso">
          ×
        </button>
      )}
    </div>
  );
}
