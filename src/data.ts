// Contenu de la page. Source : Présentation officielle de Juna Eats - Décembre 2026.
// Les plats et restaurants du simulateur sont des exemples illustratifs.

export const LINKS = {
  playStore: 'https://play.google.com/store/apps/details?id=com.junaeats.app',
  web: 'https://junaeats.com',
  juna: 'https://junaeats.com/juna',
  providerRegister: 'https://junaeats.com/auth/provider/register',
  qresto: 'https://qresto.junaeats.com',
};

export type Dish = {
  id: string;
  name: string;
  restaurant: string;
  image?: string;
  tone: 'green' | 'orange' | 'sand' | 'leaf';
  tag: string;
};

export const DISHES: Dish[] = [
  { id: 'poulet', name: 'Poulet braisé & accompagnement', restaurant: 'Chez Awa', image: '/images/plat-2.webp', tone: 'orange', tag: 'Le plus commandé' },
  { id: 'pate', name: 'Pâte & sauce légumes', restaurant: 'Maquis du Carrefour', image: '/images/plat-1.webp', tone: 'green', tag: 'Fait maison' },
  { id: 'feuilles', name: 'Sauce feuilles & fruits de mer', restaurant: 'La Table de Rose', image: '/images/plat-3.webp', tone: 'sand', tag: 'Spécialité' },
  { id: 'riz', name: 'Riz au gras & poulet', restaurant: 'Saveurs du Quartier', image: '/images/riz-au-gras.webp', tone: 'leaf', tag: 'Rapide' },
  { id: 'attieke', name: 'Attiéké & poulet braisé', restaurant: 'Chez Awa', image: '/images/attieke-poulet.webp', tone: 'sand', tag: 'Ivoirien' },
  { id: 'kedjenou', name: 'Kedjenou de poulet', restaurant: 'Maquis du Carrefour', image: '/images/kedjenou.webp', tone: 'orange', tag: 'Ivoirien' },
];

export const CLIENT_STEPS = [
  { title: 'Tu achètes ton Juna', text: 'Dans l’application, en une fois, en Mobile Money. Un ou plusieurs, comme tu veux.' },
  { title: 'Tu vois tout ce qu’il contient', text: 'Tous les plats inclus, avec leurs restaurants. Pas de formule à composer.' },
  { title: 'Tu commandes quand tu as faim', text: 'Un plat inclus, chez le restaurant de ton choix, en livraison ou en retrait selon le restaurant.' },
  { title: 'Tu montres, tu confirmes', text: 'Tu présentes ta commande dans l’application au moment de la remise, puis tu confirmes la réception.' },
  { title: 'Tu gardes un œil sur ton pass', text: 'Plats restants et date de fin toujours affichés. Quand c’est fini, tu en reprends un quand tu veux.' },
];

export const COMPARE_ROWS: { label: string; values: [string, string, string] }[] = [
  { label: 'Plusieurs restaurants', values: ['Oui', 'Non', 'Oui'] },
  { label: 'Un seul paiement pour plusieurs repas', values: ['Non', 'Oui', 'Oui'] },
  { label: 'Jours libres', values: ['Oui', 'Non', 'Oui'] },
  { label: 'Budget connu à l’avance', values: ['Non', 'Oui', 'Oui'] },
  { label: 'Effort pour le restaurant', values: ['Faible', 'Élevé', 'Aucun'] },
];

export const BEFORE_AFTER = {
  client: [
    ['S’engage chez un seul restaurant, sur des jours fixes', 'Choisit chez plusieurs restaurants, les jours qu’il veut'],
    ['Se lasse des mêmes plats', 'Varie selon ses envies, ou garde son plat préféré'],
    ['Perd ses repas quand il est absent', 'Saute les jours qu’il veut pendant la validité du pass'],
  ],
  restaurant: [
    ['Crée et gère ses propres formules', 'Ajoute ses plats et reçoit des commandes, rien de plus'],
    ['Baisse ses prix pour attirer les abonnés', 'Touche 95 % de son prix normal'],
    ['Attend que les clients le trouvent', 'Est mis en avant auprès de clients qui ont déjà payé leurs repas'],
  ],
} as const;

export const FAQ: [string, string][] = [
  ['C’est quoi, exactement, un Juna ?', 'Un pass repas créé et vendu par Juna Eats. Il couvre un nombre de plats défini, choisis parmi une sélection de plusieurs restaurants, et il est valable pendant une durée donnée. Selon le pass, il peut aussi inclure des jus, boissons, desserts ou compléments.'],
  ['Est-ce que je dois manger tous les jours ?', 'Non. Tu manges les jours que tu veux et tu peux en sauter autant que tu veux, tant que ton pass est valide. Aucun jour n’est imposé.'],
  ['Quand commence et se termine mon pass ?', 'La validité commence au paiement réussi. À la date d’expiration, les crédits non utilisés sont perdus : ils ne sont ni reportés ni utilisables ensuite. Sauter un jour ne consomme aucun crédit.'],
  ['Puis-je commander plusieurs plats le même jour ?', 'Oui, jusqu’à utiliser tous tes crédits le même jour si tu le souhaites. Chaque plat complet commandé réserve un crédit.'],
  ['Je peux prendre le même plat à chaque fois ?', 'Oui. Le même plat tous les jours ou un plat différent à chaque fois : c’est toi qui choisis, parmi les plats que ton Juna contient.'],
  ['Comment je paie ?', 'Une seule fois, en Mobile Money, au moment d’acheter ton Juna dans l’application. Ensuite, tes commandes sont simplement déduites de ton pass.'],
  ['Et si le restaurant refuse ou annule ma commande ?', 'Le plat est rendu sur ton Juna. Tu peux le recommander, chez le même restaurant ou un autre.'],
  ['Que se passe-t-il si je ne confirme pas la réception ?', 'La réception peut être confirmée automatiquement 8 heures après la commande, uniquement si le restaurant l’a acceptée avant cette échéance et qu’aucune annulation, réclamation ou mesure de blocage du support ne s’y oppose. Une commande jamais acceptée ne sera pas confirmée automatiquement. En cas d’acceptation après cette échéance, tu dois confirmer la réception ou contacter le support. Tu es informé de cette règle à l’avance.'],
  ['J’ai un iPhone, je peux utiliser Juna ?', 'Oui. L’application Android est sur le Play Store, et la plateforme web junaeats.com est accessible depuis un iPhone.'],
  ['Je suis restaurateur, qu’est-ce que je dois faire ?', 'T’inscrire comme prestataire sur junaeats.com et ajouter tes plats, comme sur Juna Eats. Juna Eats choisit les plats qui entrent dans ses pass, tu reçois des commandes normales et tu touches 95 % du prix de tes plats dont la réception est confirmée. Juna Eats conserve 5 %. Un administrateur regroupe les commandes éligibles et déclenche le versement ou enregistre un règlement externe, après vérification. Aucun versement automatique chaque soir n’est garanti.'],
];
