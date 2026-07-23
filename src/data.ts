import { Project, ResumeItem, Skill, Service } from './types';

export const PERSONAL_INFO = {
  name: 'Damienne TAWAN',
  firstName: 'Damienne',
  lastName: 'TAWAN',
  role: 'Développeuse Web',
  subRole: 'Étudiante en Informatique de Gestion',
  bio: "Je suis actuellement étudiante en informatique de gestion à l'IUT (Institut Universitaire de Technologie) de l'Université de Parakou. Passionnée par les technologies et le développement d'applications, je crée des sites clairs, fonctionnels et adaptés à vos besoins.",
  birthDate: '21 février 2007',
  address: 'Parakou, Bénin',
  whatsapp: '+229 53707075',
  email: 'damiennetawan@gmail.com',
  phone: '01 40 50 79 58',
  completedProjects: 5,
  profileImage: '/src/assets/images/damienne_profile_1783801764094.jpg',
  cvUrl: '#' // We will handle this dynamically
};

export const RESUME_ITEMS: ResumeItem[] = [
  {
    id: 'res-1',
    year: '2023-2024',
    title: 'Baccalauréat Scientifique',
    subtitle: 'Série D',
    location: 'COLLÈGE SAINT AUGUSTIN, NATITINGOU',
    description: "Obtention d'un baccalauréat scientifique-Série D. Ce baccalauréat a ainsi marqué la fin de mes études secondaires avec distinction et passion pour les matières scientifiques.",
    category: 'education'
  },
  {
    id: 'res-2',
    year: '2025',
    title: 'Étudiante en Informatique de Gestion',
    subtitle: 'Diplôme de Technologie',
    location: 'IUT - UNIVERSITÉ DE PARAKOU',
    description: "Début de mon parcours académique supérieur, spécialisé dans la gestion de l'information, l'analyse des systèmes, la programmation et la mise en œuvre de solutions logicielles d'entreprise.",
    category: 'education'
  },
  {
    id: 'res-3',
    year: '2025',
    title: 'Développement Web - WordPress',
    subtitle: 'Formation Certifiante',
    location: 'FORMATION EN PRÉSENTIEL',
    description: "Apprentissage approfondi de la création et gestion de sites web professionnels avec WordPress : personnalisation de thèmes, gestion des extensions, SEO local et création de boutiques e-commerce.",
    category: 'experience'
  },
  {
    id: 'res-4',
    year: '2025-2026',
    title: 'Développement Web - Django',
    subtitle: 'Formation Avancée',
    location: 'FORMATION EN PRÉSENTIEL',
    description: "Formation en développement d'applications web robustes avec Django (Python). Modélisation de bases de données, architecture MVT, sécurisation des endpoints et intégration fluide de templates Bootstrap / Tailwind.",
    category: 'experience'
  }
];

export const SKILLS: Skill[] = [
  { name: 'WordPress', level: 80 },
  { name: 'Figma', level: 50 },
  { name: 'HTML5', level: 60 },
  { name: 'CSS3', level: 50 },
  { name: 'Django', level: 40 }
];

export const SERVICES: Service[] = [
  {
    id: 'srv-1',
    title: 'Création de sites web',
    description: 'Vous avez un projet web ? Je le transforme en site simple, pratique, réactif et agréable à utiliser. Contactez-moi pour concrétiser votre projet avec les meilleures technologies du moment.',
    iconName: 'Globe'
  },
  {
    id: 'srv-2',
    title: 'UI/UX Design',
    description: 'Conception de maquettes graphiques claires et modernes sous Figma. Analyse du parcours utilisateur pour des interfaces engageantes, intuitives et mémorables.',
    iconName: 'Layout'
  },
  {
    id: 'srv-3',
    title: 'Développement Back-end',
    description: "Structuration et sécurisation de vos applications web avec le framework Django. Gestion de bases de données, API REST et interfaces d'administration robustes.",
    iconName: 'Cpu'
  }
];

export const PROJECTS: Project[] = [
  {
    id: 'proj-1',
    title: 'Pharmashop',
    category: 'E-commerce / Médical',
    description: 'Achat de comprimés pharmaceutiques',
    fullDescription: 'Bienvenue sur Pharmashop, votre boutique en ligne spécialisée dans la vente de comprimés et compléments de qualité. Nous sélectionnons avec soin chaque produit pour vous garantir efficacité, sécurité et prix abordables.',
    image: '/src/assets/images/project_pharmashop_1783801781216.jpg',
    tech: ['WordPress', 'WooCommerce', 'Figma', 'HTML5', 'CSS3'],
    client: 'Pharmacies de Parakou',
    date: 'Octobre 2025'
  },
  {
    id: 'proj-2',
    title: 'D_S Cuisine',
    category: 'Restauration / Vitrine',
    description: 'Bienvenue chez D_S CUISINE',
    fullDescription: 'Une plateforme en ligne élégante pour commander des plats raffinés et savoureux. Conçue avec un design moderne haut de gamme, permettant de parcourir le menu du chef, de réserver des tables pour vos événements et de passer des commandes en livraison ou à emporter.',
    image: '/src/assets/images/project_cuisine_1783801797051.jpg',
    tech: ['Django', 'Bootstrap', 'HTML5', 'CSS3', 'JavaScript'],
    client: 'D_S Cuisine & Traiteur',
    date: 'Décembre 2025'
  }
];
