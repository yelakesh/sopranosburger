import { useCallback, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { deleteDish, deleteSection, fetchMenu, saveDish, saveSection } from '../../services/menu.js';
import { errorMessage } from '../../lib/errors.js';
import ConfirmModal from '../../components/ConfirmModal.jsx';
import Loading from '../../components/Loading.jsx';
import Toast from '../../components/Toast.jsx';
import SectionForm from './SectionForm.jsx';
import DishForm from './DishForm.jsx';
import MenuSection from './MenuSection.jsx';
import { SectionDropdown, SectionLinks, scrollToId } from '../../components/SectionList.jsx';
import { useAdminSlot } from '../../context/AdminSlot.js';
import { useActiveSection } from '../../lib/useActiveSection.js';

export default function AdminMenu() {
  const [sections, setSections] = useState(null);
  // {} = nuevo elemento, objeto con id = edición, null = cerrado
  const [section, setSection] = useState(null);
  const [dish, setDish] = useState(null);
  const [toDelete, setToDelete] = useState(null);
  const [notice, setNotice] = useState(null);
  const [formError, setFormError] = useState(null);
  const [busy, setBusy] = useState(false);

  const adminSlot = useAdminSlot();
  const navItems = sections?.map((item) => ({ id: `section-${item.id}`, label: item.name, count: item.dishes.length })) ?? [];
  const activeSection = useActiveSection(navItems.map((item) => item.id).join(','));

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
          <button type="button" className="btn-accent" onClick={() => setSection({})}>+ Nueva sección</button>
          <button type="button" className="btn-primary" onClick={() => setDish({})} disabled={!sections?.length}>+ Añadir plato</button>
        </div>
      </header>

      <Toast notice={notice} onClose={() => setNotice(null)} />
      {!sections && <Loading />}
      {sections?.length === 0 && <p className="text-muted">Crea la primera sección para empezar la carta.</p>}

      {navItems.length > 0 && (
        <SectionDropdown items={navItems} active={activeSection} onSelect={scrollToId} className="sticky top-0 z-30 bg-surface py-2 lg:hidden" />
      )}
      {adminSlot && navItems.length > 0 && createPortal(
        <nav aria-label="Secciones de la carta">
          <SectionLinks items={navItems} active={activeSection} onSelect={scrollToId} />
        </nav>,
        adminSlot,
      )}

      {sections?.map((item) => (
        <MenuSection
          key={item.id}
          section={item}
          onAddDish={() => setDish({ section_id: item.id })}
          onEditDish={setDish}
          onDeleteDish={(entry) => setToDelete({ type: 'dish', item: entry })}
          onEdit={() => setSection(item)}
          onDelete={() => setToDelete({ type: 'section', item })}
        />
      ))}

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
