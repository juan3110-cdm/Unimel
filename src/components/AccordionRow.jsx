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
    <div id={id} className="border-b border-line/80">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={`panel-${id}`}
        className={`hover-row w-full text-left flex items-center gap-5 md:gap-8 min-h-[80px] md:min-h-[96px] px-6 md:px-10 py-5 transition-colors ${open ? 'bg-teal-soft/60' : ''}`}
      >
        <span className="hidden md:inline text-teal/70 font-serif text-[18px] italic tracking-wider select-none">
          {number}
        </span>

        <div className="flex-1 flex flex-col md:flex-row md:items-baseline gap-1 md:gap-8">
          <h3 className="font-serif text-[26px] md:text-[34px] text-ink leading-tight tracking-[-0.01em]">
            {label}
          </h3>
          <span className="text-muted text-[13px] md:text-[14px] md:flex-1 md:max-w-[520px]">
            {preview}
          </span>
        </div>

        <span
          aria-hidden="true"
          className={`chev ${open ? 'chev-open' : ''} text-teal shrink-0 w-9 h-9 rounded-full border border-teal/30 flex items-center justify-center bg-white`}
        >
          <ChevronDown size={20} strokeWidth={1.6} />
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
