//Liens
export interface NavLiens {
    label: string;
    href: string;
}

export const Nav_LIENS: NavLiens[] = [
    {label: 'ACCUEIL', href: "/" },
    {label: "À PROPOS" , href: "/about"},
    {label: "SERVICES", href: "/services"},
    {label: "CONTACT", href: "/contact"},
]




//Partenaires
export interface PartenaireLogo {
  name: string;
  logoUrl: string;
}

export const PARTNERS_LOGOS: PartenaireLogo[] = [
  { name: 'Partenaire 1', logoUrl: '/images/patenaires/logo1.png' },
  { name: 'Partenaire 2', logoUrl: '/images/patenaires/logo2.png' },
  { name: 'Partenaire 3', logoUrl: '/images/partners/logo3.png' },
  { name: 'Partenaire 4', logoUrl: '/images/partners/logo4.png' },
  { name: 'Partenaire 5', logoUrl: '/images/partners/logo5.png' },
  { name: 'Partenaire 6', logoUrl: '/images/partners/logo6.png' },
  { name: 'Partenaire 7', logoUrl: '/images/partners/logo6.png' },
  { name: 'Partenaire 8', logoUrl: '/images/partners/logo6.png' },

];




//Faq
export interface FaqItem {
  id: number;
  question: string;
  answer: string;
}

export const FAQ_DATA: FaqItem[] = [
  {
    id: 1,
    question: 'Quels services informatiques proposez-vous ?',
    answer:
      'AKAMA GROUPE accompagne votre structure dans le développement d’applications web et mobiles, l’installation de réseaux et téléphonie IP, la vidéosurveillance ainsi que la maintenance de votre parc informatique.',
  },
  {
    id: 2,
    question: 'Comment obtenir un devis ?',
    answer:
      'Vous pouvez demander un devis gratuit directement via le formulaire en bas de page, sur notre page Contact, ou en nous appelant. Notre équipe basée à Abidjan vous répond sous 24h ouvrées.',
  },
  {
    id: 3,
    question: 'Travaillez-vous avec les entreprises et les particuliers ?',
    answer:
      'Oui, nous accompagnons aussi bien les PME, les grandes entreprises et les institutions que les professionnels indépendants et les particuliers en Côte d’Ivoire et dans la sous-région.',
  },
  {
    id: 4,
    question: 'Proposez-vous un suivi et une maintenance après installation ?',
    answer:
      'Tout à fait. Chaque projet déployé bénéficie d’une garantie et nous proposons des contrats de maintenance préventive et curative pour assurer la continuité de vos activités.',
  },
];





