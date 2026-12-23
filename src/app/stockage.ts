export function charger<T>(cle: string, defaut: T): T {
  const texte = localStorage.getItem(cle);
  return texte ? JSON.parse(texte) : defaut;
}

export function sauver(cle: string, valeur: unknown) {
  localStorage.setItem(cle, JSON.stringify(valeur));
}