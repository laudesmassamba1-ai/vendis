import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const products = [
  {
    slug: "casque-audio-pro",
    name: "Casque Audio Pro",
    description:
      "Casque sans fil à réduction de bruit active, autonomie 30h, son haute fidélité pour une immersion totale.",
    price: 19900,
    image: "🎧",
    category: "Audio",
    stock: 42,
  },
  {
    slug: "montre-connectee",
    name: "Montre Connectée Sport",
    description:
      "Suivi d'activité, fréquence cardiaque, GPS intégré et écran AMOLED. Étanche jusqu'à 50m.",
    price: 14900,
    image: "⌚",
    category: "Wearables",
    stock: 30,
  },
  {
    slug: "appareil-photo-mirrorless",
    name: "Appareil Photo Hybride",
    description:
      "Capteur plein format 24MP, vidéo 4K 60fps, stabilisation 5 axes. Idéal pour les créateurs.",
    price: 129900,
    image: "📷",
    category: "Photo",
    stock: 12,
  },
  {
    slug: "enceinte-bluetooth",
    name: "Enceinte Bluetooth Portable",
    description:
      "Son stéréo puissant, étanche IPX7, autonomie 24h. Parfaite pour vos sorties.",
    price: 7900,
    image: "🔊",
    category: "Audio",
    stock: 75,
  },
  {
    slug: "clavier-mecanique",
    name: "Clavier Mécanique RGB",
    description:
      "Switchs tactiles, rétroéclairage RGB personnalisable, châssis aluminium. Pour les passionnés.",
    price: 11900,
    image: "⌨️",
    category: "Accessoires",
    stock: 60,
  },
  {
    slug: "souris-gaming",
    name: "Souris Gaming Sans Fil",
    description:
      "Capteur 26000 DPI, 8 boutons programmables, ultra légère 63g. Précision maximale.",
    price: 6900,
    image: "🖱️",
    category: "Accessoires",
    stock: 88,
  },
  {
    slug: "tablette-graphique",
    name: "Tablette Graphique",
    description:
      "Surface active 10x6 pouces, 8192 niveaux de pression, stylet sans batterie. Pour les artistes.",
    price: 8900,
    image: "🎨",
    category: "Création",
    stock: 25,
  },
  {
    slug: "smartphone-flagship",
    name: "Smartphone Flagship",
    description:
      "Écran 6.7\" 120Hz, triple caméra 50MP, puce dernière génération, batterie 5000mAh.",
    price: 99900,
    image: "📱",
    category: "Téléphonie",
    stock: 18,
  },
  {
    slug: "drone-4k",
    name: "Drone Caméra 4K",
    description:
      "Vidéo 4K stabilisée, autonomie 31min, portée 10km, évitement d'obstacles intelligent.",
    price: 79900,
    image: "🚁",
    category: "Photo",
    stock: 9,
  },
  {
    slug: "chargeur-sans-fil",
    name: "Chargeur Sans Fil 15W",
    description:
      "Charge rapide Qi 15W, compatible tous appareils, design compact et élégant.",
    price: 2900,
    image: "🔌",
    category: "Accessoires",
    stock: 120,
  },
];

async function main() {
  console.log("🌱 Seeding database...");

  for (const product of products) {
    await prisma.product.upsert({
      where: { slug: product.slug },
      update: product,
      create: product,
    });
  }

  console.log(`✅ Seeded ${products.length} products`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
