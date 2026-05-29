import { createContext, useContext, useState } from 'react';

const UIContext = createContext(null);

export function UIProvider({ children }) {
  const [isLoading, setIsLoading] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [activeModal, setActiveModal] = useState(null);

  const openModal = (modalName) => setActiveModal(modalName);
  const closeModal = () => setActiveModal(null);
  const toggleSidebar = () => setSidebarCollapsed(prev => !prev);
  const toggleMobileMenu = () => setMobileMenuOpen(prev => !prev);
  const toggleCommandPalette = () => setCommandPaletteOpen(prev => !prev);

  return (
    <UIContext.Provider value={{
      isLoading,
      setIsLoading,
      sidebarCollapsed,
      toggleSidebar,
      setSidebarCollapsed,
      mobileMenuOpen,
      setMobileMenuOpen,
      toggleMobileMenu,
      commandPaletteOpen,
      setCommandPaletteOpen,
      toggleCommandPalette,
      activeModal,
      openModal,
      closeModal
    }}>
      {children}
    </UIContext.Provider>
  );
}

export function useUI() {
  const context = useContext(UIContext);
  if (!context) throw new Error('useUI must be used within UIProvider');
  return context;
}
