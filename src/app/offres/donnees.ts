import { charger } from '../stockage';

export const OFFRES = charger('offres', [
    { id: 1, type: 'Formation', titre: 'Développement Full Stack', structure: 'École du code', description: 'Formation pratique au développement web, côté serveur et côté interface.' },
    { id: 2, type: 'Hackathon', titre: 'Hackathon logiciel', structure: 'École du code', description: 'Créez une solution logicielle en équipe.' },
    { id: 3, type: 'Atelier', titre: 'Objets connectés', structure: 'Fablab Solidaire', description: 'Découvrez l’électronique et les objets connectés.' },
    { id: 4, type: 'Incubation', titre: 'Du prototype à l’entreprise', structure: 'Orange Fab', description: 'Transformez votre prototype en produit et créez votre entreprise.' },
]);