import { Product, PromoCode, DeliveryOption, PaymentMethod, Testimonial } from '../types';

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Agbada Kente Royal",
    subtitle: "Kente Royal",
    category: "Tenue Cérémonie",
    categoryTag: "Tenue Cérémonie · Kente",
    price: 124000,
    oldPrice: 175000,
    rating: 4.9,
    reviews: 143,
    img: "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=900&h=1200&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=900&h=1200&fit=crop",
      "https://images.unsplash.com/photo-1594938298603-c8148c4b4268?w=900&h=1200&fit=crop",
      "https://images.unsplash.com/photo-1560243563-062bfc001d68?w=900&h=1200&fit=crop"
    ],
    badge: "-29%",
    variant: "Or & Brun · Taille M",
    editionBadge: "Édition Limitée",
    serialNumber: "N° 031 / 120",
    inStockCount: 14,
    deliveryTime: "⚡ Livraison 48h Abidjan",
    story: "Grand boubou Agbada tissé sur métier à bandes étroites à Kumasi. Les motifs Kente symbolisent la royauté et la sagesse — chaque bande est tissée séparément avant d'être assemblée à la main. Une pièce de cérémonie transmise de génération en génération, réinterprétée pour la Côte d'Ivoire moderne.",
    craftsmanship: [
      {
        icon: "🧵",
        title: "Soie & Coton Kente",
        desc: "Fils de soie importés, trame coton local d'Afrique de l'Ouest"
      },
      {
        icon: "✋",
        title: "Tissage manuel sur métier à bandes",
        desc: "12 à 16 heures de travail artisanal par pièce"
      },
      {
        icon: "📜",
        title: "Série numérotée · 120 exemplaires",
        desc: "Certificat d'authenticité de l'atelier Ma Boutique inclus"
      },
      {
        icon: "🌿",
        title: "Colorants naturels",
        desc: "Teintures végétales d'écorces et de racines sans produits nocifs"
      }
    ],
    colors: [
      { name: "Or & Brun", gradient: "linear-gradient(135deg, #C8A44A, #5C3A1E)" },
      { name: "Rouge & Or", gradient: "linear-gradient(135deg, #B83C2A, #C8A44A)" },
      { name: "Vert & Crème", gradient: "linear-gradient(135deg, #2A5C3A, #F2EBE0)" },
      { name: "Nuit & Argent", gradient: "linear-gradient(135deg, #1C1C2A, #B0A898)" }
    ],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    unavailableSizes: ["XXL"],
    featured: true
  },
  {
    id: 2,
    name: "Bazin Brocardé",
    subtitle: "Riche Supérieur",
    category: "Boubou Homme",
    categoryTag: "Haute Couture · Bazin",
    price: 89000,
    oldPrice: 122000,
    rating: 4.8,
    reviews: 97,
    img: "https://images.unsplash.com/photo-1603228254119-e6a4d095dc59?w=900&h=1200&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1603228254119-e6a4d095dc59?w=900&h=1200&fit=crop",
      "https://images.unsplash.com/photo-1594938298603-c8148c4b4268?w=900&h=1200&fit=crop"
    ],
    badge: "-27%",
    variant: "Nuit Étoilée · Taille L",
    editionBadge: "Atelier Signature",
    serialNumber: "N° 058 / 200",
    inStockCount: 8,
    deliveryTime: "⚡ Livraison 24h Abidjan",
    story: "Bazin Riche 100% coton de premier choix, amidonné et battu à la main selon la pure tradition mandingue. Ses broderies fil d'or au col et aux manches offrent une prestance inégalée pour les vendredis et les grandes réceptions.",
    craftsmanship: [
      {
        icon: "✨",
        title: "Bazin Riche 100% Coton",
        desc: "Qualité damassée supérieure avec éclat durable"
      },
      {
        icon: "🪡",
        title: "Broderie fine au fil de soie",
        desc: "Motifs géométriques précis cousus par nos maîtres artisans"
      },
      {
        icon: "🔨",
        title: "Frappe artisanale au bois",
        desc: "Finition lustrée pour un maintien impeccable du tissu"
      }
    ],
    colors: [
      { name: "Nuit Étoilée", gradient: "linear-gradient(135deg, #182030, #2C3E50)" },
      { name: "Blanc Céleste", gradient: "linear-gradient(135deg, #F8F9FA, #D8DCE0)" },
      { name: "Bronze Doré", gradient: "linear-gradient(135deg, #8C6239, #C8A44A)" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    unavailableSizes: [],
    featured: true
  },
  {
    id: 3,
    name: "Pagne Wax Ensemble",
    subtitle: "Robe & Foulard",
    category: "Tenue Femme",
    categoryTag: "Collection Prestige · Wax",
    price: 76000,
    oldPrice: 105000,
    rating: 4.9,
    reviews: 211,
    img: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=900&h=1200&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=900&h=1200&fit=crop",
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=900&h=1200&fit=crop"
    ],
    badge: "-28%",
    variant: "Rouge & Or · Taille S",
    editionBadge: "Tissu Icône",
    serialNumber: "N° 089 / 150",
    inStockCount: 19,
    deliveryTime: "⚡ Livraison 24h Abidjan",
    story: "Ensemble deux-pièces confectionné dans un véritable wax hollandais super-wax, combinant corsage cintré et jupe sirène évasée. Accompagné de son moussor assorti pour sublimer la silhouette féminine avec grâce et éclat.",
    craftsmanship: [
      {
        icon: "🎨",
        title: "Véritable Wax Block",
        desc: "Impression double face aux pigments vifs inaltérables"
      },
      {
        icon: "✂️",
        title: "Coupe sur-mesure ajustée",
        desc: "Doublure en popeline douce pour un confort thermique optimal"
      },
      {
        icon: "👑",
        title: "Foulard moussor offert",
        desc: "Assortiment parfait pour coiffes royales"
      }
    ],
    colors: [
      { name: "Rouge & Or", gradient: "linear-gradient(135deg, #B83C2A, #C8A44A)" },
      { name: "Saphir & Ocre", gradient: "linear-gradient(135deg, #1E3A8A, #D97706)" },
      { name: "Émeraude & Corail", gradient: "linear-gradient(135deg, #065F46, #DC2626)" }
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    unavailableSizes: [],
    featured: true
  },
  {
    id: 4,
    name: "Ceinture Cuir Tressé",
    subtitle: "Artisanat Cuir",
    category: "Accessoire",
    categoryTag: "Maroquinerie Artisanale",
    price: 22000,
    oldPrice: 30000,
    rating: 4.7,
    reviews: 64,
    img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=900&h=1200&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=900&h=1200&fit=crop"
    ],
    badge: "-27%",
    variant: "Caramel · Taille 90cm",
    editionBadge: "Accessoire Noble",
    serialNumber: "N° 112 / 300",
    inStockCount: 22,
    deliveryTime: "⚡ Livraison 24h Abidjan",
    story: "Ceinture en cuir pleine fleur de zébu tanné végétalement dans le Nord de la Côte d'Ivoire. Tressage main méticuleux avec boucle en laiton massif patiné à l'ancienne.",
    craftsmanship: [
      {
        icon: "🐂",
        title: "Cuir pleine fleur de zébu",
        desc: "Tannage végétal sans chrome pour une souplesse exceptionnelle"
      },
      {
        icon: "🪙",
        title: "Boucle en laiton coulé",
        desc: "Finitions brossées résistantes à l'oxydation"
      }
    ],
    colors: [
      { name: "Caramel", gradient: "linear-gradient(135deg, #A76229, #78350F)" },
      { name: "Ébène Profond", gradient: "linear-gradient(135deg, #27272A, #18181B)" },
      { name: "Cognac Havane", gradient: "linear-gradient(135deg, #B45309, #854D0E)" }
    ],
    sizes: ["85cm", "90cm", "95cm", "100cm", "110cm"],
    unavailableSizes: [],
    featured: false
  },
  {
    id: 5,
    name: "Babouche Artisanale",
    subtitle: "Cuir & Tissu",
    category: "Chaussures",
    categoryTag: "Chaussant Artisanal",
    price: 38000,
    oldPrice: 52000,
    rating: 4.8,
    reviews: 42,
    img: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=900&h=1200&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=900&h=1200&fit=crop"
    ],
    badge: "-27%",
    variant: "Marron · Pointure 43",
    editionBadge: "Confort Royal",
    serialNumber: "N° 045 / 100",
    inStockCount: 11,
    deliveryTime: "⚡ Livraison 48h Abidjan",
    story: "Babouche cousue main par les maîtres bottiers de Treichville. Semelle en cuir rembourrée d'un coussin ergonomique et empeigne brodée aux motifs ancestraux pour un confort raffiné en toute circonstance.",
    craftsmanship: [
      {
        icon: "👞",
        title: "Couture Goodyear artisanale",
        desc: "Assemblage traditionnel garantissant durabilité et souplesse"
      },
      {
        icon: "🪶",
        title: "Semelle intérieure matelassée",
        desc: "Confort de marche pensé pour les longues cérémonies"
      }
    ],
    colors: [
      { name: "Marron Cacao", gradient: "linear-gradient(135deg, #5C3A1E, #3F2A1C)" },
      { name: "Noir Onyx", gradient: "linear-gradient(135deg, #1C1C1E, #2C2C2E)" },
      { name: "Sable Doré", gradient: "linear-gradient(135deg, #E8D8B8, #C8A44A)" }
    ],
    sizes: ["40", "41", "42", "43", "44", "45"],
    unavailableSizes: [],
    featured: false
  },
  {
    id: 6,
    name: "Grand Boubou Sénégalais",
    subtitle: "Broderie 3 Pièces",
    category: "Homme",
    categoryTag: "Haute Couture Traditionnelle",
    price: 149000,
    oldPrice: 210000,
    rating: 5.0,
    reviews: 88,
    img: "https://images.unsplash.com/photo-1594938298603-c8148c4b4268?w=900&h=1200&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1594938298603-c8148c4b4268?w=900&h=1200&fit=crop",
      "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=900&h=1200&fit=crop"
    ],
    badge: "-29%",
    variant: "Bleu Roi · Taille XL",
    editionBadge: "Haute Couture",
    serialNumber: "N° 019 / 80",
    inStockCount: 6,
    deliveryTime: "⚡ Livraison 24h Abidjan",
    story: "L'apogée du raffinement vestimentaire ouest-africain. Ensemble 3 pièces comprenant le grand boubou flottant, la tunique intérieure et le pantalon assorti, orné de broderies ajourées exécutées avec virtuosité.",
    craftsmanship: [
      {
        icon: "👑",
        title: "Ensemble 3 Pièces Complet",
        desc: "Boubou extérieur ample, tunique chemise et pantalon traditionnel"
      },
      {
        icon: "🧵",
        title: "Broderie ajourée au point de croix",
        desc: "Plus de 30 000 points brodés avec une symétrie mathématique"
      },
      {
        icon: "🎖️",
        title: "Bassin Getzner d'Autriche",
        desc: "Tissu d'importation certifié résistant au froissement"
      }
    ],
    colors: [
      { name: "Bleu Roi", gradient: "linear-gradient(135deg, #1E3A8A, #172554)" },
      { name: "Blanc Immaculé", gradient: "linear-gradient(135deg, #FFFFFF, #E2E8F0)" },
      { name: "Vert Bouteille Imperial", gradient: "linear-gradient(135deg, #14532D, #052E16)" }
    ],
    sizes: ["M", "L", "XL", "XXL"],
    unavailableSizes: [],
    featured: true
  }
];

