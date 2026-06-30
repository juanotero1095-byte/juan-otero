import { Player, ClubSettings, ClubPhoto, RegisteredClub } from './types';

export const INITIAL_CLUB_SETTINGS: ClubSettings = {
  name: "Club Atlético Imperial",
  shortName: "C.A. Imperial",
  foundedYear: "1924",
  primaryColor: "#0A0A0A", // Negro
  secondaryColor: "#DC2626", // Rojo
  badgeUrl: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=150&auto=format&fit=crop&q=80",
  instagramUrl: "https://instagram.com/caimperial"
};

export const INITIAL_PLAYERS: Player[] = [];

export const INITIAL_PHOTOS: ClubPhoto[] = [];

export const INITIAL_REGISTERED_CLUBS: RegisteredClub[] = [
  {
    id: "club_imperial",
    name: "Club Atlético Imperial",
    shortName: "C.A. Imperial",
    foundedYear: "1924",
    primaryColor: "#0A0A0A", // Negro
    secondaryColor: "#DC2626", // Rojo
    badgeUrl: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=150&auto=format&fit=crop&q=80",
    instagramUrl: "https://instagram.com/caimperial",
    players: [],
    photos: [],
    notes: [
      {
        id: "note_1",
        title: "¡Bienvenidos al nuevo portal!",
        content: "Este es el portal deportivo de nuestro club. Los administradores pueden subir fotos del plantel, cargar novedades y editar los colores del club directamente desde el panel.",
        date: "2026-06-29"
      }
    ]
  },
  {
    id: "deportivo_fenix",
    name: "Deportivo Fénix",
    shortName: "D. Fénix",
    foundedYear: "1982",
    primaryColor: "#000000", // Negro Puro
    secondaryColor: "#EF4444", // Rojo Brillante
    badgeUrl: "https://images.unsplash.com/photo-1518063319789-7217e6706b04?w=150&auto=format&fit=crop&q=80",
    instagramUrl: "https://instagram.com/depfenix",
    players: [],
    photos: [],
    notes: []
  },
  {
    id: "patria_fc",
    name: "Patria Fútbol Club",
    shortName: "Patria F.C.",
    foundedYear: "2010",
    primaryColor: "#171717", // Negro Carbón
    secondaryColor: "#B91C1C", // Rojo Oscuro
    badgeUrl: "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=150&auto=format&fit=crop&q=80",
    instagramUrl: "https://instagram.com/patriafc",
    players: [],
    photos: [],
    notes: []
  }
];
