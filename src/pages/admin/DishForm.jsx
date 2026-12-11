import { useState } from 'react';
import FormField from '../../components/FormField.jsx';
import Modal from '../../components/Modal.jsx';
import Toast from '../../components/Toast.jsx';

export default function DishForm({ dish, sections, error, busy, onClose, onSave }) {
  const [image, setImage] = useState(dish.image_url ?? '');

  function handleSubmit(event) {
    event.preventDefault();
    const form = Object.fromEntries(new FormData(event.currentTarget));
    onSave({
      id: dish.id,
      name: form.name.trim(),
      section_id: Number(form.section_id),
      price: Number(form.price),
      tag: form.tag.trim(),
      description: form.description.trim(),
      image_url: form.image_url.trim(),
      is_featured: form.is_featured === 'on',
    });
  }

  return (
    <Modal title={dish.id ? 'Editar plato' : 'Añadir plato'} onClose={onClose}>
      <form className="grid gap-4 sm:grid-cols-2" onSubmit={handleSubmit}>
        <FormField label="Nombre del plato" id="dish-name" name="name" maxLength={80} defaultValue={dish.name} className="sm:col-span-2" required />
        <FormField label="Sección" id="dish-section" name="section_id" as="select" defaultValue={dish.section_id}>
          {sections.map((section) => (
            <option key={section.id} value={section.id}>{section.name}</option>
          ))}
        </FormField>
        <FormField label="Precio (€)" id="dish-price" name="price" type="number" step="0.01" min={0} max={9999} defaultValue={dish.price} required />
        <FormField label="Etiqueta (opcional)" id="dish-tag" name="tag" defaultValue={dish.tag} className="sm:col-span-2" />
        <FormField label="Descripción" id="dish-description" name="description" as="textarea" rows={3} defaultValue={dish.description} className="sm:col-span-2" />
        <FormField
          label="Imagen (opcional): https://… o /img/…"
          id="dish-image"
          name="image_url"
          value={image}
          onChange={(event) => setImage(event.target.value)}
          pattern="\s*(https://|/img/)\S+\s*"
          title="Escribe una dirección que empiece por https:// o /img/"
          className="sm:col-span-2"
        />
        <label htmlFor="dish-featured" className="flex cursor-pointer items-start gap-3 rounded border border-outline p-3 sm:col-span-2 has-checked:border-accent">
          <input id="dish-featured" type="checkbox" name="is_featured" defaultChecked={dish.is_featured} className="mt-1 size-5 shrink-0 accent-(--color-accent)" />
          <span>
            <strong className="block text-sm">Recomendación de la casa</strong>
            <span className="text-xs text-muted">
              Sale el primero de su sección con el sello «Recomendación del Capo». Solo hay una por sección: si marcas otro plato, sustituye al anterior.
            </span>
          </span>
        </label>
        {image && <img src={image} alt="Vista previa del plato" className="h-52 w-full rounded object-cover sm:col-span-2" />}
        <div className="flex flex-col gap-4 sm:col-span-2">
          <Toast notice={error} />
          <button type="submit" className="btn-primary" disabled={busy}>Guardar plato</button>
        </div>
      </form>
    </Modal>
  );
}
