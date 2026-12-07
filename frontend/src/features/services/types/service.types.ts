export interface ServiceLogo {
  src: string;
  alt: string;
}

export interface ServiceFeature {
  title: string;
  description: string;
}

export interface ServiceIt {
  id: string;
  title: string;
  Description: string;
  imageUrl: string;
  logos?: ServiceLogo[];
  /** Accroche affichée sur la page de détail. */
  tagline: string;
  /** Présentation détaillée du service. */
  longDescription: string;
  /** Prestations concrètes proposées. */
  features: ServiceFeature[];
  /** Points forts / bénéfices pour le client. */
  benefits: string[];
}
