import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { QrCode } from 'lucide-react';
import Layout from '../components/layout/Layout';
import QRScanner from '../components/qr-scanner/QRScanner';
import ScanResult from '../components/qr-scanner/ScanResult';
import Button from '../components/common/Button';
import ticketService from '../services/ticketService';
import statsService from '../services/statsService';
import { useToast } from '../hooks/useToast';
import { ROUTES } from '../config/routes';

export default function Scanner() {
  const [showScanner, setShowScanner] = useState(false);
  const [scanResult, setScanResult] = useState(null);
  const [processing, setProcessing] = useState(false);
  const toast = useToast();
  const navigate = useNavigate();

  const handleStartScan = () => {
    setShowScanner(true);
    setScanResult(null);
    setProcessing(false);
  };

const handleScan = async (qrCode) => {
  if (processing) {
    return;
  }

  setProcessing(true);
  
  try {
    // ✅ Valider le ticket via l'API
    const result = await ticketService.validateTicket(qrCode);
    
    // ✅ Fermer le scanner
    setShowScanner(false);
    
    // ✅ Petit délai pour la transition
    setTimeout(() => {
      setScanResult(result);
      
      // ✅ Si succès, mettre à jour les stats avec TOUTES les données
      if (result.success) {
        // ✅ IMPORTANT : Passer l'objet ticket complet
        statsService.incrementVisitors(
          result.peopleCount,
          result.revenue,
          result.ticket // ✅ Passer tout l'objet ticket
        );
        
        const peopleMsg = result.peopleCount > 1 
          ? `${result.peopleCount} personnes` 
          : '1 personne';
        
        toast(`✅ Entrée validée pour ${peopleMsg}`, 'success');
      } else {
        toast(`⚠️ ${result.message}`, 'warning');
      }
    }, 300);
      
    } catch (error) {
      console.error('❌ Erreur validation:', error);
      
      // ✅ Fermer le scanner
      setShowScanner(false);
      
      // ✅ Message d'erreur personnalisé
      let errorMessage = error.message || 'Erreur de validation';
      
      if (errorMessage.includes('Failed to fetch') || errorMessage.includes('load failed')) {
        errorMessage = 'Impossible de se connecter au serveur. Vérifiez votre connexion internet.';
      } else if (errorMessage.includes('NetworkError') || errorMessage.includes('network')) {
        errorMessage = 'Erreur réseau. Vérifiez que le serveur est accessible.';
      } else if (errorMessage.includes('timeout') || errorMessage.includes('expiré')) {
        errorMessage = 'La requête a expiré. Réessayez.';
      }
      
      toast(`❌ ${errorMessage}`, 'error');
      
      // ✅ Afficher le résultat d'erreur après un délai
      setTimeout(() => {
        setScanResult({
          success: false,
          message: errorMessage,
          ticket: null,
          error: true
        });
      }, 300);
      
    } finally {
      setProcessing(false);
    }
  };

  const handleCancel = () => {
    setShowScanner(false);
    setProcessing(false);
    setScanResult(null);
    navigate(ROUTES.HOME);
  };

  const handleCloseResult = () => {
    setScanResult(null);
    setProcessing(false);
  };

  const handleRetry = () => {
    setScanResult(null);
    setProcessing(false);
    setShowScanner(true);
  };

  const currentSite = statsService.getCurrentSite();

  return (
    <Layout title="Scanner QR Code">
      {/* ✅ Écran d'accueil */}
      {!showScanner && !scanResult && (
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '60vh',
          textAlign: 'center',
          padding: 'var(--spacing-md)'
        }}>
          <div style={{
            width: '120px',
            height: '120px',
            background: 'linear-gradient(135deg, #4CAF50, #66BB6A)',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            marginBottom: 'var(--spacing-xl)',
            boxShadow: '0 8px 24px rgba(76, 175, 80, 0.3)'
          }}>
            <QrCode size={60} />
          </div>

          <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: 'var(--spacing-md)' }}>
            Scanner un Ticket
          </h2>
          
          <div style={{
            background: 'linear-gradient(135deg, #DBEAFE, #BFDBFE)',
            color: '#1E40AF',
            padding: 'var(--spacing-md)',
            borderRadius: 'var(--radius-lg)',
            marginBottom: 'var(--spacing-md)',
            fontSize: '0.875rem',
            fontWeight: 600,
            boxShadow: '0 4px 12px rgba(59, 130, 246, 0.2)'
          }}>
            📍 {currentSite.name} • Capacité: {currentSite.maxCapacity} personnes/jour
          </div>
          
          <p style={{ 
            color: 'var(--color-gray-600)', 
            marginBottom: 'var(--spacing-xl)',
            maxWidth: '400px',
            lineHeight: 1.6
          }}>
            Scannez le QR code présent sur le ticket du visiteur pour valider son entrée
          </p>

          <Button
            variant="primary"
            onClick={handleStartScan}
            icon={<QrCode size={20} />}
            style={{ 
              minWidth: '220px',
              padding: '1rem 2rem',
              fontSize: '1.125rem',
              background: 'linear-gradient(135deg, #4CAF50, #66BB6A)',
              boxShadow: '0 4px 12px rgba(76, 175, 80, 0.3)'
            }}
          >
            Démarrer le Scan
          </Button>

          <div className="card" style={{ 
            marginTop: 'var(--spacing-xl)',
            maxWidth: '500px',
            textAlign: 'left',
            width: '100%'
          }}>
            <div className="card-header">
              <h3 className="card-title">📋 Instructions</h3>
            </div>
            <div className="card-body">
              <ul style={{ 
                listStyle: 'none', 
                padding: 0,
                display: 'flex',
                flexDirection: 'column',
                gap: 'var(--spacing-md)'
              }}>
                <li style={{ display: 'flex', gap: 'var(--spacing-md)', alignItems: 'flex-start' }}>
                  <span style={{ fontSize: '1.25rem' }}>1️⃣</span>
                  <span>Demandez au visiteur de présenter son ticket</span>
                </li>
                <li style={{ display: 'flex', gap: 'var(--spacing-md)', alignItems: 'flex-start' }}>
                  <span style={{ fontSize: '1.25rem' }}>2️⃣</span>
                  <span>Placez le QR code dans le cadre de scan</span>
                </li>
                <li style={{ display: 'flex', gap: 'var(--spacing-md)', alignItems: 'flex-start' }}>
                  <span style={{ fontSize: '1.25rem' }}>3️⃣</span>
                  <span>La validation se fait automatiquement</span>
                </li>
                <li style={{ display: 'flex', gap: 'var(--spacing-md)', alignItems: 'flex-start' }}>
                  <span style={{ fontSize: '1.25rem' }}>4️⃣</span>
                  <span>Le système enregistre automatiquement les entrées et revenus</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* ✅ Scanner actif */}
      {showScanner && (
        <QRScanner
          onScan={handleScan}
          onCancel={handleCancel}
        />
      )}

      {/* ✅ Résultat du scan */}
      {scanResult && (
        <ScanResult
          result={scanResult}
          onClose={handleCloseResult}
          onRetry={handleRetry}
        />
      )}
    </Layout>
  );
}
