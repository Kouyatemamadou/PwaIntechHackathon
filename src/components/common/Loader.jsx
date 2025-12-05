export default function Loader({ size = 'md', text = null }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3">
      <div className={`loader loader-${size}`}></div>
      {text && <p style={{ color: 'var(--color-gray-600)', fontSize: '0.875rem' }}>{text}</p>}
    </div>
  );
}
