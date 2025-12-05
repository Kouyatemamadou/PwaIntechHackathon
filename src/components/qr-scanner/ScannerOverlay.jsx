export default function ScannerOverlay() {
  return (
    <div style={{
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      pointerEvents: 'none'
    }}>
      {/* Coins du cadre de scan */}
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '280px',
        height: '280px'
      }}>
        {/* Coin haut-gauche */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '40px',
          height: '40px',
          borderTop: '4px solid var(--color-primary)',
          borderLeft: '4px solid var(--color-primary)',
          borderRadius: '8px 0 0 0'
        }}></div>
        
        {/* Coin haut-droite */}
        <div style={{
          position: 'absolute',
          top: 0,
          right: 0,
          width: '40px',
          height: '40px',
          borderTop: '4px solid var(--color-primary)',
          borderRight: '4px solid var(--color-primary)',
          borderRadius: '0 8px 0 0'
        }}></div>
        
        {/* Coin bas-gauche */}
        <div style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          width: '40px',
          height: '40px',
          borderBottom: '4px solid var(--color-primary)',
          borderLeft: '4px solid var(--color-primary)',
          borderRadius: '0 0 0 8px'
        }}></div>
        
        {/* Coin bas-droite */}
        <div style={{
          position: 'absolute',
          bottom: 0,
          right: 0,
          width: '40px',
          height: '40px',
          borderBottom: '4px solid var(--color-primary)',
          borderRight: '4px solid var(--color-primary)',
          borderRadius: '0 0 8px 0'
        }}></div>
      </div>

      {/* Instruction */}
      <div style={{
        position: 'absolute',
        bottom: '20%',
        left: '50%',
        transform: 'translateX(-50%)',
        background: 'rgba(0, 0, 0, 0.7)',
        color: 'white',
        padding: 'var(--spacing-md) var(--spacing-lg)',
        borderRadius: 'var(--radius-lg)',
        fontSize: '0.875rem',
        fontWeight: 500,
        textAlign: 'center'
      }}>
        Placez le QR code dans le cadre
      </div>
    </div>
  );
}
