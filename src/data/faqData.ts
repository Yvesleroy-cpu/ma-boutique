export interface FaqItem {
  id: string;
  category: 'confection' | 'livraison' | 'international' | 'service';
  question: string;
  answer: string;
  highlight?: string;
}

export const FAQ_DATA: FaqItem[] = [
  {
    id: 'delais-confection',
    category: 'confection',
    question: 'Quels sont les délais de confection artisanale de nos pièces ?',
    answer: 'Pour les pièces en stock, l’expédition est immédiate (24h à 48h). Pour les confections sur-mesure, broderies d’apparat et commandes personnalisées, nos maîtres tailleurs et brodeurs consacrent 4 à 7 jours ouvrés en atelier afin de garantir des finitions impeccables et un tissage rigoureux.',
    highlight: 'Pièces en stock : 24–48h · Sur-mesure : 4 à 7 jours'
  },
  {
    id: 'livraison-abidjan',
    category: 'livraison',
    question: 'Quelles sont les zones et modalités de livraison à Abidjan ?',
    answer: 'Nous couvrons l’ensemble des communes d’Abidjan (Cocody, Plateau, Zone 4, Marcory, Riviera, Deux-Plateaux, Treichville, Yopougon, etc.). La livraison est effectuée par notre coursier privé en 24h avec possibilité de créneau sur rendez-vous ou remise en main propre à votre domicile/bureau.',
    highlight: 'Toutes communes d\'Abidjan · Remise en main propre sous 24h'
  },
  {
    id: 'livraison-interieur-ci',
    category: 'livraison',
    question: 'Livrez-vous dans les villes de l’intérieur de la Côte d’Ivoire ?',
    answer: 'Oui, nous expédions quotidiennement vers Yamoussoukro, Bouaké, San-Pédro, Korhogo, Daloa, Man et toutes les grandes villes de l’intérieur. Le délai moyen est de 2 à 4 jours ouvrés avec remise sécurisée et notification téléphonique dès l’arrivée du colis.',
    highlight: 'Yamoussoukro, Bouaké, San-Pédro… (2–4 jours)'
  },
  {
    id: 'livraison-international',
    category: 'international',
    question: 'Comment se déroule la livraison internationale (Afrique, Europe, Amérique) ?',
    answer: 'Nos expéditions internationales sont prises en charge par DHL Express et transporteurs agréés partenaires. Vous recevez un numéro de suivi en direct dès le départ d’Abidjan. Délais indicatifs : 4 à 7 jours pour la sous-région CEDEAO, 5 à 8 jours pour l’Europe (France, Belgique, Suisse) et 7 à 10 jours pour l’Amérique du Nord.',
    highlight: 'Suivi DHL Express en temps réel dans plus de 45 pays'
  },
  {
    id: 'retouches-essayages',
    category: 'service',
    question: 'Proposez-vous des retouches ou essayages après réception ?',
    answer: 'Absolument. Si une retouche est nécessaire après réception, vous bénéficiez d’un ajustement gratuit dans nos ateliers d’Abidjan. Pour les clients à l’étranger, notre équipe de stylistes vous guide en visio pour la prise de mesures exacte avant le lancement de la confection.',
    highlight: 'Retouches offertes & accompagnement visio sur-mesure'
  },
  {
    id: 'emballage-authenticite',
    category: 'service',
    question: 'Comment sont protégées et emballées les créations ?',
    answer: 'Chaque habit de cérémonie ou accessoire est soigneusement enveloppé sous papier de soie parfumé et placé dans un coffret de prestige rigide avec certificat d’authenticité signé par l’atelier. Idéal pour offrir ou préserver la tenue dans le temps.',
    highlight: 'Coffret rigide de prestige & certificat d’authenticité inclus'
  }
];
