import { useState, useEffect } from 'react';
import { MapPin, Phone, Mail, Clock, Users, Zap, Image as ImageIcon } from 'lucide-react';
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

  return (
    <Layout title="Mon Site">
      {/* Cover Image */}
      <div style={{
        width: '100%',
        height: '200px',
        borderRadius: 'var(--radius-lg)',
        backgroundImage: `url(${siteData.images.cover})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        marginBottom: 'var(--spacing-lg)',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to top, rgba(0,0,0,0.7), transparent)',
          display: 'flex',
          alignItems: 'flex-end',
          padding: 'var(--spacing-lg)'
        }}>
          <div>
            <h1 style={{ color: 'white', fontSize: '1.75rem', fontWeight: 700 }}>
              {siteData.name}
            </h1>
            <p style={{ color: 'white', fontSize: '0.875rem', opacity: 0.9 }}>
              {siteData.description}
            </p>
          </div>
        </div>
      </div>

      {/* Occupation & Météo */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
        gap: 'var(--spacing-md)',
        marginBottom: 'var(--spacing-lg)'
      }}>
        <div className="card" style={{ textAlign: 'center', padding: 'var(--spacing-md)' }}>
          <p className="text-sm text-gray-600">Occupation</p>
          <p style={{ 
            fontSize: '2rem', 
            fontWeight: 700, 
            color: occupancyRate > 90 ? '#EF4444' : occupancyRate > 70 ? '#F59E0B' : '#4CAF50'
          }}>
            {occupancyRate}%
          </p>
          <p className="text-xs text-gray-600">
            {siteData.capacity.currentVisitors}/{siteData.capacity.maxVisitorsPerDay}
          </p>
        </div>

        <div className="card" style={{ textAlign: 'center', padding: 'var(--spacing-md)' }}>
          <p className="text-sm text-gray-600">Météo</p>
          <p style={{ fontSize: '2rem' }}>
            {WEATHER_ICONS[siteData.weather.current]}
          </p>
          <p style={{ fontSize: '1.25rem', fontWeight: 600 }}>
            {siteData.weather.temperature}°C
          </p>
        </div>

        <div className="card" style={{ textAlign: 'center', padding: 'var(--spacing-md)' }}>
          <p className="text-sm text-gray-600">Statut</p>
          <p style={{ 
            fontSize: '1rem', 
            fontWeight: 600,
            color: siteData.status === 'open' ? '#4CAF50' : '#EF4444',
            marginTop: 'var(--spacing-sm)'
          }}>
            {siteData.status === 'open' ? '✅ Ouvert' : '🔒 Fermé'}
          </p>
        </div>
      </div>

      {/* Localisation */}
      <InfoCard title="Localisation" icon={MapPin} canEdit={isSupervisor}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-sm)' }}>
          <p style={{ fontWeight: 500 }}>{siteData.location.address}</p>
          <p className="text-sm text-gray-600">
            {siteData.location.city}, {siteData.location.region}
          </p>
          <p className="text-sm text-gray-600">
            📍 GPS: {siteData.location.gps.latitude}, {siteData.location.gps.longitude}
          </p>
        </div>
      </InfoCard>

      {/* Contact */}
      <InfoCard title="Contact" icon={Phone} canEdit={isSupervisor}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-sm)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Phone size={16} color="var(--color-gray-600)" />
            <a href={`tel:${siteData.contact.phone}`} style={{ color: '#FF8C42' }}>
              {siteData.contact.phone}
            </a>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Mail size={16} color="var(--color-gray-600)" />
            <a href={`mailto:${siteData.contact.email}`} style={{ color: '#FF8C42' }}>
              {siteData.contact.email}
            </a>
          </div>
        </div>
      </InfoCard>

      {/* Horaires */}
      <InfoCard title="Horaires d'ouverture" icon={Clock} canEdit={isSupervisor}>
        <ScheduleEditor
          schedule={siteData.schedule}
          onUpdate={handleScheduleUpdate}
          readOnly={!isSupervisor}
        />
      </InfoCard>

      {/* Capacité */}
      <InfoCard title="Capacité" icon={Users} canEdit={isSupervisor}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-md)' }}>
          <div>
            <p className="text-sm text-gray-600">Max par jour</p>
            <p style={{ fontSize: '1.5rem', fontWeight: 700, color: '#FF8C42' }}>
              {siteData.capacity.maxVisitorsPerDay} personnes
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Max par créneau</p>
            <p style={{ fontSize: '1.5rem', fontWeight: 700, color: '#4CAF50' }}>
              {siteData.capacity.maxVisitorsPerSlot} personnes
            </p>
          </div>
        </div>
      </InfoCard>

      {/* Infrastructure */}
      <InfoCard title="Infrastructure" icon={Zap}>
        <div style={{ marginBottom: 'var(--spacing-md)' }}>
          <p style={{ fontWeight: 600, marginBottom: 'var(--spacing-sm)' }}>Installations</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            {siteData.infrastructure.facilities.map((facility, index) => (
              <span
                key={index}
                style={{
                  background: '#FF8C42' + '20',
                  color: '#FF8C42',
                  padding: '0.25rem 0.75rem',
                  borderRadius: '12px',
                  fontSize: '0.75rem'
                }}
              >
                {facility}
              </span>
            ))}
          </div>
        </div>

        <div>
          <p style={{ fontWeight: 600, marginBottom: 'var(--spacing-sm)' }}>Équipements</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            {siteData.infrastructure.equipment.map((item, index) => (
              <span
                key={index}
                style={{
                  background: '#4CAF50' + '20',
                  color: '#4CAF50',
                  padding: '0.25rem 0.75rem',
                  borderRadius: '12px',
                  fontSize: '0.75rem'
                }}
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </InfoCard>
    </Layout>
  );
}
