import SectionBadge from './SectionBadge'
export default function PrestigeBar() {
  return (
    <section className="py-20 px-6 flex flex-col items-center text-center">
      <SectionBadge text="Seen In" />
      <div className="flex items-center gap-10 md:gap-16 flex-wrap justify-center mt-4">
        {['Vogue', 'Numéro', "Harper's Bazaar", 'W', 'Galeries'].map(n => (
          <span key={n} className="font-heading italic text-xl md:text-2xl" style={{ color: 'hsl(35,12%,52%)' }}>{n}</span>
        ))}
      </div>
    </section>
  )
}
