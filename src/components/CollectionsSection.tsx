import { useState, useEffect } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { fetchJson } from '../lib/api'
import SectionBadge from './SectionBadge'

export default function CollectionsSection() {
  const [cols, setCols] = useState<any[]>([])
  useEffect(() => { fetchJson('/collections').then(d => setCols(Array.isArray(d) ? d : d.collections || [])).catch(() => {
    setCols([
      { title: 'Pearls', subtitle: 'Round, luminous, and quietly commanding.', image: 'https://cdnstatic.tencentcs.com/edgeone/pages/product-activities/jewelry/Pearls%20Collection.png', href: '#' },
      { title: 'Fine Jewelry', subtitle: 'Diamond fire, rendered with discipline.', image: 'https://cdnstatic.tencentcs.com/edgeone/pages/product-activities/jewelry/Fine%20Jewelry%20Collection.png', href: '#' },
      { title: 'High Jewelry', subtitle: 'Collector pieces for evening, memory, and ceremony.', image: 'https://cdnstatic.tencentcs.com/edgeone/pages/product-activities/jewelry/High%20Jewelry%20Collection.png', href: '#' },
    ])
  }) }, [])
  const btns = ['Explore Pearls', 'View Fine Jewelry', 'Enter High Jewelry']
  return (
    <section className="py-24 px-6 md:px-16 lg:px-24">
      <div className="text-center mb-16">
        <SectionBadge text="Signature Collections" />
        <h2 className="font-heading italic text-3xl md:text-4xl lg:text-5xl leading-[0.85] tracking-tight" style={{ color: 'hsl(35,28%,95%)' }}>Three worlds. One devotion.</h2>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {cols.map((c, i) => (
          <div key={c.title} className="group">
            <div className="museum-glass rounded-2xl overflow-hidden mb-6">
              <img src={c.image} alt={c.title} className="w-full aspect-[3/4] object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
            </div>
            <h3 className="font-heading italic text-2xl mb-2" style={{ color: 'hsl(35,28%,95%)' }}>{c.title}</h3>
            <p className="font-body font-light text-sm mb-4" style={{ color: 'hsl(35,12%,62%)' }}>{c.subtitle}</p>
            <button className="museum-glass-strong rounded-full px-6 py-2.5 font-body font-medium text-xs tracking-wider uppercase flex items-center gap-2" style={{ color: 'hsl(35,28%,95%)' }}>{btns[i]} <ArrowUpRight className="w-3.5 h-3.5" /></button>
          </div>
        ))}
      </div>
    </section>
  )
}
