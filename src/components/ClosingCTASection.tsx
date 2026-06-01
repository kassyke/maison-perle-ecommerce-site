import BackgroundMedia from './BackgroundMedia'

export default function ClosingCTASection() {
  return (
    <section className="relative min-h-[900px] overflow-hidden">
      <BackgroundMedia videoSrc="https://cdnstatic.tencentcs.com/edgeone/pages/product-activities/jewelry/Closing%20CTA.mp4" imageSrc="https://cdnstatic.tencentcs.com/edgeone/pages/product-activities/jewelry/Closing%20CTA.png" poster="https://cdnstatic.tencentcs.com/edgeone/pages/product-activities/jewelry/Closing%20CTA.png" />
      <div className="absolute inset-0 z-[1]" style={{ background: 'rgba(0,0,0,0.3)' }} />
      <div className="relative z-10 min-h-[900px] flex flex-col items-center justify-center text-center px-6 md:px-10">
        <h2 className="font-heading italic text-4xl md:text-5xl lg:text-6xl leading-[0.85] tracking-tight mb-6" style={{ color: 'hsl(35,28%,95%)' }}>Enter the maison.</h2>
        <p className="font-body font-light text-sm md:text-base max-w-xl mb-10 leading-relaxed" style={{ color: 'hsl(35,12%,72%)' }}>Discover the collection, or book a private appointment for a more intimate way to explore the pieces.</p>
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <button className="museum-glass-strong rounded-full px-8 py-3 font-body font-medium text-sm tracking-wider uppercase" style={{ color: 'hsl(35,28%,95%)' }}>Shop the Collection</button>
          <button className="rounded-full px-8 py-3 font-body font-medium text-sm tracking-wider uppercase transition-colors" style={{ background: 'hsl(41,42%,74%)', color: 'hsl(220,34%,6%)' }}>Book Appointment</button>
        </div>
      </div>
      <footer className="relative z-10 pb-8 pt-8 flex items-center justify-between max-w-6xl mx-auto px-6" style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}>
        <p className="font-body font-light text-xs" style={{ color: 'hsl(35,12%,38%)' }}>© 2026 Maison Perle</p>
        <div className="flex items-center gap-6">
          {['Shipping', 'Returns', 'Care', 'Contact'].map(l => (
            <a key={l} href="#" className="font-body font-light text-xs hover:text-white/60 transition-colors" style={{ color: 'hsl(35,12%,38%)' }}>{l}</a>
          ))}
        </div>
      </footer>
    </section>
  )
}
