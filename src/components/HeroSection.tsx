import { motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import SectionBadge from './SectionBadge'
import BackgroundMedia from './BackgroundMedia'

export default function HeroSection() {
  return (
    <section className="relative min-h-[1000px] overflow-hidden flex flex-col">
      <BackgroundMedia videoSrc="https://cdnstatic.tencentcs.com/edgeone/pages/product-activities/jewelry/hero.mp4" />
      <div className="relative z-10 flex flex-col items-center text-center pt-[180px] px-6 flex-1">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3 }}>
          <SectionBadge text="The Pearl Reimagined" />
        </motion.div>
        <motion.h1 initial={{ opacity: 0, filter: 'blur(12px)', y: 30 }} animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }} transition={{ duration: 1.2, delay: 0.5 }}
          className="font-heading italic text-5xl md:text-6xl lg:text-[5rem] leading-[0.85] tracking-tight mb-6 max-w-4xl" style={{ color: 'hsl(35,28%,95%)' }}>
          Where Masterpiece Meets Desire
        </motion.h1>
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.9 }}
          className="font-body font-light text-base md:text-lg max-w-2xl mb-10 leading-relaxed" style={{ color: 'hsl(35,12%,72%)' }}>
          A maison of pearls, diamonds, and sculpted light — inspired by silence, devotion, and the unforgettable magnetism of the gaze.
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 1.2 }} className="flex items-center gap-4 mb-12">
          <button className="museum-glass-strong rounded-full px-8 py-3 font-body font-medium text-sm flex items-center gap-2 tracking-wider uppercase" style={{ color: 'hsl(35,28%,95%)' }}>
            Shop High Jewelry <ArrowUpRight className="w-4 h-4" />
          </button>
          <button className="rounded-full px-8 py-3 font-body font-light text-sm tracking-wider uppercase border transition-colors hover:bg-white/5" style={{ color: 'hsl(35,28%,82%)', borderColor: 'rgba(255,255,255,0.15)' }}>
            Book Appointment
          </button>
        </motion.div>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 1.6 }}
          className="font-body font-light text-xs tracking-[0.3em] uppercase mt-auto pb-12" style={{ color: 'hsl(35,12%,52%)' }}>
          Pearls. Diamonds. Objects of devotion.
        </motion.p>
      </div>
    </section>
  )
}
