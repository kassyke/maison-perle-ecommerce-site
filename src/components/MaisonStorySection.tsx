import { ArrowUpRight } from 'lucide-react'
import SectionBadge from './SectionBadge'
import BackgroundMedia from './BackgroundMedia'
export default function MaisonStorySection() {
  return (
    <section className="relative min-h-[700px] py-32 px-6 md:px-16 lg:px-24 overflow-hidden">
      <BackgroundMedia videoSrc="https://cdnstatic.tencentcs.com/edgeone/pages/product-activities/jewelry/Maison%20Story.mp4" imageSrc="https://cdnstatic.tencentcs.com/edgeone/pages/product-activities/jewelry/Maison%20Story.png" poster="https://cdnstatic.tencentcs.com/edgeone/pages/product-activities/jewelry/Maison%20Story.png" />
      <div className="relative z-10 flex flex-col items-center justify-center text-center min-h-[500px]">
        <SectionBadge text="Our Maison" />
        <h2 className="font-heading italic text-3xl md:text-4xl lg:text-5xl leading-[0.85] tracking-tight mb-6 max-w-3xl" style={{ color: 'hsl(35,28%,95%)' }}>A study in light, rarity, and restraint.</h2>
        <p className="font-body font-light text-sm md:text-base max-w-xl mb-8 leading-relaxed" style={{ color: 'hsl(35,12%,72%)' }}>Born from the poetry of old-master portraiture, each piece is designed to feel collected, not consumed — treasured not for trend, but for atmosphere, memory, and permanence.</p>
        <button className="museum-glass-strong rounded-full px-8 py-3 font-body font-medium text-sm flex items-center gap-2 tracking-wider uppercase" style={{ color: 'hsl(35,28%,95%)' }}>Discover the Story <ArrowUpRight className="w-4 h-4" /></button>
      </div>
    </section>
  )
}
