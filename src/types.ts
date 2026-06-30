export interface Player {
  id: string;
  name: string;
  position: 'Arquero' | 'Defensor' | 'Mediocampista' | 'Delantero';
  number: number;
  photoUrl: string;
  birthDate?: string;
  nationality?: string;
  goals?: number;
  matches?: number;
}

export interface ClubSettings {
  name: string;
  shortName: string;
  foundedYear: string;
  primaryColor: string; // Tailwind color or Hex
  secondaryColor: string;
  badgeUrl: string; // Image URL or customizable preset
  instagramUrl?: string;
}

export interface RegisteredClub {
  id: string;
  name: string;
  shortName: string;
  foundedYear: string;
  primaryColor: string;
  secondaryColor: string;
  badgeUrl: string;
  instagramUrl?: string;
  players: Player[];
  photos: ClubPhoto[];
  notes?: ClubNote[];
}

export interface ClubNote {
  id: string;
  title: string;
  content: string;
  date: string;
}

export interface ClubPhoto {
  id: string;
  url: string;
  description: string;
  date: string;
}

export interface ClubNews {
  id: string;
  title: string;
  summary: string;
  content: string;
  imageUrl: string;
  date: string;
  important: boolean;
}

export type AppRole = 'admin' | 'fan';

export interface UserSession {
  email: string;
  role: AppRole;
  fullName: string;
}

export interface UserAccount {
  email: string;
  fullName: string;
  passwordHash: string; // Storing plain text or basic string for local mock persistence
  role: AppRole;
}

