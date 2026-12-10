export default function StatusBadge({ status }) {
  const confirmed = status === 'confirmada';
  const colors = confirmed ? 'bg-success text-on-success' : 'bg-error-container text-white';
  return (
    <span className={`rounded-sm px-2 py-1 text-xs font-semibold uppercase ${colors}`}>
      {confirmed ? 'Confirmada' : 'Cancelada'}
    </span>
  );
}
