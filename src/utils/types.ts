export type RSVPStatus = 'pending' | 'confirmed' | 'declined';
export type MealChoice =
'Filet Mignon' |
'Herb-Crusted Salmon' |
'Wild Mushroom Risotto' |
'Kids Meal' |
'';

export interface Guest {
  id: string;
  name: string;
  code: string;
  status: RSVPStatus;
  allowedPlusOnes: number;
  email?: string;
  phone?: string;
  mealChoice?: MealChoice;
  dietaryNotes?: string;
  songRequest?: string;
  message?: string;
  plusOnes: PlusOne[];
  tableId?: string;
}

export interface PlusOne {
  id: string;
  name: string;
  mealChoice: MealChoice;
  dietaryNotes?: string;
}

export interface EventSchedule {
  id: string;
  time: string;
  title: string;
  description: string;
  icon: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
}

export interface Accommodation {
  id: string;
  name: string;
  distance: string;
  priceRange: string;
  description: string;
  link: string;
}

export interface Photo {
  id: string;
  url: string;
  category: 'Ceremony' | 'Reception' | 'Behind the Scenes' | 'All';
  author: string;
  approved: boolean;
}

export interface Table {
  id: string;
  number: number;
  capacity: number;
  guestIds: string[];
}