import { useEffect, useState } from 'react';
import { X, Camera } from 'lucide-react';
import { useScanner } from '../../hooks/useScanner';
import ScannerOverlay from './ScannerOverlay';
import Button from '../common/Button';

export default function QRScanner({ onScan, onCancel }) {
  const [processing, setProcessing] = useState(false);
  const [lastScanned, setLastScanned] = useState(null);

  const { startScanning, stopScanning, isScanning, error } = useScanner(
    (decodedText) => {
      // ✅ Éviter les scans multiples
      if (processing || decodedText === lastScanned) {
        return;
      }

      console.log('📸 QR Code scanné:', decodedText);
      
      setProcessing(true);
      setLastScanned(decodedText);

      // ✅ Extraire la référence
      const reference = extractReference(decodedText);
      console.log('🔍 Référence extraite:', reference);

      // Appeler la fonction de validation
      onScan(reference);

      // Réinitialiser après 2 secondes
      setTimeout(() => {
        setProcessing(false);
        setLastScanned(null);
      }, 2000);
    },
    null
  );

  /**
   * ✅ Extraire la référence du QR code
   */
  const extractReference = (scannedText) => {
    try {
      // ✅ Si c'est un JSON, parser et extraire "ref"
      const parsed = JSON.parse(scannedText);
      
      if (parsed.ref) {
        console.log('✅ Référence extraite du JSON:', parsed.ref);
        return parsed.ref;
      }
      
      // Si pas de champ "ref", chercher "reference"
      if (parsed.reference) {
        console.log('✅ Référence extraite du JSON:', parsed.reference);
        return parsed.reference;
      }
      
      console.log('⚠️ Pas de champ "ref" ou "reference" dans le JSON');
      return scannedText;
      
    } catch (e) {
      // Pas un JSON, continuer avec l'ancienne logique
      console.log('Pas un JSON, traitement normal');
      
      // Si c'est déjà une référence directe (BINI-XXXXXXXX)
      if (scannedText.startsWith('BINI-')) {
        return scannedText;
      }

      // Si c'est une URL avec paramètre
      try {
        const url = new URL(scannedText);
        const params = new URLSearchParams(url.search);
        return params.get('reference') || params.get('ref') || scannedText;
      } catch {
        // Pas une URL, retourner tel quel
        return scannedText;
      }
    }
  };

  useEffect(() => {
    // Démarrer le scan au montage
    startScanning('qr-reader');

    // Arrêter au démontage
    return () => {
      stopScanning();
    };
  }, []);

  const handleCancel = async () => {
    await stopScanning();
    onCancel();
  };

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      background: 'black',
      zIndex: 50,
      display: 'flex',
      flexDirection: 'column'
    }}>
      {/* Header */}
      <div style={{
        padding: 'var(--spacing-md)',
        background: 'rgba(0, 0, 0, 0.8)',
        color: 'white',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Camera size={24} />
          <span style={{ fontWeight: 600 }}>
            {processing ? 'Validation en cours...' : 'Scanner QR Code'}
          </span>
        </div>
        <button
          onClick={handleCancel}
          disabled={processing}
          style={{
            background: 'none',
            border: 'none',
            color: 'white',
            cursor: processing ? 'not-allowed' : 'pointer',
            padding: '0.5rem',
            display: 'flex',
            alignItems: 'center',
            opacity: processing ? 0.5 : 1
          }}
        >
          <X size={24} />
        </button>
      </div>

      {/* Zone de scan */}
      <div style={{ 
        flex: 1, 
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        {/* Scanner HTML5 */}
        <div 
          id="qr-reader" 
          style={{ 
            width: '100%',
            maxWidth: '500px',
            opacity: processing ? 0.5 : 1,
            transition: 'opacity 0.3s'
          }}
        />

        {/* Overlay avec cadre */}
        {isScanning && !processing && <ScannerOverlay />}

        {/* Processing overlay */}
        {processing && (
          <div style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            background: 'rgba(76, 175, 80, 0.95)',
            color: 'white',
            padding: 'var(--spacing-lg)',
            borderRadius: 'var(--radius-lg)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 'var(--spacing-md)',
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.5)'
          }}>
            <div style={{
              width: '40px',
              height: '40px',
              border: '4px solid rgba(255, 255, 255, 0.3)',
              borderTopColor: 'white',
              borderRadius: '50%',
              animation: 'spin 0.8s linear infinite'
            }} />
            <span style={{ fontSize: '1.125rem', fontWeight: 600 }}>
              Validation en cours...
            </span>
          </div>
        )}

        {/* Erreur */}
        {error && !processing && (
          <div style={{
            position: 'absolute',
            bottom: '20px',
            left: '50%',
            transform: 'translateX(-50%)',
            background: 'var(--color-danger)',
            color: 'white',
            padding: 'var(--spacing-md)',
            borderRadius: 'var(--radius-md)',
            maxWidth: '90%',
            textAlign: 'center',
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.3)'
          }}>
            {error}
          </div>
        )}
      </div>

      {/* Instructions */}
      <div style={{
        padding: 'var(--spacing-md)',
        background: 'rgba(0, 0, 0, 0.8)',
        color: 'white',
        textAlign: 'center'
      }}>
        <p style={{ fontSize: '0.875rem', opacity: 0.9, marginBottom: 'var(--spacing-md)' }}>
          {processing 
            ? 'Ne bougez pas...' 
            : 'Placez le QR code dans le cadre'}
        </p>

        <Button
          variant="secondary"
          onClick={handleCancel}
          disabled={processing}
          style={{ width: '100%', opacity: processing ? 0.5 : 1 }}
        >
          Annuler
        </Button>
      </div>

      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
