export const products = [
  {
    id: 1,
    name: 'Deep Cleanser Face Wash',
    description: 'Gentle yet powerful cleanser that removes dirt and oil without stripping natural moisture. Perfect for daily use.',
    price: 245000,
    image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=500&h=500&fit=crop',
    category: 'cleansers'
  },
  {
    id: 2,
    name: 'Hydrating Face Moisturizer',
    description: 'Lightweight moisturizer with hyaluronic acid to keep your skin hydrated all day. Non-greasy formula.',
    price: 320000,
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=500&h=500&fit=crop',
    category: 'moisturizers'
  },
  {
    id: 3,
    name: 'Anti-Aging Eye Cream',
    description: 'Reduce fine lines and dark circles with this powerful eye cream. Enriched with vitamin C and retinol.',
    price: 385000,
    image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=500&h=500&fit=crop',
    category: 'treatments'
  },
  {
    id: 4,
    name: 'Exfoliating Scrub',
    description: 'Natural exfoliator that removes dead skin cells and reveals smoother, brighter skin. Use 2-3 times weekly.',
    price: 195000,
    image: 'https://images.unsplash.com/photo-1556228852-80c9b6e2f1b2?w=500&h=500&fit=crop',
    category: 'cleansers'
  },
  {
    id: 5,
    name: 'SPF 50 Sunscreen',
    description: 'Broad-spectrum protection against UVA and UVB rays. Lightweight and perfect for daily wear under makeup.',
    price: 275000,
    image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=500&h=500&fit=crop',
    category: 'sunscreen'
  },
  {
    id: 6,
    name: 'Night Recovery Serum',
    description: 'Intensive overnight treatment that repairs and rejuvenates skin while you sleep. Wake up refreshed.',
    price: 450000,
    image: 'https://images.unsplash.com/photo-1571875257727-256c39da42af?w=500&h=500&fit=crop',
    category: 'treatments'
  }
];

export const featuredProducts = products.slice(0, 3);
