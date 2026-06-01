import SectionBadge from './SectionBadge'
import BackgroundMedia from './BackgroundMedia'

const stats = [
  { value: '18k', label: 'Solid gold craftsmanship' },
  { value: 'VS+', label: 'Selected diamond clarity' },
  { value: '100%', label: 'Certified authenticity' },
  { value: 'Worldwide', label: 'White-glove delivery' },
]

export default function CraftSection() {
  return (
    <section className="relative min-h-[700px] py-32 px-6 md:px-16 lg:px-24 overflow-hidden">
      <BackgroundMedia videoSrc="https://cdnstatic.tencentcs.com/edgeone/pages/product-activities/jewelry/Craftsmanship%20%20Stats.mp4" />
      <div className="relative z-10 flex flex-col items-center text-center">
        <SectionBadge text="Craft & Trust" />
        <h2 className="font-heading italic text-3xl md:text-4xl lg:text-5xl leading-[0.85] tracking-tight mb-6 max-w-3xl" style={{ color: 'hsl(35,28%,95%)' }}>Precision you can feel before you can name it.</h2>
        <p className="font-body font-light text-sm max-w-xl mb-12 leading-relaxed" style={{ color: 'hsl(35,12%,62%)' }}>From nacre to setting, every detail is shaped to preserve rarity, comfort, and enduring value.</p>
        <div className="museum-glass rounded-3xl p-10 md:p-14 max-w-4xl w-full">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {stats.map(s => (
              <div key={s.label}>
                <div className="font-heading italic text-3xl md:text-4xl mb-2" style={{ color: 'hsl(41,42%,74%)' }}>{s.value}</div>
                <div className="font-body font-light text-xs tracking-wide" style={{ color: 'hsl(35,12%,62%)' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
