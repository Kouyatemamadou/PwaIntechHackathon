import { createContext, useContext, useState } from 'react';

const AppContext = createContext();

export function AppProvider({ children }) {
  const [theme, setTheme] = useState('light'); // ou 'dark'
  const [notification, setNotification] = useState(null);

  return (
    <AppContext.Provider value={{
      theme,
      setTheme,
      notification,
      setNotification
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}
