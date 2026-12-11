import { createContext, useContext } from 'react';

// Hueco del aside del panel donde cada página puede colocar su navegación
export const AdminSlot = createContext(null);
export const useAdminSlot = () => useContext(AdminSlot);
