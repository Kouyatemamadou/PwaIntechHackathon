import { createBrowserRouter, Navigate } from 'react-router-dom';
import { ROUTES } from './config/routes';
import Login from './pages/Login';
import Home from './pages/Home';
import Scanner from './pages/Scanner';
import Reservations from './pages/Reservations';
import Calendar from './pages/Calendar';
import Site from './pages/Site';
import Employees from './pages/Employees';
import Instructions from './pages/Instructions';
import Messages from './pages/Messages';
import History from './pages/History';
import Profile from './pages/Profile';
import Reports from './pages/Reports'; // ✅ Import
import ProtectedRoute from './components/auth/ProtectedRoute';

const router = createBrowserRouter([
  {
    path: '/',
    element: <Navigate to={ROUTES.LOGIN} replace />
  },
  {
    path: ROUTES.LOGIN,
    element: <Login />
  },
  {
    path: ROUTES.HOME,
    element: (
      <ProtectedRoute>
        <Home />
      </ProtectedRoute>
    )
  },
  {
    path: ROUTES.SCANNER,
    element: (
      <ProtectedRoute>
        <Scanner />
      </ProtectedRoute>
    )
  },
  {
    path: ROUTES.RESERVATIONS,
    element: (
      <ProtectedRoute>
        <Reservations />
      </ProtectedRoute>
    )
  },
  {
    path: ROUTES.CALENDAR,
    element: (
      <ProtectedRoute>
        <Calendar />
      </ProtectedRoute>
    )
  },
  {
    path: ROUTES.SITE,
    element: (
      <ProtectedRoute>
        <Site />
      </ProtectedRoute>
    )
  },
  {
    path: ROUTES.EMPLOYEES,
    element: (
      <ProtectedRoute>
        <Employees />
      </ProtectedRoute>
    )
  },
  {
    path: ROUTES.INSTRUCTIONS,
    element: (
      <ProtectedRoute>
        <Instructions />
      </ProtectedRoute>
    )
  },
  {
    path: ROUTES.MESSAGES,
    element: (
      <ProtectedRoute>
        <Messages />
      </ProtectedRoute>
    )
  },
  {
    path: ROUTES.HISTORY,
    element: (
      <ProtectedRoute>
        <History />
      </ProtectedRoute>
    )
  },
  {
    path: ROUTES.PROFILE,
    element: (
      <ProtectedRoute>
        <Profile />
      </ProtectedRoute>
    )
  },
  // ✅ Nouvelle route Reports
  {
    path: ROUTES.REPORTS,
    element: (
      <ProtectedRoute>
        <Reports />
      </ProtectedRoute>
    )
  },
  {
    path: '*',
    element: <Navigate to={ROUTES.HOME} replace />
  }
]);

export default router;
