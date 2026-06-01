// GET /api/products — Skill-compliant format (priceCents)
export function onRequest() {
  return new Response(JSON.stringify([
    { id: 'lune-pearl-drop', name: 'Lune Pearl Drop', material: 'Round Cultured Pearl / 18k Gold', priceCents: 128000, image: 'https://cdnstatic.tencentcs.com/edgeone/pages/product-activities/jewelry/Lune%20Pearl%20Drop.png', collection: 'pearls' },
    { id: 'noir-halo-stud', name: 'Noir Halo Stud', material: 'Diamond / White Gold', priceCents: 245000, image: 'https://cdnstatic.tencentcs.com/edgeone/pages/product-activities/jewelry/Noir%20Halo%20Stud.png', collection: 'fine' },
    { id: 'atelier-ribbon-collar', name: 'Atelier Ribbon Collar', material: 'Pearl / Sapphire / Gold', priceCents: 480000, image: 'https://cdnstatic.tencentcs.com/edgeone/pages/product-activities/jewelry/Atelier%20Ribbon%20Collar.png', collection: 'high' },
    { id: 'velours-earring', name: 'Velours Earring', material: 'South Sea Pearl / Diamond', priceCents: 390000, image: 'https://cdnstatic.tencentcs.com/edgeone/pages/product-activities/jewelry/Velours%20Earring.png', collection: 'high' },
    { id: 'eclipse-ring', name: 'Eclipse Ring', material: 'Pearl / Diamond / Gold', priceCents: 196000, image: 'https://cdnstatic.tencentcs.com/edgeone/pages/product-activities/jewelry/Eclipse%20Ring.png', collection: 'fine' },
    { id: 'nocturne-cuff', name: 'Nocturne Cuff', material: 'Brushed Gold / Pearl', priceCents: 278000, image: 'https://cdnstatic.tencentcs.com/edgeone/pages/product-activities/jewelry/Nocturne%20Cuff.png', collection: 'pearls' },
  ]), { headers: { 'Content-Type': 'application/json' } })
}
