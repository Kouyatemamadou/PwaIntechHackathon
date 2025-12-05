import Header from './Header';
import BottomNav from './BottomNav';
import NetworkStatus from '../common/NetworkStatus';
import Toast from '../common/Toast';

export default function Layout({ children, title }) {
  return (
    <div className="layout">
      <NetworkStatus />
      <Header title={title} />
      <main className="main-content">
        {children}
      </main>
      <BottomNav />
      <Toast />
    </div>
  );
}
