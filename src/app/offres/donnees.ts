import { charger } from '../stockage';

export interface Offre {
    id: number;
    type: string;
    titre: string;
    structure: string;
    description: string;
    externe?: boolean;
}

export const OFFRES = charger<Offre[]>('offres', [
    { id: 1, type: 'Stage', titre: 'Développement Full Stack', structure: 'Association Tech Faso', description: 'Stage de développement d\'une application web.', externe: true },
    { id: 2, type: 'Hackathon', titre: 'Hackathon logiciel', structure: 'Association Tech Faso', description: 'Concours de programmation pour les jeunes développeurs.', externe: true },
    { id: 3, type: 'Stage', titre: 'Analyse de données', structure: 'Entreprise Data Solutions', description: 'Stage d\'analyse et visualisation de données.', externe: false },
    { id: 4, type: 'Stage', titre: 'Développement mobile', structure: 'Startup MobileTech', description: 'Stage de développement d\'applications mobiles.', externe: false },
    { id: 5, type: 'Hackathon', titre: 'Concours de cybersécurité', structure: 'Association CyberSafe', description: 'Compétition de cybersécurité pour les étudiants.', externe: true },
    { id: 6, type: 'Stage', titre: 'Développement Front-End', structure: 'Agence Web Creativa', description: 'Stage de développement front-end pour des projets web.', externe: false },
]);