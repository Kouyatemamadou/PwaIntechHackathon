import { useState } from 'react';
import { LogIn } from 'lucide-react';
import Button from '../common/Button';
import PasswordInput from './PasswordInput';

export default function LoginForm({ onSubmit, loading = false, error = null }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(email, password);
  };

  return (
    <form onSubmit={handleSubmit} style={{ width: '100%', maxWidth: '400px' }}>
      <div className="form-group">
        <label className="form-label">Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="votre.email@domainebini.ci"
          className="form-input"
          required
        />
      </div>

      <div className="form-group">
        <label className="form-label">Mot de passe</label>
        <PasswordInput
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>

      {error && (
        <div style={{
          padding: 'var(--spacing-md)',
          backgroundColor: '#fee2e2',
          color: '#991b1b',
          borderRadius: 'var(--radius-md)',
          marginBottom: 'var(--spacing-md)',
          fontSize: '0.875rem'
        }}>
          {error}
        </div>
      )}

      <Button
        type="submit"
        variant="primary"
        disabled={loading}
        icon={<LogIn size={20} />}
        className="btn"
        style={{ width: '100%' }}
      >
        {loading ? 'Connexion...' : 'Se connecter'}
      </Button>

      <div style={{
        marginTop: 'var(--spacing-md)',
        padding: 'var(--spacing-md)',
        backgroundColor: 'var(--color-gray-100)',
        borderRadius: 'var(--radius-md)',
        fontSize: '0.875rem'
      }}>
        <p style={{ fontWeight: 600, marginBottom: '0.5rem' }}>Comptes de test :</p>
        <p>Agent : konan@domainebini.ci / agent123</p>
        <p>Superviseur : toure@domainebini.ci / super123</p>
      </div>
    </form>
  );
}
