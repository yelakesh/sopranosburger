import { useEffect, useState } from 'react';
import { fetchMenu } from '../services/menu.js';
import { errorMessage } from './errors.js';

// Carga la carta para las páginas públicas
export function useMenu() {
  const [sections, setSections] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchMenu()
      .then(setSections)
      .catch((err) => setError({ type: 'error', text: errorMessage(err) }));
  }, []);

  return { sections, error };
}
