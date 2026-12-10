import FormField from '../../components/FormField.jsx';
import Modal from '../../components/Modal.jsx';
import Toast from '../../components/Toast.jsx';

export default function SectionForm({ section, error, busy, onClose, onSave }) {
  function handleSubmit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    onSave({ id: section.id, name: form.get('name').trim(), position: Number(form.get('position')) });
  }

  return (
    <Modal title={section.id ? 'Editar sección' : 'Nueva sección'} onClose={onClose}>
      <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
        <FormField label="Nombre" id="section-name" name="name" maxLength={60} defaultValue={section.name} required />
        <FormField label="Orden en la carta" id="section-position" name="position" type="number" min={0} defaultValue={section.position ?? 0} required />
        <Toast notice={error} />
        <button type="submit" className="btn-primary" disabled={busy}>Guardar sección</button>
      </form>
    </Modal>
  );
}
