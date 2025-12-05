import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import LoginForm from '../components/auth/LoginForm';
import { ROUTES } from '../config/routes';

export default function Login() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      navigate(ROUTES.HOME);
    }
  }, [isAuthenticated, navigate]);

  const handleLogin = async (email, password) => {
    setLoading(true);
    setError(null);

    try {
      await login(email, password);
      navigate(ROUTES.HOME);
    } catch (err) {
      setError(err.message || 'Erreur de connexion');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #FF8C42 0%, #FFB574 50%, #4CAF50 100%)', /* ✅ Gradient orange-vert */
      padding: 'var(--spacing-md)'
    }}>
      <div className="card" style={{ 
        width: '100%', 
        maxWidth: '450px',
        padding: 'var(--spacing-xl)',
        boxShadow: '0 20px 60px rgba(0, 0, 0, 0.2)'
      }}>
        {/* Logo et titre */}
        <div style={{ textAlign: 'center', marginBottom: 'var(--spacing-xl)' }}>
          <div style={{
            width: '80px',
            height: '80px',
            margin: '0 auto var(--spacing-md)',
            background: 'linear-gradient(135deg, #FF8C42 0%, #FFB574 100%)',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '2rem',
            boxShadow: '0 10px 30px rgba(255, 140, 66, 0.3)'
          }}>
            🌴
          </div>
          <h1 style={{ 
            fontSize: '1.75rem', 
            fontWeight: 700, 
            background: 'linear-gradient(135deg, #FF8C42 0%, #4CAF50 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}>
            Domaine Bini
          </h1>
          <p style={{ color: 'var(--color-gray-600)', marginTop: '0.5rem' }}>
            Gestion des Visiteurs
          </p>
        </div>

        {/* Formulaire */}
        <LoginForm 
          onSubmit={handleLogin}
          loading={loading}
          error={error}
        />
      </div>
    </div>
  );
}
