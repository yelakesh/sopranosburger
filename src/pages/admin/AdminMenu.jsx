import { useCallback, useEffect, useState } from 'react';
import { deleteDish, deleteSection, fetchMenu, saveDish, saveSection } from '../../services/menu.js';
import { errorMessage } from '../../lib/errors.js';
import { formatPrice } from '../../lib/format.js';
import ConfirmModal from '../../components/ConfirmModal.jsx';
import Loading from '../../components/Loading.jsx';
import Toast from '../../components/Toast.jsx';
import SectionForm from './SectionForm.jsx';
import DishForm from './DishForm.jsx';

export default function AdminMenu() {
  const [sections, setSections] = useState(null);
  // {} = nuevo elemento, objeto con id = edición, null = cerrado
  const [section, setSection] = useState(null);
  const [dish, setDish] = useState(null);
  const [toDelete, setToDelete] = useState(null);
  const [notice, setNotice] = useState(null);
  const [formError, setFormError] = useState(null);
  const [busy, setBusy] = useState(false);

  const load = useCallback(
    () =>
      fetchMenu()
        .then(setSections)
        .catch((error) => setNotice({ type: 'error', text: errorMessage(error) })),
    [],
  );

  useEffect(() => {
    load();
  }, [load]);

  const dishes = sections?.flatMap((item) => item.dishes.map((entry) => ({ ...entry, sectionName: item.name }))) ?? [];

  function closeForms() {
    setSection(null);
    setDish(null);
    setFormError(null);
  }

  async function submit(action, values, successText) {
    setBusy(true);
    setFormError(null);
    try {
      await action(values);
      closeForms();
      setNotice({ type: 'success', text: successText });
      await load();
    } catch (error) {
      setFormError({ type: 'error', text: errorMessage(error) });
    } finally {
      setBusy(false);
    }
  }

  async function handleDelete() {
    setBusy(true);
    const remove = toDelete.type === 'section' ? deleteSection : deleteDish;
    try {
      await remove(toDelete.item.id);
      setNotice({ type: 'success', text: `"${toDelete.item.name}" se ha eliminado.` });
      await load();
    } catch (error) {
      setNotice({ type: 'error', text: errorMessage(error) });
    } finally {
      setBusy(false);
      setToDelete(null);
    }
  }

  return (
    <>
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Panel privado</p>
          <h1 className="text-3xl md:text-4xl">Secciones y platos</h1>
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" className="btn-ghost" onClick={() => setSection({})}>Nueva sección</button>
          <button type="button" className="btn-primary" onClick={() => setDish({})} disabled={!sections?.length}>Añadir plato</button>
        </div>
      </header>

      <Toast notice={notice} onClose={() => setNotice(null)} />
      {!sections && <Loading />}

      <section className="flex flex-col gap-4" aria-labelledby="sections-title">
        <h2 id="sections-title" className="text-2xl">Secciones</h2>
        <ul className="grid gap-4 md:grid-cols-3">
          {sections?.map((item) => (
            <li key={item.id} className="card flex flex-col gap-3 p-4">
              <h3 className="text-lg">{item.name}</h3>
              <p className="font-mono text-xs text-muted">Orden {item.position} · {item.dishes.length} platos</p>
              <div className="flex gap-2">
                <button type="button" className="btn-ghost" onClick={() => setSection(item)}>Editar</button>
                <button type="button" className="btn-ghost" onClick={() => setToDelete({ type: 'section', item })}>Eliminar</button>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="card flex flex-col gap-4 p-4" aria-labelledby="dishes-title">
        <h2 id="dishes-title" className="text-2xl">Platos publicados ({dishes.length})</h2>
        <div className="overflow-x-auto">
          <table className="w-full min-w-2xl text-left text-sm">
            <thead>
              <tr className="field-label border-b border-outline">
                {['Plato', 'Sección', 'Precio', 'Acciones'].map((title) => (
                  <th key={title} scope="col" className="p-3">{title}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {dishes.map((item) => (
                <tr key={item.id} className="border-b border-outline">
                  <td className="p-3">
                    <strong className="block">{item.name}</strong>
                    <span className="text-muted">{item.description}</span>
                  </td>
                  <td className="p-3">{item.sectionName}</td>
                  <td className="p-3 font-mono">{formatPrice(item.price)}</td>
                  <td className="p-3">
                    <div className="flex gap-2">
                      <button type="button" className="btn-ghost" onClick={() => setDish(item)}>Editar</button>
                      <button type="button" className="btn-ghost" onClick={() => setToDelete({ type: 'dish', item })}>Eliminar</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {section && (
        <SectionForm
          section={section}
          error={formError}
          busy={busy}
          onClose={closeForms}
          onSave={(values) => submit(saveSection, values, 'Sección guardada.')}
        />
      )}
      {dish && (
        <DishForm
          dish={dish}
          sections={sections}
          error={formError}
          busy={busy}
          onClose={closeForms}
          onSave={(values) => submit(saveDish, values, 'Plato guardado.')}
        />
      )}
      {toDelete && (
        <ConfirmModal
          title={toDelete.type === 'section' ? 'Eliminar sección' : 'Eliminar plato'}
          message={`¿Quieres eliminar "${toDelete.item.name}"?`}
          confirmText="Sí, eliminar"
          busy={busy}
          onConfirm={handleDelete}
          onClose={() => setToDelete(null)}
        />
      )}
    </>
  );
}
