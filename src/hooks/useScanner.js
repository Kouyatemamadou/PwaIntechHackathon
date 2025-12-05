import { useState, useEffect } from 'react';
import { Html5Qrcode } from 'html5-qrcode';

export function useScanner(onScanSuccess, onScanError) {
  const [scanner, setScanner] = useState(null);
  const [isScanning, setIsScanning] = useState(false);
  const [error, setError] = useState(null);
  const [permissionGranted, setPermissionGranted] = useState(false);
  const [permissionDenied, setPermissionDenied] = useState(false);

  const requestCameraPermission = async () => {
    try {
      setError(null);
      setPermissionDenied(false);

      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: "environment" } 
      });
      
      stream.getTracks().forEach(track => track.stop());
      
      setPermissionGranted(true);
      return true;
    } catch (err) {
      console.error('Erreur permission caméra:', err);
      
      if (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError') {
        setPermissionDenied(true);
        setError('Permission caméra refusée. Veuillez autoriser l\'accès dans les paramètres de votre navigateur.');
      } else if (err.name === 'NotFoundError') {
        setError('Aucune caméra détectée sur cet appareil.');
      } else if (err.name === 'NotReadableError') {
        setError('La caméra est déjà utilisée par une autre application.');
      } else {
        setError('Impossible d\'accéder à la caméra. Vérifiez les permissions.');
      }
      
      return false;
    }
  };

  const startScanning = async (elementId) => {
    try {
      setError(null);
      
      const hasPermission = await requestCameraPermission();
      if (!hasPermission) {
        return;
      }

      const html5QrCode = new Html5Qrcode(elementId);
      
      // ✅ Configuration FIXE pour éviter l'agrandissement
      const config = {
        fps: 10,
        qrbox: 250, // ✅ Nombre fixe au lieu d'objet
        aspectRatio: 1.0,
        disableFlip: false,
        showTorchButtonIfSupported: true,
        // ✅ Empêcher le redimensionnement automatique
        videoConstraints: {
          facingMode: "environment",
          width: { ideal: 1280 },
          height: { ideal: 720 }
        }
      };

      await html5QrCode.start(
        { facingMode: "environment" },
        config,
        (decodedText) => {
          onScanSuccess(decodedText);
        },
        (errorMessage) => {
          if (onScanError) {
            onScanError(errorMessage);
          }
        }
      );

      setScanner(html5QrCode);
      setIsScanning(true);
    } catch (err) {
      console.error('Erreur démarrage scanner:', err);
      setError('Erreur lors du démarrage du scanner. Réessayez.');
    }
  };

  const stopScanning = async () => {
    if (scanner && isScanning) {
      try {
        await scanner.stop();
        scanner.clear();
        setIsScanning(false);
        setScanner(null);
      } catch (err) {
        console.error('Erreur arrêt scanner:', err);
      }
    }
  };

  useEffect(() => {
    return () => {
      if (scanner) {
        scanner.stop().catch(console.error);
      }
    };
  }, [scanner]);

  return {
    startScanning,
    stopScanning,
    isScanning,
    error,
    permissionGranted,
    permissionDenied,
    requestCameraPermission
  };
}
