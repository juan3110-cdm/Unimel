import { useRef, useState, useEffect } from 'react'
import { ChevronDown } from 'lucide-react'

export default function AccordionRow({ id, number, label, preview, open, onToggle, children }) {
  const panelRef = useRef(null)
  const [maxH, setMaxH] = useState(0)

  useEffect(() => {
    if (!panelRef.current) return
    const measure = () => {
      if (panelRef.current) setMaxH(panelRef.current.scrollHeight)
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(panelRef.current)
    window.addEventListener('resize', measure)
    return () => { ro.disconnect(); window.removeEventListener('resize', measure) }
  }, [open])

  return (
    <div id={id} className="border-b border-line/80 relative">
      {/* Left accent bar when open */}
      <div
        className="absolute left-0 top-0 bottom-0 w-[3px] rounded-r-full transition-all duration-500"
        style={{ background: open ? '#0D6E6E' : 'transparent', opacity: open ? 1 : 0 }}
        aria-hidden="true"
      />

      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={`panel-${id}`}
        className={`hover-row w-full text-left flex items-center gap-5 md:gap-8 min-h-[80px] md:min-h-[96px] px-6 md:px-10 py-5 transition-all duration-300 ${
          open ? 'bg-teal-soft/50' : ''
        }`}
      >
        <span className={`hidden md:inline font-serif text-[17px] italic tracking-wider select-none transition-colors duration-300 ${open ? 'text-teal' : 'text-teal/50'}`}>
          {number}
        </span>

        <div className="flex-1 flex flex-col md:flex-row md:items-baseline gap-1 md:gap-8 min-w-0">
          <h3 className={`font-serif text-[22px] md:text-[28px] font-extrabold leading-tight tracking-[-0.02em] transition-colors duration-300 ${open ? 'text-teal' : 'text-ink'}`}>
            {label}
          </h3>
          <span className={`text-[13px] md:text-[14px] md:flex-1 md:max-w-[520px] transition-colors duration-300 ${open ? 'text-teal/70' : 'text-muted'}`}>
            {preview}
          </span>
        </div>

        <span
          aria-hidden="true"
          className={`chev ${open ? 'chev-open' : ''} shrink-0 w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 ${
            open
              ? 'bg-teal text-white border border-teal shadow-teal-sm'
              : 'bg-white text-teal border border-teal/25'
          }`}
        >
          <ChevronDown size={18} strokeWidth={1.8} />
        </span>
      </button>

      <div
        id={`panel-${id}`}
        className="panel"
        style={{
          maxHeight: open ? `${maxH}px` : '0px',
          transition: 'max-height 0.65s cubic-bezier(0.6,0,0.2,1)',
        }}
        aria-hidden={!open}
      >
        <div ref={panelRef}>
          {open && (
            <div className="panel-inner-fade px-6 md:px-10 pb-14 md:pb-20 pt-2">
              {children}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
