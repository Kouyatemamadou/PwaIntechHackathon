import { WifiOff } from 'lucide-react';
import { useNetworkStatus } from '../../hooks/useNetworkStatus';

export default function NetworkStatus() {
  const online = useNetworkStatus();

  if (online) return null;

  return (
    <div className="network-status">
      <WifiOff size={20} />
      <span>Mode hors ligne - Les données seront synchronisées</span>
    </div>
  );
}
