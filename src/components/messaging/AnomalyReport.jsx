import { useState, useRef, useEffect } from 'react';
import { AlertTriangle, MapPin, Camera, X, Navigation } from 'lucide-react';
import { ANOMALY_TYPES } from '../../utils/constants';
import Button from '../common/Button';
import { useGeolocation } from '../../hooks/useGeolocation';

export default function AnomalyReport({ onSubmit, onCancel }) {
  const [formData, setFormData] = useState({
    type: 'technique',
    description: '',
    zone: '',
    priority: 'normal',
    photo: null,
    photoPreview: null,
    coordinates: null
  });

  const { location, loading: loadingLocation, error: locationError, getLocation } = useGeolocation();
  const fileInputRef = useRef(null);
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [showCamera, setShowCamera] = useState(false);
  const [stream, setStream] = useState(null);

  // ✅ CORRECTION ICI - useEffect au lieu de useState
  useEffect(() => {
    if (location) {
      setFormData(prev => ({
        ...prev,
        coordinates: location
      }));
    }
  }, [location]);

  // Démarrer la caméra
// Démarrer la caméra
const startCamera = async () => {
  try {
    // Arrêter d'abord tout stream existant
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
    }

    const mediaStream = await navigator.mediaDevices.getUserMedia({
      video: { 
        facingMode: 'environment',
        width: { ideal: 1280 },
        height: { ideal: 720 }
      },
      audio: false
    });
    
    setStream(mediaStream);
    setShowCamera(true);
    
    // Attendre que le composant soit monté avant d'attacher le stream
    setTimeout(() => {
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
        videoRef.current.play().catch(err => {
          console.error('Erreur lecture vidéo:', err);
        });
      }
    }, 100);
  } catch (err) {
    console.error('Erreur caméra:', err);
    let errorMsg = 'Impossible d\'accéder à la caméra';
    
    if (err.name === 'NotAllowedError') {
      errorMsg = 'Permission caméra refusée. Autorisez l\'accès dans les paramètres.';
    } else if (err.name === 'NotFoundError') {
      errorMsg = 'Aucune caméra détectée sur cet appareil.';
    } else if (err.name === 'NotReadableError') {
      errorMsg = 'La caméra est déjà utilisée par une autre application.';
    }
    
    alert(errorMsg);
  }
};


  // Arrêter la caméra
  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }
    setShowCamera(false);
  };

  // Prendre une photo
  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const canvas = canvasRef.current;
      const video = videoRef.current;
      
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      
      const ctx = canvas.getContext('2d');
      ctx.drawImage(video, 0, 0);
      
      canvas.toBlob((blob) => {
        const photoUrl = URL.createObjectURL(blob);
        setFormData({
          ...formData,
          photo: blob,
          photoPreview: photoUrl
        });
        stopCamera();
      }, 'image/jpeg', 0.8);
    }
  };

  // Sélectionner une photo depuis la galerie
  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith('image/')) {
      const photoUrl = URL.createObjectURL(file);
      setFormData({
        ...formData,
        photo: file,
        photoPreview: photoUrl
      });
    }
  };

  // Supprimer la photo
  const removePhoto = () => {
    if (formData.photoPreview) {
      URL.revokeObjectURL(formData.photoPreview);
    }
    setFormData({
      ...formData,
      photo: null,
      photoPreview: null
    });
  };

  // Obtenir la localisation
  const handleGetLocation = () => {
    getLocation();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const submissionData = {
      ...formData,
      coordinates: location || formData.coordinates
    };
    
    onSubmit(submissionData);
  };

  // Ajouter à la fin du composant, avant le return
