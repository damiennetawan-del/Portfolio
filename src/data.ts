import { CommunityExperience, Project, ResumeItem, Service, Skill } from './types';

const profileImage = new URL('./assets/images/moi.jpeg', import.meta.url).href;
const cvUrl = new URL('./assets/images/CV (3).pdf', import.meta.url).href;
const pharmashopImage = new URL('./assets/images/project_pharmashop_1783801781216.jpg', import.meta.url).href;
const cuisineImage = new URL('./assets/images/project_cuisine_1783801797051.jpg', import.meta.url).href;

export const PERSONAL_INFO = {
  name: 'Damienne S. TAWAN',
  firstName: 'Damienne',
  lastName: 'TAWAN',
  role: 'Python/Django & WordPress Developer',
  subRole: 'Étudiante en informatique de gestion à l’IUT de Parakou',
  shortBio: 'Je conçois des sites et applications web avec Python, Django et WordPress, et j’explore aussi des outils frontend et backend.',
  bio: 'Étudiante en informatique de gestion à l’IUT de Parakou, je m’oriente vers le développement web avec Python, Django et WordPress. J’utilise aussi React, TypeScript, Vite et Laravel selon les projets. Mon engagement dans des communautés technologiques nourrit mon envie de contribuer à des solutions numériques utiles et de progresser par la pratique.',
  address: 'Parakou, Bénin',
  email: 'damiennetawan@gmail.com',
  profileImage,
  cvUrl,
  linkedinUrl: 'https://www.linkedin.com/in/damienne-tawan-781214359?utm_source=share_via&utm_content=profile&utm_medium=member_android'
};

export const RESUME_ITEMS: ResumeItem[] = [
  {
    id: 'education-iut',
    title: 'Informatique de gestion',
    subtitle: 'Formation en cours',
    location: 'IUT de Parakou · Bénin',
    description: 'Un parcours qui associe informatique et gestion, avec un intérêt particulier pour la conception de solutions web.',
    category: 'education'
  },
  {
    id: 'certification-python',
    title: 'Certification Python',
    subtitle: 'freeCodeCamp',
    location: 'Intitulé exact à confirmer',
    description: 'Certification mentionnée; date et lien de vérification à ajouter.',
    category: 'certification'
  },
  {
    id: 'training-isoc',
    title: 'Création de réseaux communautaires',
    subtitle: 'Formation · ISOC',
    location: 'Intitulé exact à confirmer',
    description: 'Formation suivie dans le cadre d’ISOC. Date et justificatif à ajouter.',
    category: 'training'
  }
];

export const SKILLS: Skill[] = [
  { name: 'Python', description: 'Langage au cœur de mon orientation backend.', category: 'specialty' },
  { name: 'Django', description: 'Framework que j’utilise pour concevoir des applications web.', category: 'specialty' },
  { name: 'WordPress', description: 'Outil de création et de gestion de sites web.', category: 'specialty' },
  { name: 'React', description: 'Bibliothèque pour construire des interfaces web.', category: 'additional' },
  { name: 'TypeScript', description: 'JavaScript typé pour structurer les interfaces.', category: 'additional' },
  { name: 'Vite', description: 'Outil de développement et de build frontend.', category: 'additional' },
  { name: 'Laravel', description: 'Framework PHP pour le développement web.', category: 'additional' }
];

export const SERVICES: Service[] = [
  {
    id: 'wordpress',
    title: 'Sites WordPress',
    description: 'Création ou mise à jour d’un site WordPress adapté à votre activité.',
    value: 'Présenter vos services et vos informations dans un espace clair, facile à faire évoluer.'
  },
  {
    id: 'django',
    title: 'Applications web Django',
    description: 'Développement d’applications web avec Python et Django, selon le besoin défini.',
    value: 'Structurer les données et les fonctionnalités autour d’un usage concret.'
  },
  {
    id: 'backend',
    title: 'Développement backend',
    description: 'Mise en place de la logique côté serveur pour une solution web.',
    value: 'Relier les fonctionnalités et les données de votre application de façon cohérente.'
  },
  {
    id: 'evolution',
    title: 'Évolution de solutions web',
    description: 'Amélioration ciblée d’un site ou d’une application web existante.',
    value: 'Faire évoluer l’existant sans repartir de zéro, en fonction de vos priorités.'
  }
];

export const PROJECTS: Project[] = [
  {
    id: 'octobre-rose',
    title: 'Octobre Rose',
    category: 'Projet de hackathon',
    description: 'Une idée de plateforme pour rapprocher les organisations de lutte contre le cancer du sein et les femmes qui ont besoin de soutien.',
    problem: 'Les informations sur les activités des associations, ONG et communautés sont dispersées. Certaines femmes concernées rencontrent aussi des difficultés financières pour accéder rapidement aux soins.',
    solution: 'Le projet imagine une plateforme Django qui centralise les activités des organisations participantes et leur permet d’organiser des collectes de fonds.',
    features: ['Fonctionnalités effectivement développées : à préciser.'],
    role: 'Contribution individuelle : à préciser.',
    tech: ['Django'],
    nextSteps: 'Préciser l’état du projet, les fonctionnalités livrées et les prochaines étapes envisagées par l’équipe.'
  },
  {
    id: 'proj-1',
    title: 'Pharmashop',
    category: 'Projet web',
    description: 'Projet de boutique en ligne autour de l’univers pharmaceutique. Le besoin et le périmètre réalisé restent à préciser.',
    problem: 'À renseigner.',
    solution: 'À renseigner.',
    features: ['Fonctionnalités réellement réalisées : à confirmer.'],
    role: 'Rôle personnel : à renseigner.',
    image: pharmashopImage,
    tech: ['Django', 'Bootstrap', 'Figma', 'HTML5', 'CSS3']
  },
  {
    id: 'proj-2',
    title: 'D_S Cuisine',
    category: 'Projet web',
    description: 'Projet web pour une activité de cuisine et traiteur. Le besoin et le périmètre réalisé restent à préciser.',
    problem: 'À renseigner.',
    solution: 'À renseigner.',
    features: ['Fonctionnalités réellement réalisées : à confirmer.'],
    role: 'Rôle personnel : à renseigner.',
    image: cuisineImage,
    tech: ['WordPress', 'WooCommerce', 'HTML5', 'CSS3', 'JavaScript']
  }
];

export const COMMUNITY_EXPERIENCES: CommunityExperience[] = [
  {
    id: 'isoc',
    name: 'ISOC Bénin',
    role: 'Point focal universitaire',
    description: 'Relais entre l’Université de Parakou et ISOC Bénin.'
  },
  {
    id: 'dextrem',
    name: 'Dextrem Hub',
    role: 'Membre et bénévole',
    description: 'Participation aux activités de la communauté et au programme MYD.',
    mediaPlaceholder: 'Vidéo de présentation publiée par Dextrem Hub · lien à ajouter'
  },
  {
    id: 'waxangari',
    name: 'Waxangari Labs',
    role: 'Membre et bénévole',
    description: 'Participation à des formations et activités, ainsi qu’à l’organisation de certaines activités.'
  },
  {
    id: 'tech-link',
    name: 'Tech Link',
    role: 'Membre · pôle Tech Développeur',
    description: 'Engagement au sein du pôle Tech Développeur de la communauté.'
  }
];
