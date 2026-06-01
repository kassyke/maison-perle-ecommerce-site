// GET /api/site-content — Skill-compliant format
export function onRequest() {
  return new Response(JSON.stringify({
    brand: 'Maison Perle',
    nav: ['New Arrivals', 'Collections', 'Maison', 'Craft', 'Appointment'],
    hero: {
      badge: 'The Pearl Reimagined',
      headline: 'Where Masterpiece Meets Desire',
      subtext: 'A maison of pearls, diamonds, and sculpted light — inspired by silence, devotion, and the unforgettable magnetism of the gaze.',
      cta1: 'Shop High Jewelry',
      cta2: 'Book a Private Appointment',
      prestige: 'Pearls. Diamonds. Objects of devotion.',
    },
    maison: {
      badge: 'Our Maison',
      heading: 'A study in light, rarity, and restraint.',
      subtext: 'Born from the poetry of old-master portraiture, each piece is designed to feel collected, not consumed — treasured not for trend, but for atmosphere, memory, and permanence.',
      cta: 'Discover the Story',
    },
    craft: {
      badge: 'Craft & Trust',
      heading: 'Precision you can feel before you can name it.',
      subtext: 'From nacre to setting, every detail is shaped to preserve rarity, comfort, and enduring value.',
      stats: [
        { value: '18k', label: 'Solid gold craftsmanship' },
        { value: 'VS+', label: 'Selected diamond clarity' },
        { value: '100%', label: 'Certified authenticity' },
        { value: 'Worldwide', label: 'White-glove delivery' },
      ],
    },
    testimonials: {
      badge: 'Editorial Voices',
      heading: 'Admired in private. Remembered in public.',
      items: [
        { quote: 'The kind of jewelry that changes the posture of the person wearing it.', name: 'Elisa Moreau', role: 'Fashion Editor' },
        { quote: 'Every piece feels less like a purchase and more like an acquisition.', name: 'Nina Hart', role: 'Collector' },
        { quote: 'Quiet, exacting, unforgettable — luxury without performance.', name: 'Camille Ross', role: 'Creative Director' },
      ],
    },
    closingCta: {
      heading: 'Enter the maison.',
      subtext: 'Discover the collection, or book a private appointment for a more intimate way to explore the pieces.',
      cta1: 'Shop the Collection',
      cta2: 'Book Appointment',
    },
    footer: {
      copyright: '\u00a9 2026 Maison Perle',
      links: ['Shipping', 'Returns', 'Care', 'Contact'],
    },
  }), { headers: { 'Content-Type': 'application/json' } })
}
