import { CheckCircle, XCircle, AlertCircle, Calendar, Clock, User, Users, MapPin, CreditCard, X, Phone, Mail, Globe, Tag } from 'lucide-react';
import Button from '../common/Button';

export default function ScanResult({ result, onClose, onRetry }) {
  const { success, message, ticket, alreadyValidated, scannedAt } = result;

  // ✅ Couleurs selon le statut
  const statusConfig = {
    success: {
      gradient: 'linear-gradient(135deg, #10B981, #34D399)',
      icon: CheckCircle,
      iconColor: '#10B981',
      bgLight: '#D1FAE5',
      title: '✅ Ticket Validé',
      titleColor: '#065F46'
    },
    alreadyValidated: {
      gradient: 'linear-gradient(135deg, #F59E0B, #FBBF24)',
      icon: AlertCircle,
      iconColor: '#F59E0B',
      bgLight: '#FEF3C7',
      title: '⚠️ Déjà Validé',
      titleColor: '#92400E'
    },
    error: {
      gradient: 'linear-gradient(135deg, #EF4444, #F87171)',
      icon: XCircle,
      iconColor: '#EF4444',
      bgLight: '#FEE2E2',
      title: '❌ Échec',
      titleColor: '#991B1B'
    }
  };

  const status = success ? 'success' : (alreadyValidated ? 'alreadyValidated' : 'error');
  const config = statusConfig[status];
  const Icon = config.icon;

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      background: 'rgba(0, 0, 0, 0.5)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 100,
      padding: 'var(--spacing-md)',
      animation: 'fadeIn 0.3s ease-out',
      overflow: 'auto'
    }}>
      <div style={{
        background: 'white',
        borderRadius: 'var(--radius-xl)',
        maxWidth: '600px',
        width: '100%',
        maxHeight: '95vh',
        overflow: 'auto',
        boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)',
        animation: 'slideUp 0.3s ease-out',
        margin: 'auto'
      }}>
        {/* ✅ Header avec gradient */}
        <div style={{
          background: config.gradient,
          padding: 'var(--spacing-xl)',
          borderTopLeftRadius: 'var(--radius-xl)',
          borderTopRightRadius: 'var(--radius-xl)',
          color: 'white',
          position: 'relative'
        }}>
          <button
            onClick={onClose}
            style={{
              position: 'absolute',
              top: 'var(--spacing-md)',
              right: 'var(--spacing-md)',
              background: 'rgba(255, 255, 255, 0.2)',
              border: 'none',
              borderRadius: '50%',
              width: '36px',
              height: '36px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: 'white',
              transition: 'background 0.2s'
            }}
            onMouseOver={(e) => e.target.style.background = 'rgba(255, 255, 255, 0.3)'}
            onMouseOut={(e) => e.target.style.background = 'rgba(255, 255, 255, 0.2)'}
          >
            <X size={20} />
          </button>

          <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 'var(--spacing-md)'
          }}>
            <div style={{
              width: '80px',
              height: '80px',
              background: 'rgba(255, 255, 255, 0.2)',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              animation: 'pulse 2s ease-in-out infinite'
            }}>
              <Icon size={48} strokeWidth={2.5} />
            </div>
            <h2 style={{
              fontSize: '1.75rem',
              fontWeight: 700,
              margin: 0
            }}>
              {config.title}
            </h2>
            <p style={{
              fontSize: '1.0625rem',
              opacity: 0.95,
              textAlign: 'center',
              margin: 0,
              maxWidth: '400px'
            }}>
              {message}
            </p>
          </div>
        </div>

        {/* ✅ Informations du ticket (si disponible) */}
        {ticket && (
          <div style={{ padding: 'var(--spacing-xl)' }}>
            {/* QR Code Reference */}
            <div style={{
              background: config.bgLight,
              padding: 'var(--spacing-lg)',
              borderRadius: 'var(--radius-lg)',
              marginBottom: 'var(--spacing-xl)',
              textAlign: 'center',
              border: `2px solid ${config.iconColor}20`
            }}>
              <div style={{
                fontSize: '0.75rem',
                color: config.titleColor,
                fontWeight: 600,
                marginBottom: '0.5rem',
                textTransform: 'uppercase',
                letterSpacing: '1px'
              }}>
                Référence
              </div>
              <div style={{
                fontSize: '1.5rem',
                fontWeight: 700,
                color: config.titleColor,
                fontFamily: 'monospace',
                letterSpacing: '3px'
              }}>
                {ticket.qrCode}
              </div>
            </div>

            {/* Section Visiteur */}
            <Section title="👤 Informations Visiteur">
              <InfoRow
                icon={<User size={20} />}
                label="Nom complet"
                value={ticket.visitorName}
              />

              {ticket.phone && (
                <InfoRow
                  icon={<Phone size={20} />}
                  label="Téléphone"
                  value={ticket.phone}
                />
              )}

              {ticket.visitorEmail && (
                <InfoRow
                  icon={<Mail size={20} />}
                  label="Email"
                  value={ticket.visitorEmail}
                />
              )}

              {ticket.country && (
                <InfoRow
                  icon={<Globe size={20} />}
                  label="Provenance"
                  value={`${ticket.city}, ${ticket.country}`}
                />
              )}
            </Section>

            {/* Section Réservation */}
            <Section title="🎫 Détails Réservation">
              <InfoRow
                icon={<Users size={20} />}
                label="Nombre de personnes"
                value={`${ticket.groupSize} personne${ticket.groupSize > 1 ? 's' : ''}`}
              />

              <InfoRow
                icon={<Calendar size={20} />}
                label="Date de visite"
                value={new Date(ticket.visitDate).toLocaleDateString('fr-FR', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              />

              {ticket.visitTime && (
                <InfoRow
                  icon={<Clock size={20} />}
                  label="Heure d'arrivée"
                  value={ticket.visitTime}
                />
              )}

              <InfoRow
                icon={<Tag size={20} />}
                label="Statut réservation"
                value={ticket.bookingStatus === 'pending' ? '⏳ En attente' : '✅ Confirmée'}
                valueStyle={{
                  color: ticket.bookingStatus === 'pending' ? '#F59E0B' : '#10B981',
                  fontWeight: 600
                }}
              />
            </Section>

            {/* Section Site */}
            <Section title="📍 Site Touristique">
              <InfoRow
                icon={<MapPin size={20} />}
                label="Nom du site"
                value={ticket.site?.name || 'Non spécifié'}
                valueStyle={{ fontWeight: 700, color: '#059669' }}
              />

              {ticket.site?.location && (
                <InfoRow
                  icon={<Globe size={20} />}
                  label="Localisation"
                  value={ticket.site.location}
                />
              )}

              {ticket.site?.openHours && (
                <InfoRow
                  icon={<Clock size={20} />}
                  label="Horaires d'ouverture"
                  value={ticket.site.openHours}
                />
              )}

              {/* Activités */}
              {ticket.site?.activities && ticket.site.activities.length > 0 && (
                <div style={{
                  marginTop: 'var(--spacing-md)',
                  padding: 'var(--spacing-md)',
                  background: '#F0FDF4',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid #BBF7D0'
                }}>
                  <div style={{
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    color: '#166534',
                    marginBottom: 'var(--spacing-sm)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px'
                  }}>
                    🎯 Activités incluses
                  </div>
                  {ticket.site.activities.map((activity, index) => (
                    <div key={index} style={{
                      fontSize: '0.875rem',
                      color: '#166534',
                      padding: '0.25rem 0'
                    }}>
                      • {activity.name} ({activity.duration})
                    </div>
                  ))}
                </div>
              )}
            </Section>

            {/* Section Paiement */}
            <Section title="💳 Paiement">
              <InfoRow
                icon={<CreditCard size={20} />}
                label="Montant total"
                value={`${ticket.price.toLocaleString('fr-FR')} ${ticket.currency || 'XOF'}`}
                valueStyle={{ fontWeight: 700, color: '#059669', fontSize: '1.25rem' }}
              />

              {ticket.paymentProvider && (
                <InfoRow
                  icon={<CreditCard size={20} />}
                  label="Moyen de paiement"
                  value={`${ticket.paymentProvider} (${ticket.paymentMethod})`}
                />
              )}

              {ticket.paymentMobile && (
                <InfoRow
                  icon={<Phone size={20} />}
                  label="Numéro mobile"
                  value={ticket.paymentMobile}
                />
              )}

              <InfoRow
                icon={<Tag size={20} />}
                label="Statut paiement"
                value={ticket.paymentStatus === 'pending' ? '⏳ En attente' : '✅ Payé'}
                valueStyle={{
                  color: ticket.paymentStatus === 'pending' ? '#F59E0B' : '#10B981',
                  fontWeight: 600
                }}
              />
            </Section>

            {/* Date de validation (si déjà validé) */}
            {alreadyValidated && ticket.validatedAt && (
              <div style={{
                marginTop: 'var(--spacing-lg)',
                padding: 'var(--spacing-lg)',
                background: '#FEF3C7',
                borderRadius: 'var(--radius-lg)',
                borderLeft: '4px solid #F59E0B'
              }}>
                <div style={{ 
                  fontSize: '0.875rem', 
                  color: '#92400E', 
                  fontWeight: 700,
                  marginBottom: '0.25rem'
                }}>
                  ⚠️ Déjà validé précédemment
                </div>
                <div style={{ fontSize: '0.875rem', color: '#92400E' }}>
                  Date : {new Date(ticket.validatedAt).toLocaleString('fr-FR', {
                    day: '2-digit',
                    month: 'long',
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ✅ Actions */}
        <div style={{
          padding: 'var(--spacing-lg)',
          borderTop: '2px solid var(--color-gray-200)',
          display: 'flex',
          gap: 'var(--spacing-md)',
          background: '#F9FAFB'
        }}>
          {success || alreadyValidated ? (
            <>
              <Button
                variant="primary"
                onClick={onRetry}
                style={{ flex: 1, padding: '0.875rem' }}
              >
                Scanner un autre ticket
              </Button>
              <Button
                variant="secondary"
                onClick={onClose}
                style={{ flex: 1, padding: '0.875rem' }}
              >
                Terminer
              </Button>
            </>
          ) : (
            <>
              <Button
                variant="primary"
                onClick={onRetry}
                style={{ flex: 1, padding: '0.875rem' }}
              >
                Réessayer
              </Button>
              <Button
                variant="secondary"
                onClick={onClose}
                style={{ flex: 1, padding: '0.875rem' }}
              >
                Annuler
              </Button>
            </>
          )}
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
      `}</style>
    </div>
  );
}

// ✅ Composant Section
function Section({ title, children }) {
  return (
    <div style={{ marginBottom: 'var(--spacing-xl)' }}>
      <h3 style={{
        fontSize: '1rem',
        fontWeight: 700,
        color: '#111827',
        marginBottom: 'var(--spacing-md)',
        paddingBottom: 'var(--spacing-sm)',
        borderBottom: '2px solid #E5E7EB'
      }}>
        {title}
      </h3>
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--spacing-sm)'
      }}>
        {children}
      </div>
    </div>
  );
}

// ✅ Composant pour une ligne d'information
function InfoRow({ icon, label, value, valueStyle = {} }) {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'flex-start',
      gap: 'var(--spacing-md)',
      padding: 'var(--spacing-md)',
      borderRadius: 'var(--radius-md)',
      background: '#F9FAFB',
      border: '1px solid #F3F4F6'
    }}>
      <div style={{ color: '#6B7280', marginTop: '2px', flexShrink: 0 }}>
        {icon}
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{
          fontSize: '0.75rem',
          color: '#6B7280',
          fontWeight: 600,
          textTransform: 'uppercase',
          letterSpacing: '0.5px',
          marginBottom: '4px'
        }}>
          {label}
        </div>
        <div style={{
          fontSize: '0.9375rem',
          color: '#111827',
          fontWeight: 500,
          wordBreak: 'break-word',
          ...valueStyle
        }}>
          {value}
        </div>
      </div>
    </div>
  );
}
