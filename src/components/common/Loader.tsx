export default function Loader({ size = 36, color = '#E65C00', className = '' }: { size?: number, color?: string, className?: string }) {
  return (
    <div 
      className={`relative inline-block ${className}`} 
      style={{ width: size, height: size }}
    >
      <svg
        className="animate-spin absolute inset-0"
        viewBox="22 22 44 44"
        style={{ width: '100%', height: '100%' }}
      >
        <circle
          className="material-spinner-circle"
          cx="44"
          cy="44"
          r="20"
          fill="none"
          strokeWidth="4"
          stroke={color}
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