export const SLIDES = [
  {
    id: 1,
    name: "Agbada Kente Royal",
    category: "ÉDITION LIMITÉE",
    price: 124000,
    oldPrice: 175000,
    img: "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=1400&h=900&fit=crop",
    bgPos: "center 30%",
    tagline: "L'incarnation de la majesté royale d'Afrique de l'Ouest"
  },
  {
    id: 3,
    name: "Pagne Wax Ensemble",
    category: "TISSU ICÔNE",
    price: 76000,
    oldPrice: 105000,
    img: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=1400&h=900&fit=crop",
    bgPos: "center 25%",
    tagline: "Élégance féminine et couleurs vibrantes d'Abidjan"
  },
  {
    id: 6,
    name: "Grand Boubou Sénégalais",
    category: "HAUTE COUTURE",
    price: 149000,
    oldPrice: 210000,
    img: "https://images.unsplash.com/photo-1594938298603-c8148c4b4268?w=1400&h=900&fit=crop",
    bgPos: "center 35%",
    tagline: "Finitions d'exception brodées au fil d'or et de soie"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    stars: 5,
    text: "L'Agbada Kente est une merveille. Tissu somptueux, finitions parfaites, je recommande cette boutique les yeux fermés.",
    client: "Mariam K.",
    location: "Abidjan, Cocody Ambassades"
  },
  {
    id: 2,
    stars: 5,
    text: "Qualité exceptionnelle et livraison rapide. La ceinture tressée est devenue mon accessoire préféré.",
    client: "Jean B.",
    location: "Cocody, Côte d'Ivoire"
  },
  {
    id: 3,
    stars: 4,
    text: "Très belle finition du boubou, coloris authentiques et service client chaleureux et à l'écoute.",
    client: "Awa S.",
    location: "Dakar, Sénégal"
  }
];

