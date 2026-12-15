import { createContext, useContext } from 'react';

export const ContentContext = createContext(null);
export const ModalContext = createContext({ open: () => {}, close: () => {} });

export const useContent = () => useContext(ContentContext);
export const useModal = () => useContext(ModalContext);
