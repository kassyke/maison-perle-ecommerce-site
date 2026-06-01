import SectionBadge from './SectionBadge'

const items = [
  { quote: 'The kind of jewelry that changes the posture of the person wearing it.', name: 'Elisa Moreau', role: 'Fashion Editor' },
  { quote: 'Every piece feels less like a purchase and more like an acquisition.', name: 'Nina Hart', role: 'Collector' },
  { quote: 'Quiet, exacting, unforgettable — luxury without performance.', name: 'Camille Ross', role: 'Creative Director' },
]

export default function TestimonialsSection() {
  return (
    <section className="py-24 px-6 md:px-16 lg:px-24">
      <div className="text-center mb-16">
        <SectionBadge text="Editorial Voices" />
        <h2 className="font-heading italic text-3xl md:text-4xl lg:text-5xl leading-[0.85] tracking-tight" style={{ color: 'hsl(35,28%,95%)' }}>Admired in private. Remembered in public.</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {items.map(t => (
          <div key={t.name} className="museum-glass rounded-2xl p-8">
            <p className="font-body font-light text-sm italic mb-6 leading-relaxed" style={{ color: 'hsl(35,28%,82%)' }}>"{t.quote}"</p>
            <p className="font-body font-medium text-sm" style={{ color: 'hsl(35,28%,95%)' }}>{t.name}</p>
            <p className="font-body font-light text-xs" style={{ color: 'hsl(35,12%,52%)' }}>{t.role}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
