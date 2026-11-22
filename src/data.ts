import { Project, ResumeItem, Skill, Service } from './types';

const profileImage = new URL('./assets/images/moi.jpeg', import.meta.url).href;
const cvUrl = new URL('./assets/images/CV (3).pdf', import.meta.url).href;
const pharmashopImage = new URL('./assets/images/project_pharmashop_1783801781216.jpg', import.meta.url).href;
const cuisineImage = new URL('./assets/images/project_cuisine_1783801797051.jpg', import.meta.url).href;

export const PERSONAL_INFO = {
  name: 'Damienne S. TAWAN',
  firstName: 'Damienne',
  lastName: 'TAWAN',
  role: 'Développeuse Web',
  subRole: 'Étudiante en Informatique de Gestion',
  bio: "Je suis actuellement étudiante en informatique de gestion à l'IUT (Institut Universitaire de Technologie) de l'Université de Parakou. Je m'intéresse aux technologies. J'accorde aussi une grande importance au travail en équipe et aux échanges avec les autres. Je reste ouverte aux collaborations.",
  birthDate: '21 février 2007',
  address: 'Parakou, Bénin',
  whatsapp: '+229 53707075',
  email: 'damiennetawan@gmail.com',
  phone: '01 40 50 79 58',
  completedProjects: 5,
  profileImage,
  cvUrl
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
  },
  {
    id: 'res-5',
    year: 'De juin à août 2026',
    title: 'Participation au programme MYD',
    subtitle: 'Mentoring Youth in Digital',
    location: 'DEXTREM HUB',
    description: 'Participation au programme MYD (Mentoring Youth in Digital), organisé par Dextrem Hub.',
    category: 'experience'
  },
  {
    id: 'res-6',
    year: 'juin 2026',
    title: 'Point focal ISOC Bénin',
    subtitle: 'Responsabilité associative',
    location: 'ISOC BÉNIN',
    description: "Point focal de l'Internet Society (ISOC) au Bénin.",
    category: 'experience'
  },
  {
    id: 'res-7',
    year: 'juin 2026',
    title: 'Parcours avec Waxangari Labs',
    subtitle: 'Parcours professionnel',
    location: 'WAXANGARI LABS',
    description: 'Parcours avec Waxangari Labs.',
    category: 'experience'
  }
];

export const SKILLS: Skill[] = [
  { name: 'WordPress', level: 90 },
  { name: 'Figma', level: 50 },
  { name: 'HTML5', level: 80 },
  { name: 'CSS3', level: 60 },
  { name: 'Django', level: 60 }
];

export const SERVICES: Service[] = [
  {
    id: 'srv-1',
    title: 'Création de sites web',
    description: 'Vous avez un projet web ? Je le transforme en site simple, pratique, réactif et agréable à utiliser. Contactez-moi pour concrétiser votre projet avec les meilleures technologies du moment.'
  },
  {
    id: 'srv-2',
    title: 'UI/UX Design',
    description: 'Conception de maquettes graphiques claires et modernes sous Figma. Analyse du parcours utilisateur pour des interfaces engageantes, intuitives et mémorables.'
  },
  {
    id: 'srv-3',
    title: 'Développement Back-end',
    description: "Structuration et sécurisation de vos applications web avec le framework Django. Gestion de bases de données, API REST et interfaces d'administration robustes."
  }
];

export const PROJECTS: Project[] = [
  {
    id: 'proj-1',
    title: 'Pharmashop',
    category: 'E-commerce / Médical',
    description: 'Achat de comprimés pharmaceutiques',
    fullDescription: 'Bienvenue sur Pharmashop, votre boutique en ligne spécialisée dans la vente de comprimés et compléments de qualité. Nous sélectionnons avec soin chaque produit pour vous garantir efficacité, sécurité et prix abordables.',
    image: pharmashopImage,
    tech: ['Django','Bootstrap','Figma', 'HTML5', 'CSS3'],
    client: 'Pharmacies de Parakou',
    date: 'Octobre 2025'
  },
  {
    id: 'proj-2',
    title: 'D_S Cuisine',
    category: 'Restauration / Vitrine',
    description: 'Bienvenue chez D_S CUISINE',
    fullDescription: 'Une plateforme en ligne élégante pour commander des plats raffinés et savoureux. Conçue avec un design moderne haut de gamme, permettant de parcourir le menu du chef, de réserver des tables pour vos événements et de passer des commandes en livraison ou à emporter.',
    image: cuisineImage,
    tech: ['WordPress', 'WooCommerce', 'HTML5', 'CSS3', 'JavaScript'],
    client: 'D_S Cuisine & Traiteur',
    date: 'Décembre 2025'
  }
];
