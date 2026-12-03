import { CommunityExperience, Project, ResumeItem, Service, Skill } from './types';

const profileImage = new URL('./assets/images/moi.jpeg', import.meta.url).href;
const cvUrl = new URL('./assets/images/CV (3).pdf', import.meta.url).href;
const pharmashopImage = new URL('./assets/images/project_pharmashop_1783801781216.jpg', import.meta.url).href;
const budgetImage = new URL('./assets/images/budgetImage.png', import.meta.url).href;
const hackathonImage = new URL('./assets/images/hackathonImage.png', import.meta.url).href;


export const PERSONAL_INFO = {
  name: 'Damienne S. TAWAN',
  firstName: 'Damienne',
  lastName: 'TAWAN',
  role: 'Python/Django & WordPress Developer',
  subRole: 'Étudiante en informatique de gestion à l’IUT de Parakou',
  shortBio: 'Je conçois des sites et applications web avec Python, Django et WordPress, et j’explore aussi des outils frontend et backend.',
  bio: 'Étudiante en informatique de gestion à l’IUT de Parakou, je m’oriente vers le développement web avec Python, Django et WordPress. Je m\'intéresse également aux réseaux informatiques et souhaite approfondir mes connaissances dans ce domaine. Curieuse et passionnée par les nouvelles technologies, je suis constamment motivé par l\'apprentissage, la découverte et le développement de compétences me permettant de concevoir des solutions numériques utiles et adaptées aux besoins des utilisateurs.Mon engagement dans des communautés technologiques nourrit mon envie de contribuer à des solutions numériques utiles et de progresser par la pratique.',
  address: 'Parakou, Bénin',
  email: 'damiennetawan@gmail.com',
  profileImage,
  cvUrl,
  githubUrl: 'https://github.com/damiennetawan-del',
  linkedinUrl: 'https://www.linkedin.com/in/damienne-tawan-781214359?utm_source=share_via&utm_content=profile&utm_medium=member_android'
};

