import { useApp } from '../context/AppContext';

export function useToast() {
  const { setNotification } = useApp();

  return (msg, type = 'info') => {
    setNotification({ msg, type });
    setTimeout(() => setNotification(null), 3000);
  };
}
