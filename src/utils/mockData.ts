import { Guest, EventSchedule, FAQ, Accommodation, Photo, Table } from './types';

export const mockGuests: Guest[] = [
{
  id: 'g1',
  name: 'Eleanor Vance',
  code: 'EV2025',
  status: 'pending',
  allowedPlusOnes: 1,
  plusOnes: []
},
{
  id: 'g2',
  name: 'Theodore Laurence',
  code: 'TL2025',
  status: 'confirmed',
  allowedPlusOnes: 1,
  mealChoice: 'Filet Mignon',
  plusOnes: [
  { id: 'p1', name: 'Amy March', mealChoice: 'Herb-Crusted Salmon' }],

  tableId: 't1'
},
{
  id: 'g3',
  name: 'Elizabeth Bennet',
  code: 'EB2025',
  status: 'pending',
  allowedPlusOnes: 0,
  plusOnes: []
},
{
  id: 'g4',
  name: 'Fitzwilliam Darcy',
  code: 'FD2025',
  status: 'confirmed',
  allowedPlusOnes: 0,
  mealChoice: 'Filet Mignon',
  tableId: 't1'
},
{
  id: 'g5',
  name: 'Emma Woodhouse',
  code: 'EW2025',
  status: 'declined',
  allowedPlusOnes: 1,
  plusOnes: []
},
{
  id: 'g6',
  name: 'George Knightley',
  code: 'GK2025',
  status: 'confirmed',
  allowedPlusOnes: 1,
  mealChoice: 'Wild Mushroom Risotto',
  plusOnes: [],
  tableId: 't2'
},
{
  id: 'g7',
  name: 'Jane Eyre',
  code: 'JE2025',
  status: 'pending',
  allowedPlusOnes: 1,
  plusOnes: []
},
{
  id: 'g8',
  name: 'Edward Rochester',
  code: 'ER2025',
  status: 'confirmed',
  allowedPlusOnes: 0,
  mealChoice: 'Filet Mignon',
  tableId: 't2'
},
{
  id: 'g9',
  name: 'Anne Elliot',
  code: 'AE2025',
  status: 'pending',
  allowedPlusOnes: 1,
  plusOnes: []
},
{
  id: 'g10',
  name: 'Frederick Wentworth',
  code: 'FW2025',
  status: 'confirmed',
  allowedPlusOnes: 0,
  mealChoice: 'Herb-Crusted Salmon',
  tableId: 't3'
}];


export const mockSchedule: EventSchedule[] = [
{
  id: 'e1',
  time: '4:00 PM',
  title: 'The Ceremony',
  description: 'Join us in the Rose Garden as we exchange our vows.',
  icon: 'Heart'
},
{
  id: 'e2',
  time: '5:00 PM',
  title: 'Cocktail Hour',
  description: "Enjoy signature drinks and hors d'oeuvres on the terrace.",
  icon: 'GlassWater'
},
{
  id: 'e3',
  time: '6:30 PM',
  title: 'The Reception',
  description: 'Dinner, toasts, and dancing in the Grand Ballroom.',
  icon: 'Utensils'
},
{
  id: 'e4',
  time: '10:00 PM',
  title: 'After Party',
  description: 'Keep the celebration going with late-night snacks and a DJ.',
  icon: 'Music'
}];


export const mockFAQs: FAQ[] = [
{
  id: 'f1',
  question: 'When is the RSVP deadline?',
  answer:
  'Please RSVP by September 1st, 2025, so we can finalize our numbers with the venue.'
},
{
  id: 'f2',
  question: 'Can I bring a date?',
  answer:
  'If your invitation says "and Guest," then yes! If not, we would prefer if it was just you.'
},
{
  id: 'f3',
  question: 'Are kids welcome?',
  answer:
  'While we love your little ones, our wedding is going to be an adults-only event so that everyone can relax and enjoy the evening.'
},
{
  id: 'f4',
  question: 'What is the dress code?',
  answer:
  'Black Tie Optional. We ask that men wear a tuxedo or a dark suit and tie, and women wear an evening gown or midi-length cocktail dress.'
},
{
  id: 'f5',
  question: 'Will the ceremony be indoors or outdoors?',
  answer:
  'The ceremony will be outdoors in the garden (weather permitting), and the reception will be indoors.'
}];


export const mockAccommodations: Accommodation[] = [
{
  id: 'a1',
  name: 'The Estate Hotel & Spa',
  distance: 'On-site',
  priceRange: '$$$$',
  description:
  'Luxury accommodations right at the venue. Mention our wedding for a 10% discount.',
  link: '#'
},
{
  id: 'a2',
  name: 'Napa Valley Inn',
  distance: '2 miles away',
  priceRange: '$$',
  description:
  'A charming boutique hotel just a short drive from the venue. Shuttle service will be provided.',
  link: '#'
},
{
  id: 'a3',
  name: 'Vineyard Suites',
  distance: '5 miles away',
  priceRange: '$$$',
  description:
  'Spacious suites with vineyard views. Perfect for families or groups.',
  link: '#'
}];


export const mockPhotos: Photo[] = [
{
  id: 'p1',
  url: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&q=80',
  category: 'Ceremony',
  author: 'Official Photographer',
  approved: true
},
{
  id: 'p2',
  url: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80',
  category: 'Reception',
  author: 'Official Photographer',
  approved: true
},
{
  id: 'p3',
  url: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80',
  category: 'Behind the Scenes',
  author: 'Bridesmaid',
  approved: true
},
{
  id: 'p4',
  url: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&q=80',
  category: 'Ceremony',
  author: 'Official Photographer',
  approved: true
},
{
  id: 'p5',
  url: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&q=80',
  category: 'Reception',
  author: 'Groomsman',
  approved: true
},
{
  id: 'p6',
  url: 'https://images.unsplash.com/photo-1532712938310-34cb3982ef74?auto=format&fit=crop&q=80',
  category: 'Behind the Scenes',
  author: 'Official Photographer',
  approved: true
}];


export const mockTables: Table[] = [
{ id: 't1', number: 1, capacity: 8, guestIds: ['g2', 'g4'] },
{ id: 't2', number: 2, capacity: 8, guestIds: ['g6', 'g8'] },
{ id: 't3', number: 3, capacity: 8, guestIds: ['g10'] },
{ id: 't4', number: 4, capacity: 8, guestIds: [] }];