export const DELIVERY_OPTIONS: DeliveryOption[] = [
  {
    id: 'express_abidjan',
    name: 'Express Abidjan',
    desc: 'Livraison en 24h dans toutes les communes d\'Abidjan',
    price: 0
  },
  {
    id: 'interieur_ci',
    name: 'Intérieur CI',
    desc: 'Yamoussoukro, Bouaké, San-Pédro, Korhogo… (3–5j)',
    price: 2500
  },
  {
    id: 'sous_region_cedeao',
    name: 'Sous-région CEDEAO',
    desc: 'Sénégal, Mali, Burkina Faso, Ghana, Togo, Bénin… (7–12j)',
    price: 5000
  }
];

export const PAYMENT_METHODS: PaymentMethod[] = [
  { id: 'wave', name: 'Wave', icon: '🌊', desc: 'Paiement sans frais instantané' },
  { id: 'orange_money', name: 'Orange Money', icon: '🟠', desc: 'Code marchand CI & International' },
  { id: 'mtn_momo', name: 'MTN MoMo', icon: '🟡', desc: 'Recharge sécurisée' },
  { id: 'visa_mastercard', name: 'Carte Visa', icon: '💳', desc: 'Carte bancaire sécurisée SSL' }
];

export const PROMO_CODES: Record<string, PromoCode> = {
  ALAFIA15: {
    code: 'ALAFIA15',
    discountPercentage: 15,
    description: 'Code appliqué · 15% de réduction'
  },
  BOUTIQUE10: {
    code: 'BOUTIQUE10',
    discountPercentage: 10,
    description: 'Bienvenue · 10% de réduction'
  },
  BIENVENUE10: {
    code: 'BIENVENUE10',
    discountPercentage: 10,
    description: 'Bienvenue · 10% de réduction'
  },
  ABIDJAN20: {
    code: 'ABIDJAN20',
    discountPercentage: 20,
    description: 'Privilège Atelier · 20% de réduction'
  }
};

export const formatPrice = (price: number): string => {
  return price.toLocaleString('fr-FR') + ' F';
};

export const formatPriceFull = (price: number): string => {
  return price.toLocaleString('fr-FR') + ' F CFA';
};
