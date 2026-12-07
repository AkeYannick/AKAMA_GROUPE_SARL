import { ServiceIt } from '../types/service.types';

export const Service_DATA: ServiceIt[] = [
  {
    id: "dev-web-mobile",
    title: "Développement web et mobile",
    Description:
      "Applications web, mobiles (Android et iOS) et logiciels métier adaptés à vos besoins spécifiques.",
    imageUrl: "/images/services/devBack.jpg",
    tagline: "Des applications qui font grandir votre activité",
    longDescription:
      "Nous concevons des sites web, des applications mobiles Android et iOS ainsi que des logiciels métier sur mesure. De l'analyse de vos besoins au déploiement, nous vous accompagnons à chaque étape pour livrer des outils rapides, sécurisés et évolutifs.",
    features: [
      {
        title: "Sites web & e-commerce",
        description:
          "Sites vitrines, plateformes e-commerce et portails métier pensés pour convertir vos visiteurs.",
      },
      {
        title: "Applications mobiles",
        description:
          "Applications natives et hybrides Android/iOS, testées et publiées sur les stores.",
      },
      {
        title: "Logiciels sur mesure",
        description:
          "ERP, CRM et outils internes alignés sur le fonctionnement réel de vos équipes.",
      },
      {
        title: "API & intégrations",
        description:
          "Connexion de vos services existants (paiement, messagerie, outils tiers) via des API fiables.",
      },
    ],
    benefits: [
      "Design moderne et 100 % responsive",
      "Code sécurisé et documenté",
      "Accompagnement de A à Z",
      "Maintenance et évolutions continues",
    ],
    logos: [
      { src: "/images/logos/logo-android.png", alt: "Android" },
      { src: "/images/logos/logo-apple.png", alt: "iOS" },
      { src: "/images/logos/les-fenetres.png", alt: "Windows" },
    ],
  },
  {
    id: "reseaux-telephonie",
    title: "Réseaux et téléphonie",
    Description:
      "Réseaux filaires et Wi-Fi, câblage structuré et standards téléphoniques IP (VoIP) pour vos bureaux.",
    imageUrl: "/images/services/reseauBack.jpg",
    tagline: "Une infrastructure réseau fiable pour votre entreprise",
    longDescription:
      "Nous installons et sécurisons vos réseaux filaires et Wi-Fi, réalisons votre câblage structuré et déployons des solutions de téléphonie IP (VoIP). Une infrastructure performante, dimensionnée pour la croissance de vos équipes.",
    features: [
      {
        title: "Réseaux filaires & Wi-Fi",
        description:
          "Conception et installation de réseaux performants, avec une couverture Wi-Fi optimisée.",
      },
      {
        title: "Câblage structuré",
        description:
          "Câblage propre et conforme aux normes, organisé pour faciliter la maintenance.",
      },
      {
        title: "Téléphonie IP (VoIP)",
        description:
          "Standards téléphoniques modernes avec appels illimités et gestion simplifiée.",
      },
      {
        title: "Sécurité réseau",
        description:
          "Pare-feu, segmentation et bonnes pratiques pour protéger vos données et vos accès.",
      },
    ],
    benefits: [
      "Infrastructure évolutive",
      "Interventions rapides sur site",
      "Équipements fiables et sécurisés",
      "Réduction des coûts de communication",
    ],
  },
  {
    id: "videosurveillance",
    title: "Vidéosurveillance",
    Description:
      "Caméras IP haute définition pour protéger bureaux, entrepôts et commerces, avec accès à distance sur smartphone.",
    imageUrl: "/images/services/videoBack.jpg",
    tagline: "Gardez un œil sur vos locaux, où que vous soyez",
    longDescription:
      "Protégez vos bureaux, entrepôts et commerces avec des caméras IP haute définition. Nous installons un système complet, discret et accessible à distance depuis votre smartphone, pour surveiller votre activité à tout moment.",
    features: [
      {
        title: "Caméras IP haute définition",
        description:
          "Images nettes de jour comme de nuit, adaptées aux espaces intérieurs et extérieurs.",
      },
      {
        title: "Accès à distance",
        description:
          "Consultation en direct et relecture des enregistrements depuis votre smartphone.",
      },
      {
        title: "Enregistrement sécurisé",
        description:
          "Stockage local ou cloud configuré pour conserver vos images en toute sécurité.",
      },
      {
        title: "Installation professionnelle",
        description:
          "Positionnement des caméras, câblage et configuration réalisés par nos techniciens.",
      },
    ],
    benefits: [
      "Dissuasion et prévention des intrusions",
      "Suivi à distance 24h/24",
      "Installation discrète et durable",
      "Assistance après déploiement",
    ],
  },
  {
    id: "maintenance-it",
    title: "Maintenance et support IT",
    Description:
      "Maintenance préventive et curative, dépannage rapide et gestion de vos postes de travail.",
    imageUrl: "/images/services/maintenanceBaK.jpg",
    tagline: "Votre parc informatique entre de bonnes mains",
    longDescription:
      "Nous prenons en charge votre parc informatique au quotidien : maintenance préventive, dépannage rapide, gestion des postes de travail et assistance aux utilisateurs. Vous restez concentré sur votre métier, nous veillons sur vos outils.",
    features: [
      {
        title: "Maintenance préventive",
        description:
          "Contrôles réguliers et mises à jour pour éviter les pannes avant qu'elles n'arrivent.",
      },
      {
        title: "Dépannage rapide",
        description:
          "Interventions rapides, sur site ou à distance, pour remettre vos équipes au travail.",
      },
      {
        title: "Gestion des postes",
        description:
          "Installation, configuration et suivi de vos ordinateurs et périphériques.",
      },
      {
        title: "Support utilisateurs",
        description:
          "Assistance à distance pour répondre aux questions et résoudre les blocages du quotidien.",
      },
    ],
    benefits: [
      "Continuité de vos activités",
      "Interlocuteur dédié",
      "Réduction des temps d'arrêt",
      "Contrats adaptés à votre taille",
    ],
  },
];