useEffect(() => {
  return () => {
    // Nettoyage : arrêter la caméra au démontage
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
    }
  };
}, [stream]);


  return (
    <form onSubmit={handleSubmit}>
      {/* Type d'anomalie */}
      <div className="form-group">
        <label className="form-label">Type d'anomalie</label>
        <select
          value={formData.type}
          onChange={(e) => setFormData({...formData, type: e.target.value})}
          className="form-select"
          required
        >
          {Object.entries(ANOMALY_TYPES).map(([key, label]) => (
            <option key={key} value={key}>
              {label}
            </option>
          ))}
        </select>
      </div>

      {/* Zone avec GPS */}
      <div className="form-group">
        <label className="form-label">
          <MapPin size={16} style={{ verticalAlign: 'middle', marginRight: '0.25rem' }} />
          Zone
        </label>
        <input
          type="text"
          placeholder="Ex: Entrée Principale, Zone Lagune..."
          value={formData.zone}
          onChange={(e) => setFormData({...formData, zone: e.target.value})}
          className="form-input"
          required
        />
        
        {/* Bouton GPS */}
        <div style={{ marginTop: 'var(--spacing-sm)' }}>
          <Button
            type="button"
            variant="outline"
            onClick={handleGetLocation}
            disabled={loadingLocation}
            icon={<Navigation size={16} />}
            style={{ fontSize: '0.875rem', padding: '0.5rem 1rem' }}
          >
            {loadingLocation ? 'Localisation...' : 'Obtenir Coordonnées GPS'}
          </Button>
        </div>

        {/* Affichage des coordonnées */}
        {location && (
          <div style={{
            marginTop: 'var(--spacing-sm)',
            padding: 'var(--spacing-sm)',
            background: '#D1FAE5',
            borderRadius: 'var(--radius-md)',
            fontSize: '0.875rem',
            color: '#065F46'
          }}>
            📍 <strong>Position:</strong><br/>
            Latitude: {location.latitude.toFixed(6)}<br/>
            Longitude: {location.longitude.toFixed(6)}<br/>
            Précision: ±{Math.round(location.accuracy)}m
          </div>
        )}

        {locationError && (
          <div style={{
            marginTop: 'var(--spacing-sm)',
            padding: 'var(--spacing-sm)',
            background: '#FEE2E2',
            borderRadius: 'var(--radius-md)',
            fontSize: '0.875rem',
            color: '#991B1B'
          }}>
            ⚠️ {locationError}
          </div>
        )}
      </div>

      {/* Description */}
      <div className="form-group">
        <label className="form-label">Description</label>
        <textarea
          placeholder="Décrivez le problème en détail..."
          value={formData.description}
          onChange={(e) => setFormData({...formData, description: e.target.value})}
          className="form-textarea"
          rows={4}
          required
        />
      </div>

      {/* Photo */}
      <div className="form-group">
        <label className="form-label">
          <Camera size={16} style={{ verticalAlign: 'middle', marginRight: '0.25rem' }} />
          Photo (optionnelle)
        </label>

        {/* Preview de la photo */}
        {formData.photoPreview && (
          <div style={{
            position: 'relative',
            marginBottom: 'var(--spacing-md)',
            borderRadius: 'var(--radius-md)',
            overflow: 'hidden'
          }}>
            <img 
              src={formData.photoPreview} 
              alt="Aperçu" 
              style={{
                width: '100%',
                maxHeight: '300px',
                objectFit: 'contain',
                background: 'var(--color-gray-100)'
              }}
            />
            <button
              type="button"
              onClick={removePhoto}
              style={{
                position: 'absolute',
                top: '0.5rem',
                right: '0.5rem',
                background: 'rgba(0, 0, 0, 0.7)',
                color: 'white',
                border: 'none',
                borderRadius: '50%',
                width: '32px',
                height: '32px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer'
              }}
            >
              <X size={20} />
            </button>
          </div>
        )}

        {/* Boutons de capture */}
        {!formData.photoPreview && !showCamera && (
          <div style={{ display: 'flex', gap: 'var(--spacing-sm)' }}>
            <Button
              type="button"
              variant="outline"
              onClick={startCamera}
              icon={<Camera size={16} />}
              style={{ flex: 1 }}
            >
              Prendre une Photo
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => fileInputRef.current?.click()}
              style={{ flex: 1 }}
            >
              Galerie
            </Button>
          </div>
        )}

        {/* Input file caché */}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileSelect}
          style={{ display: 'none' }}
        />

        {/* Caméra */}
        {showCamera && (
          <div style={{
            position: 'relative',
            background: 'black',
            borderRadius: 'var(--radius-md)',
            overflow: 'hidden',
            marginBottom: 'var(--spacing-md)'
          }}>
            <video
              ref={videoRef}
              style={{
                width: '100%',
                maxHeight: '400px',
                objectFit: 'contain'
              }}
            />
            <div style={{
              position: 'absolute',
              bottom: '1rem',
              left: '50%',
              transform: 'translateX(-50%)',
              display: 'flex',
              gap: 'var(--spacing-md)'
            }}>
              <button
                type="button"
                onClick={capturePhoto}
                style={{
                  background: 'white',
                  border: '4px solid var(--color-primary)',
                  borderRadius: '50%',
                  width: '60px',
                  height: '60px',
                  cursor: 'pointer',
                  boxShadow: '0 4px 10px rgba(0,0,0,0.3)'
                }}
              >
                <Camera size={24} color="var(--color-primary)" />
              </button>
              <button
                type="button"
                onClick={stopCamera}
                style={{
                  background: 'rgba(0, 0, 0, 0.7)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '50%',
                  width: '40px',
                  height: '40px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <X size={20} />
              </button>
            </div>
          </div>
        )}

        <canvas ref={canvasRef} style={{ display: 'none' }} />
      </div>

      {/* Priorité */}
      <div className="form-group">
        <label className="form-label">Priorité</label>
        <div style={{ display: 'flex', gap: 'var(--spacing-md)', flexWrap: 'wrap' }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
            <input
              type="radio"
              value="low"
              checked={formData.priority === 'low'}
              onChange={(e) => setFormData({...formData, priority: e.target.value})}
            />
            <span>Faible</span>
          </label>
          <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
            <input
              type="radio"
              value="normal"
              checked={formData.priority === 'normal'}
              onChange={(e) => setFormData({...formData, priority: e.target.value})}
            />
            <span>Normale</span>
          </label>
          <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
            <input
              type="radio"
              value="high"
              checked={formData.priority === 'high'}
              onChange={(e) => setFormData({...formData, priority: e.target.value})}
            />
            <span style={{ color: 'var(--color-danger)', fontWeight: 600 }}>🔥 Urgent</span>
          </label>
        </div>
      </div>

      {/* Note */}
      <div style={{
        background: '#FEF3C7',
        padding: 'var(--spacing-md)',
        borderRadius: 'var(--radius-md)',
        fontSize: '0.875rem',
        color: '#92400E',
        marginBottom: 'var(--spacing-md)'
      }}>
        💡 <strong>Note:</strong> Un message d'alerte sera automatiquement envoyé à tous les agents.
      </div>

      {/* Boutons */}
      <div style={{ 
        display: 'flex', 
        gap: 'var(--spacing-md)',
        justifyContent: 'flex-end'
      }}>
        <Button type="button" onClick={onCancel} variant="secondary">
          Annuler
        </Button>
        <Button type="submit" variant="danger" icon={<AlertTriangle size={20} />}>
          Signaler l'Anomalie
        </Button>
      </div>
    </form>
  );
}
