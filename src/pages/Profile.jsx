import Layout from '../components/layout/Layout';
import { useAuth } from '../context/AuthContext';
import Button from '../components/common/Button';
import { RotateCcw } from 'lucide-react';
import storageService from '../services/storageService';
import { useToast } from '../hooks/useToast';

export default function Profile() {
  const { user } = useAuth();
  const toast = useToast();

  const handleReset = () => {
    if (window.confirm('Voulez-vous vraiment réinitialiser toutes les données ? Cela supprimera tous les tickets validés et les statistiques.')) {
      // Supprimer les données sauvegardées
      storageService.remove('tickets');
      storageService.remove('validation_history');
      storageService.remove('daily_stats');
      
      toast('Données réinitialisées avec succès !', 'success');
      
      // Recharger la page
      setTimeout(() => {
        window.location.reload();
      }, 1500);
    }
  };

  return (
    <Layout title="Mon Profil">
      <div className="card">
        <div className="card-body">
          <div style={{ textAlign: 'center', marginBottom: 'var(--spacing-lg)' }}>
            <div className="user-avatar" style={{ 
              width: '80px', 
              height: '80px', 
              margin: '0 auto var(--spacing-md)',
              fontSize: '2rem'
            }}>
              {user?.name?.charAt(0)}
            </div>
            <h2>{user?.name}</h2>
            <p className="text-gray-600">{user?.zone}</p>
          </div>

          <div className="divider"></div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-md)' }}>
            <div>
              <p className="text-sm text-gray-600">Email</p>
              <p className="font-medium">{user?.email}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Rôle</p>
              <p className="font-medium">{user?.role}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Téléphone</p>
              <p className="font-medium">{user?.phone}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Site</p>
              <p className="font-medium">{user?.siteName}</p>
            </div>
          </div>

          {/* ✅ Bouton de réinitialisation */}
          <div className="divider"></div>
          
          <div style={{
            background: '#FEF3C7',
            padding: 'var(--spacing-md)',
            borderRadius: 'var(--radius-md)',
            marginBottom: 'var(--spacing-md)'
          }}>
            <p style={{ fontSize: '0.875rem', color: '#92400E', marginBottom: 'var(--spacing-sm)' }}>
              <strong>⚠️ Zone de Danger</strong>
            </p>
            <p style={{ fontSize: '0.75rem', color: '#92400E' }}>
              Réinitialiser toutes les données (tickets, validations, statistiques)
            </p>
          </div>

          <Button
            variant="danger"
            onClick={handleReset}
            icon={<RotateCcw size={20} />}
            style={{ width: '100%' }}
          >
            Réinitialiser les Données
          </Button>
        </div>
      </div>
    </Layout>
  );
}
