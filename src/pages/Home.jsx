import { useState, useEffect } from 'react';
import { Users, CheckCircle, Clock, TrendingUp } from 'lucide-react';
import Layout from '../components/layout/Layout';
import StatsCard from '../components/dashboard/StatsCard';
import AlertBanner from '../components/dashboard/AlertBanner';
import QuickActions from '../components/dashboard/QuickActions';
import Loader from '../components/common/Loader';
import statsService from '../services/statsService';

export default function Home() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();

    // ✅ Rafraîchir automatiquement toutes les 3 secondes
    const interval = setInterval(loadStats, 3000);
    
    return () => clearInterval(interval);
  }, []);

  const loadStats = async () => {
    try {
      const data = await statsService.getStats();
      setStats(data);
      
      console.log('🔄 Stats rechargées:', data);
    } catch (error) {
      console.error('❌ Erreur chargement stats:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Layout title="Dashboard">
        <div style={{ 
          display: 'flex', 
          justifyContent: 'center', 
          alignItems: 'center', 
          minHeight: '50vh' 
        }}>
          <Loader size="lg" text="Chargement des statistiques..." />
        </div>
      </Layout>
    );
  }

  return (
    <Layout title="Dashboard">
      {/* Alert Banner si capacité élevée */}
      {stats.occupancyRate > 80 && (
        <AlertBanner 
          type="warning" 
          message={`Attention: ${stats.occupancyRate.toFixed(0)}% de capacité atteinte`}
        />
      )}

      {/* Statistiques du Jour */}
      <div>
        <h2 style={{ 
          fontSize: '1.5rem', 
          fontWeight: 700, 
          marginBottom: 'var(--spacing-lg)' 
        }}>
          Statistiques du Jour
        </h2>
        
        <div className="stats-grid">
          <StatsCard
            icon={<Users />}
            title="Sur Site"
            value={stats.onSite || 0}
            subtitle={`/ ${stats.maxCapacity} max`}
            color="#FF8C42"
          />
          
          <StatsCard
            icon={<Clock />}
            title="En Attente"
            value={stats.pending || stats.maxCapacity}
            subtitle="places restantes"
            color="#F59E0B"
          />
          
          <StatsCard
            icon={<CheckCircle />}
            title="Tickets Validés"
            value={stats.validated || 0}
            subtitle="aujourd'hui"
            color="#4CAF50"
          />
          
          <StatsCard
            icon={<TrendingUp />}
            title="Revenus"
            value={`${(stats.revenue || 0).toLocaleString()} FCFA`}
            subtitle="aujourd'hui"
            color="#8B5CF6"
          />
        </div>
      </div>

      {/* Actions Rapides */}
      <h2 style={{ 
        fontSize: '1.5rem', 
        fontWeight: 700, 
        marginTop: 'var(--spacing-xl)',
        marginBottom: 'var(--spacing-lg)' 
      }}>
        Actions Rapides
      </h2>
      <QuickActions />
    </Layout>
  );
}
