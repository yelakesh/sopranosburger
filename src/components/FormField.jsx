// Etiqueta + control. "as" permite usar input, select o textarea.
export default function FormField({ label, id, as: Control = 'input', className = '', ...props }) {
  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      <label htmlFor={id} className="field-label">
        {label}
      </label>
      <Control id={id} className="input" {...props} />
    </div>
  );
}
