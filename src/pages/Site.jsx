import { useState, useEffect } from 'react';
import { MapPin, Phone, Mail, Clock, Users, Zap, TrendingUp, AlertCircle, CheckCircle } from 'lucide-react';
import Layout from '../components/layout/Layout';
import InfoCard from '../components/site/InfoCard';
import ScheduleEditor from '../components/site/ScheduleEditor';
import Loader from '../components/common/Loader';
import siteService from '../services/siteService';
import { useToast } from '../hooks/useToast';
import { useAuth } from '../context/AuthContext';
import { WEATHER_ICONS } from '../utils/mockSiteData';

export default function Site() {
  const [siteData, setSiteData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [occupancyRate, setOccupancyRate] = useState(0);
  const toast = useToast();
  const { user } = useAuth();

  const isSupervisor = user?.role === 'superviseur' || user?.role === 'admin';

  useEffect(() => {
    loadSiteData();
    
    // Rafraîchir toutes les 30 secondes
    const interval = setInterval(loadSiteData, 30000);
    return () => clearInterval(interval);
  }, []);

  const loadSiteData = async () => {
    try {
      const data = await siteService.getSiteInfo();
      const rate = await siteService.getOccupancyRate();
      setSiteData(data);
      setOccupancyRate(rate);
    } catch (error) {
      console.error('Erreur chargement site:', error);
      toast('Erreur lors du chargement', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleScheduleUpdate = async (day, newSchedule) => {
    try {
      await siteService.updateSchedule(day, newSchedule);
      toast('Horaires mis à jour', 'success');
      loadSiteData();
    } catch (error) {
      toast('Erreur lors de la mise à jour', 'error');
    }
  };

  if (loading) {
    return (
      <Layout title="Mon Site">
        <div style={{ 
          display: 'flex', 
          justifyContent: 'center', 
          alignItems: 'center', 
          minHeight: '50vh' 
        }}>
          <Loader size="lg" text="Chargement..." />
        </div>
      </Layout>
    );
  }

  // Déterminer la couleur selon l'occupation
  const getOccupancyColor = (rate) => {
    if (rate >= 90) return '#EF4444';
    if (rate >= 75) return '#F59E0B';
    if (rate >= 50) return '#FF8C42';
    return '#4CAF50';
  };

  const occupancyColor = getOccupancyColor(occupancyRate);

  return (
    <Layout title="Mon Site">
      {/* 🎨 Hero Section avec Image de Couverture */}
      <div style={{
        width: '100%',
        height: '240px',
        borderRadius: 'var(--radius-xl)',
        backgroundImage: `linear-gradient(135deg, rgba(43, 122, 11, 0.85), rgba(118, 192, 67, 0.85)), url(${siteData.images.cover})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        marginBottom: 'var(--spacing-xl)',
        position: 'relative',
        overflow: 'hidden',
        boxShadow: '0 10px 40px rgba(0, 0, 0, 0.15)'
      }}>
        {/* Overlay décoratif */}
        <div style={{
          position: 'absolute',
          top: '-50%',
          right: '-20%',
          width: '400px',
          height: '400px',
          background: 'rgba(255, 255, 255, 0.1)',
          borderRadius: '50%',
          filter: 'blur(60px)'
        }} />
        
        <div style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-end',
          padding: 'var(--spacing-xl)'
        }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 'var(--spacing-sm)',
            background: siteData.status === 'open' ? 'rgba(34, 197, 94, 0.2)' : 'rgba(239, 68, 68, 0.2)',
            backdropFilter: 'blur(10px)',
            padding: '0.5rem 1rem',
            borderRadius: '20px',
            marginBottom: 'var(--spacing-md)',
            alignSelf: 'flex-start',
            border: `1px solid ${siteData.status === 'open' ? 'rgba(34, 197, 94, 0.3)' : 'rgba(239, 68, 68, 0.3)'}`
          }}>
            {siteData.status === 'open' ? (
              <CheckCircle size={18} color="#22C55E" />
            ) : (
              <AlertCircle size={18} color="#EF4444" />
            )}
            <span style={{ 
              color: 'white', 
              fontSize: '0.875rem', 
              fontWeight: 600 
            }}>
              {siteData.status === 'open' ? 'Ouvert' : 'Fermé'}
            </span>
          </div>
          
          <h1 style={{ 
            color: 'white', 
            fontSize: '2rem', 
            fontWeight: 700,
            marginBottom: '0.5rem',
            textShadow: '0 2px 10px rgba(0, 0, 0, 0.3)'
          }}>
            {siteData.name}
          </h1>
          <p style={{ 
            color: 'white', 
            fontSize: '0.9375rem', 
            opacity: 0.95,
            maxWidth: '600px',
            textShadow: '0 1px 3px rgba(0, 0, 0, 0.3)'
          }}>
            {siteData.description}
          </p>
        </div>
      </div>

      {/* 📊 Statistiques Clés */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
        gap: 'var(--spacing-md)',
        marginBottom: 'var(--spacing-xl)'
      }}>
        {/* Occupation */}
        <div style={{
          background: 'white',
          borderRadius: 'var(--radius-lg)',
          padding: 'var(--spacing-lg)',
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
          border: '1px solid var(--color-gray-200)',
          position: 'relative',
          overflow: 'hidden',
          transition: 'transform 0.2s, box-shadow 0.2s',
          cursor: 'pointer'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'translateY(-4px)';
          e.currentTarget.style.boxShadow = '0 8px 24px rgba(0, 0, 0, 0.12)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.08)';
        }}
        >
          <div style={{
            position: 'absolute',
            top: '-20px',
            right: '-20px',
            width: '100px',
            height: '100px',
            background: `${occupancyColor}15`,
            borderRadius: '50%'
          }} />
          
          <div style={{ position: 'relative', zIndex: 1 }}>
            <div style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: 'var(--spacing-sm)',
              marginBottom: 'var(--spacing-md)'
            }}>
              <div style={{
                width: '40px',
                height: '40px',
                background: `${occupancyColor}20`,
                borderRadius: 'var(--radius-md)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <TrendingUp size={20} color={occupancyColor} />
              </div>
              <p style={{ 
                fontSize: '0.8125rem', 
                color: 'var(--color-gray-600)',
                fontWeight: 600,
                textTransform: 'uppercase',
                letterSpacing: '0.5px'
              }}>
                Occupation
              </p>
            </div>
            
            <p style={{ 
              fontSize: '2.5rem', 
              fontWeight: 700, 
              color: occupancyColor,
              lineHeight: 1,
              marginBottom: 'var(--spacing-sm)'
            }}>
              {occupancyRate}%
            </p>
            
            <div style={{
              width: '100%',
              height: '6px',
              background: 'var(--color-gray-200)',
              borderRadius: '3px',
              overflow: 'hidden',
              marginBottom: 'var(--spacing-sm)'
            }}>
              <div style={{
                width: `${occupancyRate}%`,
                height: '100%',
                background: occupancyColor,
                transition: 'width 0.5s ease'
              }} />
            </div>
            
            <p style={{ 
              fontSize: '0.8125rem', 
              color: 'var(--color-gray-600)'
            }}>
              {siteData.capacity.currentVisitors} / {siteData.capacity.maxVisitorsPerDay} visiteurs
            </p>
          </div>
        </div>

        {/* Météo */}
        <div style={{
          background: 'linear-gradient(135deg, #3B82F6, #60A5FA)',
          borderRadius: 'var(--radius-lg)',
          padding: 'var(--spacing-lg)',
          boxShadow: '0 2px 8px rgba(59, 130, 246, 0.3)',
          color: 'white',
          position: 'relative',
          overflow: 'hidden',
          transition: 'transform 0.2s, box-shadow 0.2s',
          cursor: 'pointer'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'translateY(-4px)';
          e.currentTarget.style.boxShadow = '0 8px 24px rgba(59, 130, 246, 0.4)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = '0 2px 8px rgba(59, 130, 246, 0.3)';
        }}
        >
          <div style={{
            position: 'absolute',
            top: '-30px',
            right: '-30px',
            width: '120px',
            height: '120px',
            background: 'rgba(255, 255, 255, 0.1)',
            borderRadius: '50%'
          }} />
          
          <div style={{ position: 'relative', zIndex: 1 }}>
            <p style={{ 
              fontSize: '0.8125rem', 
              opacity: 0.9,
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.5px',
              marginBottom: 'var(--spacing-md)'
            }}>
              Météo Actuelle
            </p>
            
            <div style={{ 
              fontSize: '4rem',
              lineHeight: 1,
              marginBottom: 'var(--spacing-sm)'
            }}>
              {WEATHER_ICONS[siteData.weather.current]}
            </div>
            
            <p style={{ 
              fontSize: '2rem', 
              fontWeight: 700,
              marginBottom: '0.25rem'
            }}>
              {siteData.weather.temperature}°C
            </p>
            
            <p style={{ 
              fontSize: '0.875rem', 
              opacity: 0.9,
              textTransform: 'capitalize'
            }}>
              {siteData.weather.current}
            </p>
          </div>
        </div>

        {/* Capacité Max */}
        <div style={{
          background: 'linear-gradient(135deg, #10B981, #34D399)',
          borderRadius: 'var(--radius-lg)',
          padding: 'var(--spacing-lg)',
          boxShadow: '0 2px 8px rgba(16, 185, 129, 0.3)',
          color: 'white',
          position: 'relative',
          overflow: 'hidden',
          transition: 'transform 0.2s, box-shadow 0.2s',
          cursor: 'pointer'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'translateY(-4px)';
          e.currentTarget.style.boxShadow = '0 8px 24px rgba(16, 185, 129, 0.4)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = '0 2px 8px rgba(16, 185, 129, 0.3)';
        }}
        >
          <div style={{
            position: 'absolute',
            bottom: '-30px',
            left: '-30px',
            width: '120px',
            height: '120px',
            background: 'rgba(255, 255, 255, 0.1)',
            borderRadius: '50%'
          }} />
          
          <div style={{ position: 'relative', zIndex: 1 }}>
            <div style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: 'var(--spacing-sm)',
              marginBottom: 'var(--spacing-md)'
            }}>
              <Users size={24} />
              <p style={{ 
                fontSize: '0.8125rem', 
                opacity: 0.9,
                fontWeight: 600,
                textTransform: 'uppercase',
                letterSpacing: '0.5px'
              }}>
                Capacité Max
              </p>
            </div>
            
            <p style={{ 
              fontSize: '2.5rem', 
              fontWeight: 700,
              lineHeight: 1,
              marginBottom: 'var(--spacing-sm)'
            }}>
              {siteData.capacity.maxVisitorsPerDay}
            </p>
            
            <p style={{ 
              fontSize: '0.875rem', 
              opacity: 0.9
            }}>
              visiteurs / jour
            </p>
            
            <div style={{
              marginTop: 'var(--spacing-md)',
              paddingTop: 'var(--spacing-sm)',
              borderTop: '1px solid rgba(255, 255, 255, 0.3)'
            }}>
              <p style={{ fontSize: '0.8125rem', opacity: 0.8 }}>
                Par créneau: {siteData.capacity.maxVisitorsPerSlot}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 📍 Localisation */}
      <InfoCard title="Localisation" icon={MapPin} canEdit={isSupervisor}>
        <div style={{
          background: 'linear-gradient(135deg, #F3F4F6, #E5E7EB)',
          padding: 'var(--spacing-lg)',
          borderRadius: 'var(--radius-md)',
          marginBottom: 'var(--spacing-md)'
        }}>
          <div style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: 'var(--spacing-md)',
            marginBottom: 'var(--spacing-md)'
          }}>
            <div style={{
              width: '48px',
              height: '48px',
              background: 'linear-gradient(135deg, #FF8C42, #FF9F1C)',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 4px 12px rgba(255, 140, 66, 0.3)'
            }}>
              <MapPin size={24} color="white" />
            </div>
            <div>
              <p style={{ 
                fontWeight: 600, 
                fontSize: '1.125rem',
                color: 'var(--color-gray-900)',
                marginBottom: '0.25rem'
              }}>
                {siteData.location.address}
              </p>
              <p style={{ 
                fontSize: '0.875rem', 
                color: 'var(--color-gray-600)'
              }}>
                {siteData.location.city}, {siteData.location.region}
              </p>
            </div>
          </div>
          
          <div style={{
            background: 'white',
            padding: 'var(--spacing-sm) var(--spacing-md)',
            borderRadius: 'var(--radius-sm)',
            display: 'inline-flex',
            alignItems: 'center',
            gap: 'var(--spacing-sm)',
            boxShadow: '0 2px 4px rgba(0, 0, 0, 0.05)'
          }}>
            <span style={{ fontSize: '1rem' }}>📍</span>
            <span style={{ 
              fontSize: '0.8125rem', 
              color: 'var(--color-gray-600)',
              fontFamily: 'monospace'
            }}>
              {siteData.location.gps.latitude}, {siteData.location.gps.longitude}
            </span>
          </div>
        </div>
      </InfoCard>

      {/* 📞 Contact */}
      <InfoCard title="Contact" icon={Phone} canEdit={isSupervisor}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-md)' }}>
          <a 
            href={`tel:${siteData.contact.phone}`}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 'var(--spacing-md)',
              padding: 'var(--spacing-md)',
              background: 'linear-gradient(135deg, #10B981, #34D399)',
              borderRadius: 'var(--radius-md)',
              color: 'white',
              textDecoration: 'none',
              transition: 'transform 0.2s',
              boxShadow: '0 2px 8px rgba(16, 185, 129, 0.3)'
            }}
            onMouseEnter={(e) => e.currentTarget.style.transform = 'translateX(4px)'}
            onMouseLeave={(e) => e.currentTarget.style.transform = 'translateX(0)'}
          >
            <div style={{
              width: '40px',
              height: '40px',
              background: 'rgba(255, 255, 255, 0.2)',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <Phone size={20} />
            </div>
            <div>
              <p style={{ fontSize: '0.75rem', opacity: 0.9, marginBottom: '0.25rem' }}>
                Téléphone
              </p>
              <p style={{ fontSize: '1.125rem', fontWeight: 600 }}>
                {siteData.contact.phone}
              </p>
            </div>
          </a>
          
          <a 
            href={`mailto:${siteData.contact.email}`}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 'var(--spacing-md)',
              padding: 'var(--spacing-md)',
              background: 'linear-gradient(135deg, #3B82F6, #60A5FA)',
              borderRadius: 'var(--radius-md)',
              color: 'white',
              textDecoration: 'none',
              transition: 'transform 0.2s',
              boxShadow: '0 2px 8px rgba(59, 130, 246, 0.3)'
            }}
            onMouseEnter={(e) => e.currentTarget.style.transform = 'translateX(4px)'}
            onMouseLeave={(e) => e.currentTarget.style.transform = 'translateX(0)'}
          >
            <div style={{
              width: '40px',
              height: '40px',
              background: 'rgba(255, 255, 255, 0.2)',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <Mail size={20} />
            </div>
            <div>
              <p style={{ fontSize: '0.75rem', opacity: 0.9, marginBottom: '0.25rem' }}>
                Email
              </p>
              <p style={{ fontSize: '0.9375rem', fontWeight: 600 }}>
                {siteData.contact.email}
              </p>
            </div>
          </a>
        </div>
      </InfoCard>

      {/* 🕐 Horaires */}
      <InfoCard title="Horaires d'ouverture" icon={Clock} canEdit={isSupervisor}>
        <ScheduleEditor
          schedule={siteData.schedule}
          onUpdate={handleScheduleUpdate}
          readOnly={!isSupervisor}
        />
      </InfoCard>

      {/* ⚡ Infrastructure */}
      <InfoCard title="Infrastructure & Équipements" icon={Zap}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-lg)' }}>
          {/* Installations */}
          <div>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: 'var(--spacing-sm)',
              marginBottom: 'var(--spacing-md)'
            }}>
              <div style={{
                width: '8px',
                height: '8px',
                background: '#FF8C42',
                borderRadius: '50%'
              }} />
              <p style={{ 
                fontWeight: 600, 
                fontSize: '1rem',
                color: 'var(--color-gray-900)'
              }}>
                Installations
              </p>
            </div>
            
            <div style={{ 
              display: 'flex', 
              flexWrap: 'wrap', 
              gap: 'var(--spacing-sm)' 
            }}>
              {siteData.infrastructure.facilities.map((facility, index) => (
                <span
                  key={index}
                  style={{
                    background: 'linear-gradient(135deg, #FF8C42, #FF9F1C)',
                    color: 'white',
                    padding: '0.5rem 1rem',
                    borderRadius: '20px',
                    fontSize: '0.8125rem',
                    fontWeight: 500,
                    boxShadow: '0 2px 6px rgba(255, 140, 66, 0.3)',
                    transition: 'transform 0.2s'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                  onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                >
                  {facility}
                </span>
              ))}
            </div>
          </div>

          {/* Équipements */}
          <div>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: 'var(--spacing-sm)',
              marginBottom: 'var(--spacing-md)'
            }}>
              <div style={{
                width: '8px',
                height: '8px',
                background: '#10B981',
                borderRadius: '50%'
              }} />
              <p style={{ 
                fontWeight: 600, 
                fontSize: '1rem',
                color: 'var(--color-gray-900)'
              }}>
                Équipements
              </p>
            </div>
            
            <div style={{ 
              display: 'flex', 
              flexWrap: 'wrap', 
              gap: 'var(--spacing-sm)' 
            }}>
              {siteData.infrastructure.equipment.map((item, index) => (
                <span
                  key={index}
                  style={{
                    background: 'linear-gradient(135deg, #10B981, #34D399)',
                    color: 'white',
                    padding: '0.5rem 1rem',
                    borderRadius: '20px',
                    fontSize: '0.8125rem',
                    fontWeight: 500,
                    boxShadow: '0 2px 6px rgba(16, 185, 129, 0.3)',
                    transition: 'transform 0.2s'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                  onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </InfoCard>
    </Layout>
  );
}
