import { useState } from 'react';
import { Download, Share2, DollarSign, Users, Star, TrendingUp, FileText } from 'lucide-react';
import Layout from '../components/layout/Layout';
import RevenueChart from '../components/reports/RevenueChart';
import VisitorsChart from '../components/reports/VisitorsChart';
import PaymentMethodsChart from '../components/reports/PaymentMethodsChart';
import CustomerOriginChart from '../components/reports/CustomerOriginChart';
import { generateReportPDF } from '../utils/generateReportPDF';
import { shareReportAsFile } from '../utils/shareReport';

export default function Reports() {
  const [period, setPeriod] = useState('month');
  const [isExporting, setIsExporting] = useState(false);
  const [isSharing, setIsSharing] = useState(false); // ✅ AJOUTÉ

  // Données dynamiques selon la période
  const getDataByPeriod = () => {
    const dataByPeriod = {
      week: {
        stats: {
          revenue: { value: '580K', change: '+12%', label: 'Revenue cette semaine' },
          visitors: { value: '294', change: '+5%', label: 'Visiteurs cette semaine' },
          satisfaction: { value: '4.7/5', change: '+0.2', label: 'Satisfaction client', reviews: 32 },
          avgVisitors: { value: '42', change: '+5%', label: 'Visiteurs/jour' }
        },
        revenue: [
          { month: 'Lun', value: 75000 },
          { month: 'Mar', value: 82000 },
          { month: 'Mer', value: 78000 },
          { month: 'Jeu', value: 95000 },
          { month: 'Ven', value: 88000 },
          { month: 'Sam', value: 105000 },
          { month: 'Dim', value: 97000 }
        ],
        visitors: [
          { day: 'Lun', value: 38 },
          { day: 'Mar', value: 42 },
          { day: 'Mer', value: 35 },
          { day: 'Jeu', value: 48 },
          { day: 'Ven', value: 52 },
          { day: 'Sam', value: 65 },
          { day: 'Dim', value: 58 }
        ]
      },
      month: {
        stats: {
          revenue: { value: '2.45M', change: '+15%', label: 'Revenue ce mois' },
          visitors: { value: '1,247', change: '+8%', label: 'Visiteurs ce mois' },
          satisfaction: { value: '4.8/5', change: '+0.3', label: 'Satisfaction client', reviews: 127 },
          avgVisitors: { value: '42', change: '+5%', label: 'Visiteurs/jour' }
        },
        revenue: [
          { month: 'Sem 1', value: 580000 },
          { month: 'Sem 2', value: 620000 },
          { month: 'Sem 3', value: 595000 },
          { month: 'Sem 4', value: 655000 }
        ],
        visitors: [
          { day: 'Sem 1', value: 285 },
          { day: 'Sem 2', value: 312 },
          { day: 'Sem 3', value: 298 },
          { day: 'Sem 4', value: 352 }
        ]
      },
      quarter: {
        stats: {
          revenue: { value: '7.2M', change: '+18%', label: 'Revenue ce trimestre' },
          visitors: { value: '3,845', change: '+12%', label: 'Visiteurs ce trimestre' },
          satisfaction: { value: '4.8/5', change: '+0.4', label: 'Satisfaction client', reviews: 385 },
          avgVisitors: { value: '43', change: '+8%', label: 'Visiteurs/jour' }
        },
        revenue: [
          { month: 'Mois 1', value: 2100000 },
          { month: 'Mois 2', value: 2450000 },
          { month: 'Mois 3', value: 2650000 }
        ],
        visitors: [
          { day: 'Mois 1', value: 1150 },
          { day: 'Mois 2', value: 1247 },
          { day: 'Mois 3', value: 1448 }
        ]
      },
      year: {
        stats: {
          revenue: { value: '28.5M', change: '+22%', label: 'Revenue cette année' },
          visitors: { value: '15,234', change: '+16%', label: 'Visiteurs cette année' },
          satisfaction: { value: '4.9/5', change: '+0.5', label: 'Satisfaction client', reviews: 1523 },
          avgVisitors: { value: '42', change: '+12%', label: 'Visiteurs/jour' }
        },
        revenue: [
          { month: 'Jan', value: 1900000 },
          { month: 'Fév', value: 2100000 },
          { month: 'Mar', value: 2500000 },
          { month: 'Avr', value: 2200000 },
          { month: 'Mai', value: 2700000 },
          { month: 'Juin', value: 2900000 },
          { month: 'Juil', value: 2600000 },
          { month: 'Août', value: 2400000 },
          { month: 'Sep', value: 2800000 },
          { month: 'Oct', value: 2300000 },
          { month: 'Nov', value: 2500000 },
          { month: 'Déc', value: 2700000 }
        ],
        visitors: [
          { day: 'Jan', value: 985 },
          { day: 'Fév', value: 1120 },
          { day: 'Mar', value: 1350 },
          { day: 'Avr', value: 1180 },
          { day: 'Mai', value: 1450 },
          { day: 'Juin', value: 1580 },
          { day: 'Juil', value: 1420 },
          { day: 'Août', value: 1280 },
          { day: 'Sep', value: 1520 },
          { day: 'Oct', value: 1250 },
          { day: 'Nov', value: 1380 },
          { day: 'Déc', value: 1470 }
        ]
      }
    };
    return dataByPeriod[period];
  };

  const currentData = getDataByPeriod();

  // Fonction Export PDF
  const handleExportPDF = async () => {
    setIsExporting(true);
    try {
      await generateReportPDF(period);
    } catch (error) {
      console.error(error);
    } finally {
      setIsExporting(false);
    }
  };

  // Fonction Partager
  const handleShare = async () => {
    setIsSharing(true);
    try {
      await shareReportAsFile(period);
    } catch (error) {
      console.error(error);
    } finally {
      setIsSharing(false);
    }
  };

  return (
    <Layout title="Rapports">
      {/* Header avec filtre période */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 'var(--spacing-lg)'
      }}>
        <div>
          <h2 style={{ fontSize: '1.75rem', fontWeight: 700, marginBottom: '0.25rem' }}>
            Rapports
          </h2>
          <p style={{ color: 'var(--color-gray-600)', fontSize: '0.875rem' }}>
            Analytiques et performances
          </p>
        </div>

        <select
          value={period}
          onChange={(e) => setPeriod(e.target.value)}
          className="form-select"
          style={{ 
            width: 'auto', 
            minWidth: '150px',
            fontWeight: 600,
            color: 'var(--color-primary)',
            cursor: 'pointer'
          }}
        >
          <option value="week">Cette semaine</option>
          <option value="month">Ce mois</option>
          <option value="quarter">Ce trimestre</option>
          <option value="year">Cette année</option>
        </select>
      </div>

      {/* ✅ WRAPPER AVEC ID POUR LA CAPTURE PDF */}
      <div id="report-content">
        {/* Stats Cards Grid 2x2 */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: 'var(--spacing-md)',
          marginBottom: 'var(--spacing-xl)'
        }}>
          {/* Revenue */}
          <div style={{
            background: 'linear-gradient(135deg, #4CAF50, #66BB6A)',
            borderRadius: 'var(--radius-lg)',
            padding: 'var(--spacing-lg)',
            color: 'white',
            position: 'relative',
            overflow: 'hidden'
          }}>
            <DollarSign size={28} style={{ marginBottom: '0.5rem', opacity: 0.9 }} />
            <p style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '0.25rem' }}>
              {currentData.stats.revenue.value}
            </p>
            <p style={{ fontSize: '0.875rem', opacity: 0.9, marginBottom: '0.5rem' }}>
              {currentData.stats.revenue.label}
            </p>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.25rem',
              fontSize: '0.8125rem'
            }}>
              <TrendingUp size={14} />
              <span>{currentData.stats.revenue.change} vs période précédente</span>
            </div>
            <div style={{
              position: 'absolute',
              top: '-20px',
              right: '-20px',
              width: '100px',
              height: '100px',
              borderRadius: '50%',
              background: 'rgba(255, 255, 255, 0.1)'
            }} />
          </div>

          {/* Visitors */}
          <div style={{
            background: 'linear-gradient(135deg, #FF8C42, #FFB574)',
            borderRadius: 'var(--radius-lg)',
            padding: 'var(--spacing-lg)',
            color: 'white',
            position: 'relative',
            overflow: 'hidden'
          }}>
            <Users size={28} style={{ marginBottom: '0.5rem', opacity: 0.9 }} />
            <p style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '0.25rem' }}>
              {currentData.stats.visitors.value}
            </p>
            <p style={{ fontSize: '0.875rem', opacity: 0.9, marginBottom: '0.5rem' }}>
              {currentData.stats.visitors.label}
            </p>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.25rem',
              fontSize: '0.8125rem'
            }}>
              <TrendingUp size={14} />
              <span>{currentData.stats.visitors.change} vs période précédente</span>
            </div>
            <div style={{
              position: 'absolute',
              top: '-20px',
              right: '-20px',
              width: '100px',
              height: '100px',
              borderRadius: '50%',
              background: 'rgba(255, 255, 255, 0.1)'
            }} />
          </div>

          {/* Satisfaction */}
          <div style={{
            background: 'linear-gradient(135deg, #8BC34A, #9CCC65)',
            borderRadius: 'var(--radius-lg)',
            padding: 'var(--spacing-lg)',
            color: 'white',
            position: 'relative',
            overflow: 'hidden'
          }}>
            <Star size={28} style={{ marginBottom: '0.5rem', opacity: 0.9 }} />
            <p style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '0.25rem' }}>
              {currentData.stats.satisfaction.value}
            </p>
            <p style={{ fontSize: '0.875rem', opacity: 0.9, marginBottom: '0.5rem' }}>
              {currentData.stats.satisfaction.label}
            </p>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              fontSize: '0.8125rem'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                <TrendingUp size={14} />
                <span>{currentData.stats.satisfaction.change} vs période précédente</span>
              </div>
              <span style={{
                background: 'rgba(255, 255, 255, 0.25)',
                padding: '0.25rem 0.5rem',
                borderRadius: '999px',
                fontSize: '0.75rem'
              }}>
                {currentData.stats.satisfaction.reviews} avis
              </span>
            </div>
            <div style={{
              position: 'absolute',
              top: '-20px',
              right: '-20px',
              width: '100px',
              height: '100px',
              borderRadius: '50%',
              background: 'rgba(255, 255, 255, 0.1)'
            }} />
          </div>

          {/* Avg Visitors */}
          <div className="card" style={{ 
            padding: 'var(--spacing-lg)',
            position: 'relative'
          }}>
            <span style={{
              position: 'absolute',
              top: '1rem',
              right: '1rem',
              background: 'var(--color-gray-100)',
              padding: '0.375rem 0.75rem',
              borderRadius: '999px',
              fontSize: '0.75rem',
              color: 'var(--color-gray-600)',
              fontWeight: 600
            }}>
              Moyenne
            </span>

            <Users size={28} color="var(--color-gray-600)" style={{ marginBottom: '0.5rem' }} />
            <p style={{ 
              fontSize: '2rem', 
              fontWeight: 700, 
              marginBottom: '0.25rem', 
              color: 'var(--color-gray-900)' 
            }}>
              {currentData.stats.avgVisitors.value}
            </p>
            <p style={{ 
              fontSize: '0.875rem', 
              color: 'var(--color-gray-600)', 
              marginBottom: '0.5rem' 
            }}>
              {currentData.stats.avgVisitors.label}
            </p>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.25rem',
              fontSize: '0.8125rem',
              color: '#4CAF50',
              fontWeight: 600
            }}>
              <TrendingUp size={14} />
              <span>{currentData.stats.avgVisitors.change} vs période précédente</span>
            </div>
          </div>
        </div>

        {/* Graphiques */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-lg)' }}>
          <RevenueChart data={currentData.revenue} period={period} />
          <VisitorsChart data={currentData.visitors} period={period} />

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: 'var(--spacing-lg)'
          }}>
            <PaymentMethodsChart />
            <CustomerOriginChart />
          </div>
        </div>
      </div>
      {/* ✅ FIN DU WRAPPER report-content */}

      {/* Export Buttons */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(2, 1fr)',
        gap: 'var(--spacing-md)',
        marginTop: 'var(--spacing-xl)',
        marginBottom: 'var(--spacing-lg)'
      }}>
        <button
          onClick={handleExportPDF}
          disabled={isExporting}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.5rem',
            padding: '1rem',
            background: isExporting ? 'var(--color-gray-300)' : 'linear-gradient(135deg, #4CAF50, #66BB6A)',
            color: 'white',
            border: 'none',
            borderRadius: 'var(--radius-lg)',
            fontSize: '1rem',
            fontWeight: 600,
            cursor: isExporting ? 'not-allowed' : 'pointer',
            transition: 'all 0.3s',
            boxShadow: '0 4px 12px rgba(76, 175, 80, 0.3)'
          }}
          onMouseEnter={(e) => {
            if (!isExporting) {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 6px 16px rgba(76, 175, 80, 0.4)';
            }
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = '0 4px 12px rgba(76, 175, 80, 0.3)';
          }}
        >
          {isExporting ? (
            <>
              <div style={{
                width: '18px',
                height: '18px',
                border: '3px solid white',
                borderTopColor: 'transparent',
                borderRadius: '50%',
                animation: 'spin 0.8s linear infinite'
              }} />
              Export en cours...
            </>
          ) : (
            <>
              <FileText size={20} />
              Exporter PDF
            </>
          )}
        </button>

        <button
          onClick={handleShare}
          disabled={isSharing}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.5rem',
            padding: '1rem',
            background: isSharing ? 'var(--color-gray-300)' : 'linear-gradient(135deg, #FF8C42, #FFB574)',
            color: 'white',
            border: 'none',
            borderRadius: 'var(--radius-lg)',
            fontSize: '1rem',
            fontWeight: 600,
            cursor: isSharing ? 'not-allowed' : 'pointer',
            transition: 'all 0.3s',
            boxShadow: '0 4px 12px rgba(255, 140, 66, 0.3)'
          }}
          onMouseEnter={(e) => {
            if (!isSharing) {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 6px 16px rgba(255, 140, 66, 0.4)';
            }
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = '0 4px 12px rgba(255, 140, 66, 0.3)';
          }}
        >
          {isSharing ? (
            <>
              <div style={{
                width: '18px',
                height: '18px',
                border: '3px solid white',
                borderTopColor: 'transparent',
                borderRadius: '50%',
                animation: 'spin 0.8s linear infinite'
              }} />
              Partage en cours...
            </>
          ) : (
            <>
              <Share2 size={20} />
              Partager le PDF
            </>
          )}
        </button>
      </div>

      {/* Animation CSS pour le spinner */}
      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </Layout>
  );
}
