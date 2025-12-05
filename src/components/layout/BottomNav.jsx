import { NavLink, useLocation } from 'react-router-dom';
import { Home, QrCode, Users, Bell, Menu } from 'lucide-react';
import { ROUTES } from '../../config/routes';
import { useState } from 'react';
import BottomMenu from './BottomMenu';

export default function BottomNav() {
  const [showMenu, setShowMenu] = useState(false);
  const location = useLocation();

  const navItems = [
    { path: ROUTES.HOME, icon: Home, label: 'Home' },
    { path: ROUTES.SCANNER, icon: QrCode, label: 'Scanner' },
    { path: ROUTES.EMPLOYEES, icon: Users, label: 'Équipe' },
    { path: ROUTES.INSTRUCTIONS, icon: Bell, label: 'Alertes' }
  ];

  // ✅ Vérifier si le menu doit être actif (pages autres que les 4 principales)
  const isMenuActive = !navItems.some(item => location.pathname === item.path);

  return (
    <>
      <nav className="bottom-nav">
        <div className="bottom-nav-content">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
            >
              <item.icon size={24} />
              <span className="nav-item-label">{item.label}</span>
            </NavLink>
          ))}
          
          {/* ✅ Bouton Menu - SANS styles inline qui écrasent le CSS */}
          <button
            onClick={() => setShowMenu(true)}
            className={`nav-item ${isMenuActive ? 'active' : ''}`}
          >
            <Menu size={24} />
            <span className="nav-item-label">Plus</span>
          </button>
        </div>
      </nav>

      {showMenu && <BottomMenu onClose={() => setShowMenu(false)} />}
    </>
  );
}
