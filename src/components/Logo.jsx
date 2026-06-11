export default function Logo({ inverted = false }) {
  return (
    <div className="flex items-center gap-3">
      {/* Icon-only crop: shows just the heart mark from the full logo image */}
      <div
        className="flex-shrink-0"
        style={{
          width: '76px',
          height: '32px',
          backgroundImage: 'url("/assets/confia-logo.jpg")',
          backgroundSize: '76px auto',
          backgroundRepeat: 'no-repeat',
          backgroundPosition: 'top center',
          filter: inverted ? 'brightness(0) invert(1)' : 'none',
        }}
        aria-hidden="true"
      />
      <div className="leading-none">
        <div className={`font-display font-extrabold text-[17px] tracking-tight leading-none ${inverted ? 'text-white' : 'text-navy'}`}>
          Confia
        </div>
        <div className={`text-[9px] font-semibold tracking-[0.13em] uppercase mt-1 leading-none ${inverted ? 'text-white/55' : 'text-muted'}`}>
          Asesores de Seguros
        </div>
      </div>
    </div>
  )
}
