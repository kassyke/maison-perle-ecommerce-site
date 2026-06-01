// GET /api/collections — Skill-compliant format
export function onRequest() {
  return new Response(JSON.stringify([
    { id: 'pearls', title: 'Pearls', subtitle: 'Round, luminous, and quietly commanding.', image: 'https://cdnstatic.tencentcs.com/edgeone/pages/product-activities/jewelry/Pearls%20Collection.png', href: '/collections/pearls' },
    { id: 'fine', title: 'Fine Jewelry', subtitle: 'Diamond fire, rendered with discipline.', image: 'https://cdnstatic.tencentcs.com/edgeone/pages/product-activities/jewelry/Fine%20Jewelry%20Collection.png', href: '/collections/fine' },
    { id: 'high', title: 'High Jewelry', subtitle: 'Collector pieces for evening, memory, and ceremony.', image: 'https://cdnstatic.tencentcs.com/edgeone/pages/product-activities/jewelry/High%20Jewelry%20Collection.png', href: '/collections/high' },
  ]), { headers: { 'Content-Type': 'application/json' } })
}
