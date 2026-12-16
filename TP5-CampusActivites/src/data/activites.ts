
export type Activite = { id: string; titre: string; categorie: string; lieu: string; description: string; capacite: number; inscrits: number; placesRestantes: number; };

export const activites: Activite[] = [
  { id: "a1", titre: "Atelier Expo", categorie: "atelier", lieu: "", description: "", capacite: 12, inscrits: 9, placesRestantes: 3 },
  { id: "a2", titre: "Initiation Git", categorie: "atelier", lieu: "", description: "", capacite: 18, inscrits: 18, placesRestantes: 0 },
  { id: "a3", titre: "Conférence IA", categorie: "conférence", lieu: "", description: "", capacite: 60, inscrits: 45, placesRestantes: 15 },
  { id: "a4", titre: "Visite laboratoire", categorie: "visite", lieu: "", description: "", capacite: 15, inscrits: 12, placesRestantes: 3 },
  { id: "a5", titre: "UX mobile", categorie: "atelier", lieu: "", description: "", capacite: 20, inscrits: 11, placesRestantes: 9 },
  { id: "a6", titre: "Forum stages", categorie: "forum", lieu: "", description: "", capacite: 80, inscrits: 70, placesRestantes: 10 },
];
