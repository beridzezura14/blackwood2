type DemoDetails = {
  color: string;
  dimensions: [width: number, height: number, depth: number];
  description: string;
  material?: string;
};

// Illustrative measurements in centimetres. Catalog materials take precedence.
export const demoDetails: Record<string, DemoDetails> = {
  1: { color: "Honey", dimensions: [48, 80, 52], description: "A slim oak side chair for everyday dining. Its narrow footprint leaves room for an extra place at the table." },
  2: { color: "Espresso", dimensions: [110, 38, 60], description: "A low walnut table with a broad surface for books, drinks and a tray between seats." },
  3: { color: "Sand", dimensions: [84, 76, 90], description: "A deep lounge seat with a soft fabric finish, sized for a quiet corner beside a window." },
  4: { color: "Black", dimensions: [24, 45, 24], description: "A compact metal lamp that leaves space for a book and a glass on a bedside table." },
  5: { color: "Natural", dimensions: [62, 82, 58], description: "An oak armchair with a slightly wider seat for the head of a dining table or a writing desk." },
  6: { color: "Natural", dimensions: [180, 75, 90], description: "A long oak dining table with space down the centre for shared dishes." },
  7: { color: "Cognac", dimensions: [78, 80, 86], description: "A relaxed leather chair with a deep seat. Pair it with a low side table for a reading nook." },
  8: { color: "Chestnut", dimensions: [50, 81, 54], description: "A walnut dining chair with a warm finish that pairs well with a pale tabletop." },
  9: { color: "Blonde", dimensions: [42, 48, 42], description: "A small oak table sized to sit beside a sofa arm and keep essentials within reach." },
  10: { color: "Graphite", dimensions: [38, 155, 38], description: "A tall metal floor lamp for bringing light to a seating area without taking up table space." },
  11: { color: "Opal", dimensions: [42, 30, 42], description: "A glass pendant to hang above a small dining table or repeat along a kitchen island." },
  12: { color: "Dark walnut", dimensions: [120, 78, 35], description: "A shallow walnut console for a narrow hallway, with room for a catchall tray beneath a mirror." },
  13: { color: "Oat", dimensions: [215, 82, 95], description: "A generous fabric sofa with a low profile that keeps sightlines open across the room." },
  14: { color: "Ebony", dimensions: [90, 145, 42], description: "A tall walnut cabinet that makes use of vertical space for dining linens and serving pieces." },
  15: { color: "Natural", dimensions: [165, 78, 45], description: "A wide oak sideboard with a long surface for serving dishes or displaying ceramics." },
  16: { color: "Honey", dimensions: [38, 46, 38], description: "A compact oak stool for extra seating at the table or a spot to sit by the front door." },
  17: { color: "Frost", dimensions: [28, 33, 28], description: "A small glass lamp with a rounded silhouette for a nightstand or a low shelf." },
  18: { color: "Slate grey", dimensions: [115, 36, 65], description: "A low stone coffee table with a broad top that balances the soft textures of upholstered seating." },
  19: { color: "Natural", dimensions: [90, 185, 32], description: "An upright oak bookshelf with a shallow profile for a study or living room wall." },
  20: { color: "Linen", dimensions: [125, 46, 42], description: "A fabric bench for the foot of a bed or a shared seat in the entryway." },
  "form-lounge-chair": { material: "Fabric", color: "Ivory", dimensions: [82, 75, 84], description: "A low lounge chair with a broad seat for relaxed conversation across a coffee table." },
  "ekam-lounge-chair": { material: "Oak", color: "Amber", dimensions: [74, 78, 83], description: "A warm oak lounge chair that works alone in a reading corner or as a pair beside a sofa." },
  "noa-floor-light": { material: "Metal", color: "Bronze", dimensions: [35, 160, 35], description: "A slender floor light that brings height to a grouping of low chairs and tables." },
};

export const demoCare: Record<string, string> = {
  Oak: "Dust with a soft cloth and wipe up spills promptly. Use coasters under drinks.",
  Walnut: "Dust with a dry cloth along the grain. Protect the finish from heat and standing water.",
  Fabric: "Vacuum gently with an upholstery attachment. Blot spills without rubbing.",
  Leather: "Dust with a dry cloth. Keep away from direct heat and avoid household detergents.",
  Stone: "Blot spills promptly. Avoid acidic cleaners and abrasive pads.",
  Metal: "Switch off the light and let it cool before dusting with a soft, dry cloth.",
  Glass: "Allow the light to cool before wiping the glass with a dry microfibre cloth.",
};
