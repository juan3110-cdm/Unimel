export default function AccordionRow({ id, number, label, preview, children }) {
  return (
    <div id={id} className="border-b border-line/80 relative">
      <div
        className="absolute left-0 top-0 bottom-0 w-[3px] rounded-r-full"
        style={{ background: '#0D6E6E' }}
        aria-hidden="true"
      />

      <div className="w-full flex items-center gap-5 md:gap-8 min-h-[80px] md:min-h-[96px] px-6 md:px-10 py-5 bg-teal-soft/30">
        <span className="hidden md:inline font-serif text-[17px] italic tracking-wider select-none text-teal/50">
          {number}
        </span>

        <div className="flex-1 flex flex-col md:flex-row md:items-baseline gap-1 md:gap-8 min-w-0">
          <h3 className="font-serif text-[22px] md:text-[28px] font-extrabold leading-tight tracking-[-0.02em] text-ink">
            {label}
          </h3>
          <span className="text-[13px] md:text-[14px] md:flex-1 md:max-w-[520px] text-muted">
            {preview}
          </span>
        </div>
      </div>

      <div className="px-6 md:px-10 pb-14 md:pb-20 pt-2">
        {children}
      </div>
    </div>
  )
}
