
import { GALLERY_PRODUCTS } from './galleryProducts.js';

const G = Object.fromEntries(GALLERY_PRODUCTS.map((p) => [p.id, p]));

const NOTE =
  "A real Dirwa piece, shown here as a 3D model built from the client's own photo. Contact Dirwa to confirm the exact size, finish and availability.";

// Every piece is placed in real-world metres. `raw` is the model's size as exported (the 3D files are all
// scaled to about 1.9 units wide, which is why they used to look tiny next to the room) and `width` is how
// wide the real piece is. The scale, floor shadow, hotspot height and framing all come from those two.
// Change `width` if Dirwa confirms a different size; everything else follows.
//
// Floor plan (metres): living room x -20.4 to -6.5, bedroom x -5.5 to 5.5, dining x 6.5 to 14.1,
// every room z -4.5 (back wall) to 4.5. ry 0 faces the visitor, PI/2 faces +x, -PI/2 faces -x.
const H = Math.PI / 2;
const RAW = [
  // Living room: back row of three, front row of two, an aisle between
  {
    id: 'cream-l-shaped-sofa', noPhoto: true, name: 'Cream L-Shaped Sofa', category: 'living',
    room: 'living', pos: [-18.4, -2.92], ry: 0, width: 2.9, raw: [1.896, 0.562, 1.747],
  },
  {
    id: 'chaise-u-sofa', noPhoto: true, name: 'Chaise U-Shaped Sofa', category: 'living',
    room: 'living', pos: [-13.9, -3.34], ry: 0, width: 3.6, raw: [1.898, 0.414, 0.957],
  },
  {
    id: 'premium-sofa', noPhoto: true, name: 'Premium Sectional Sofa', category: 'living',
    room: 'living', pos: [-8.9, -3.32], ry: 0, width: 3.4, raw: [1.893, 0.487, 1.041],
  },
  {
    id: 'sitting-room-set', name: 'Sitting Room Set', category: 'living', gallery: 'dirwa-sofa-03', price: 500,
    room: 'living', pos: [-15.0, 1.5], ry: 0, width: 3.3, raw: [1.9, 0.45, 1.78],
  },
  {
    id: 'u-shaped-sofa', name: 'U-Shaped Sofa', category: 'living', gallery: 'dirwa-sofa-10', price: 420,
    room: 'living', pos: [-10.0, 1.5], ry: 0, width: 3.6, raw: [1.9, 0.53, 1.64],
  },

  // Bedroom: wardrobes on the side walls, three beds along the back wall
  {
    id: 'premium-wardrobe', noPhoto: true, name: 'Premium Wardrobe', category: 'wardrobes',
    room: 'bedroom', pos: [-5.5, -3.05], ry: H, width: 2.8, raw: [1.901, 1.277, 0.467],
  },
  {
    id: 'six-door-wardrobe', name: 'Six Door Wardrobe', category: 'wardrobes', gallery: 'dirwa-wardrobe-01', price: 450,
    room: 'bedroom', pos: [5.5, -3.05], ry: -H, width: 2.8, raw: [1.9, 1.13, 0.37],
  },
  {
    id: 'tufted-purple-trim-bed', name: 'Tufted Bed with Purple Trim', category: 'headboards', gallery: 'dirwa-headboard-08',
    room: 'bedroom', pos: [-3.2, -3.1], ry: 0, width: 2.5, raw: [1.85, 1.15, 1.9],
  },
  {
    id: 'lift-up-storage-bed', name: 'Lift Up Storage Bed', category: 'bedroom', gallery: 'dirwa-bed-07',
    room: 'bedroom', pos: [0.2, -3.65], ry: 0, width: 2.2, raw: [1.9, 1.18, 1.33],
  },
  {
    id: 'tufted-bed', name: 'Tufted Bed', category: 'bedroom', gallery: 'dirwa-bed-01', price: 850,
    room: 'bedroom', pos: [3.5, -3.55], ry: 0, width: 2.1, raw: [1.9, 1.18, 1.52],
  },

  // Dining and kitchen
  {
    id: 'dining-chairs', name: 'Dining Chairs', category: 'dining', gallery: 'dirwa-dining-01', price: 850,
    room: 'dining', pos: [10.2, -1.7], ry: H, width: 2.4, raw: [1.9, 0.59, 1.28],
  },
  {
    id: 'kitchen-unit', name: 'Kitchen Unit', category: 'kitchen', gallery: 'dirwa-kitchen-01', price: 650,
    room: 'dining', pos: [12.2, -4.1], ry: 0, width: 3.0, raw: [1.9, 1.22, 0.4],
    tune: (m) => {
      m.color.multiplyScalar(0.82);
      m.metalness = 0;
      m.roughness = 0.82;
    },
  },
];

const LABEL = {
  living: 'Living Room',
  bedroom: 'Bedroom',
  wardrobes: 'Wardrobes',
  kitchen: 'Kitchen',
  dining: 'Dining',
  media: 'TV & Media',
  headboards: 'Headboards',
};

export const SHOWROOM_PIECES = RAW.map((r) => {
  const g = G[r.gallery] || {};
  const { id, name, category, gallery, room, price, width, raw, noPhoto, ...cfg } = r;
  const k = width / raw[0];
  const w = raw[0] * k;
  const h = raw[1] * k;
  const d = raw[2] * k;
  const turned = Math.abs(Math.sin(cfg.ry)) > 0.7;

  return {
    id,
    name,
    category,
    categoryLabel: LABEL[category],
    price: price ?? null,
    model: 'glb',
    params: {},
    glb: `/models/${id}.glb`,
    gallery,
    // pieces without a client photo use a picture drawn from their 3D model (public/products/<id>.webp)
    photo: g.photo || (r.noPhoto ? `/products/${id}.webp` : null),
    reference: g.reference || null,
    description: NOTE,
    details: [],
    showroom: {
      room,
      zUp: false,
      scale: k,
      // floor shadow (width, depth in the room's own axes), hotspot height and a fallback camera distance
      sh: turned ? [d + 0.7, w + 0.7] : [w + 0.7, d + 0.7],
      hy: Math.min(h + 0.4, 2.95),
      dist: Math.max(w, d) * 1.5 + 1.2,
      ly: Math.min(h * 0.42, 1.1),
      ...cfg,
    },
  };
});