export const RESUME_ITEMS: ResumeItem[] = [
  {
    id: 'education-iut',
    title: 'Informatique de gestion',
    subtitle: 'Formation en cours',
    location: 'IUT de Parakou · Bénin',
    description: 'Ma formation à Institut Universitaire de Technologie (IUT) de Université de Parakou me permet acquérir des compétences théoriques et pratiques dans le domaine de l’informatique, notamment en programmation, en analyse et en conception de systèmes informatiques. Elle me prépare au métier analyste-programmeur, capable d’analyser les besoins, de concevoir et de développer des solutions informatiques adaptées.',
    category: 'education'
  },
  {
    id: 'certification-python',
    title: 'Certification Python',
    subtitle: 'freeCodeCamp',
    location: 'En ligne',
    description: 'Cette formation a permis d\'acquérir des bases solides en programmation avec Python. Elle portait notamment sur les variables, les types de données, les conditions, les boucles, les fonctions, les structures de données, les algorithmes et la programmation orientée objet. Elle m\'a également permis de mettre en pratique ces notions à travers des exercices et des projets concrets afin de développer ma capacité à résoudre des problèmes informatiques.',
    category: 'certification'
  },
  {
    id: 'training-isoc',
    title: 'Création de réseaux communautaires',
    subtitle: 'Formation · ISOC Bénin',
    location: 'En ligne',
    description: 'Cette formation m\'a permis de découvrir les bases de la création et du fonctionnement des réseaux communautaires. Elle m\'a initié aux notions essentielles de connectivité et aux différentes étapes de mise en place d\'un réseau, tout en me sensibilisant à l\'importance de faciliter l\'accès à Internet au sein des communautés.',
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
    role: 'Contribution individuelle : Participation active à la recherche d’idées. Conception de la solution. Réflexion stratégique sur la manière de rendre la solution pertinente et adaptée aux besoins des bénéficiares.',
    image: hackathonImage,
    tech: ['Django', 'Bootstrap', 'Figma', 'HTML5', 'CSS3'],
    nextSteps: 'Poursuivre le développement de la plateforme pour la rendre fonctionnelle et accessible aux organisations et aux femmes concernées. Ajouter des fonctionnalités de collecte de fonds et de suivi des activités.'
  },
  {
    id: 'proj-1',
    title: 'Pharmashop',
    category: 'Projet web',
    description: 'Projet de boutique en ligne autour de l’univers pharmaceutique. Le besoin et le périmètre réalisé restent à préciser.',
    problem: 'Les difficultés à trouver rapidement des médicaments. Le manque des informations sur la disponibilité des produits en pharmacie. Les déplacements inutiles.',
    solution: 'Développer une application web permettant aux utilisateurs de rechercher des médicaments, de consulter les informations disponibles et de faciliter leurs interactions avec les pharmacies.',
    features: ['Fonctionnalités envisagées : Recherche de médicaments. Consultation du catalogue des produits pharmaceutiques. Consultation des informations sur les médicaments. Présentation des pharmacies partenaires. Gestion des produits et des stocks par les administrateurs ou les pharmacies. Gestion des comptes utilisateurs.'],
    role: 'Rôle personnel : Développeuse.',
    image: pharmashopImage,
    tech: ['Django', 'Bootstrap', 'Figma', 'HTML5', 'CSS3']
  },
  {
    id: 'proj-2',
    title: 'Moniteur de budjet personnel',
    category: 'Projet académique',
    description: 'Moniteur de Budget Personnel est une application développée en Python qui permet à un utilisateur de suivre, gérer et contrôler ses finances personnelles.',
    problem: 'Comment permettre à un individu de suivre efficacement ses revenus et ses dépenses afin de mieux gérer son budget personnel ?.',
    solution: 'Développer une application avec Python permettant d’enregistrer les revenus et les dépenses, de suivre l’évolution du budget et obtenir une vue globale de sa situation financière.',
    features: ['Fonctionnalités réellement réalisées : Ajout des différentes sources de revenus. Enregistrement des dépenses. Suivi de l’évolution du budget. Vue globale de la situation financière.'],
    role: 'Rôle personnel : Développeuse.',
    image: budgetImage,
    tech: ['Python', 'Tkinter', 'Matplotlib']
  }
];

export const COMMUNITY_EXPERIENCES: CommunityExperience[] = [
  {
    id: 'isoc',
    name: 'ISOC Bénin',
    role: 'Point focal universitaire',
    description: 'Relais entre l’Université de Parakou et ISOC Bénin. J\'ai suivi des formations d\'initiation à Internet, aux réseaux. Promouvoir les initiatives de l\'organisation, de sensibiliser et de mobiliser les étudiants autour des enjeux liés à Internet, à son développement et à sa gouvernance.'
  },
  {
    id: 'dextrem',
    name: 'Dextrem Hub',
    role: 'Membre et bénévole',
    description: 'Participation au programme MYD. Je m\'engage dans les activités et initiatives de la communauté visant à promouvoir l\'inclusion numérique, le développement des compétences technologiques et l\'innovation. Cet engagement me permet de contribuer à des initiatives à impact communautaire tout en renforçant mes compétences en travail d\'équipe, en collaboration et en engagement associatif.',
  },
  {
    id: 'waxangari',
    name: 'Waxangari Labs',
    role: 'Membre et bénévole',
    description: 'En tant que membre et bénévole de Waxangari Labs, je participe aux activités et initiatives de la communauté, notamment celles visant à promouvoir l\'innovation, le numérique et le partage de connaissances. Cet engagement me permet de développer mon esprit d\'équipe, mon sens du bénévolat et mon intérêt pour les initiatives technologiques à impact social.'
  },
  {
    id: 'tech-link',
    name: 'Tech Link',
    role: 'Membre · pôle Tech Développeur',
    description: 'Engagement au sein du pôle Tech Développeur de la communauté.'
  }
];
