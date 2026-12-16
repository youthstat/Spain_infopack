export type CountryCode = 'ES' | 'IT' | 'TR' | 'BG' | 'HR' | 'RO';

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface CountryCohort {
  code: CountryCode;
  name: string;
  roleLabel: string;
  isHost?: boolean;
  organization: string;
  oid: string;
  city: string;
  participantsCount: number;
  ageRequirement: string;
  reimbursementLimit: string;
}

export interface GoalItem {
  id: string;
  tag: string;
  title: string;
}

export interface OutcomeItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  takeawayPoints: string[];
}

export interface AirportRoute {
  id: 'AGP';
  code: 'AGP';
  name: string;
  localName: string;
  transitLine: string;
  transitOperator: string;
  duration: string;
  frequency: string;
  distanceKm: string;
  timetableUrl: string;
  arrivalStop: string;
  arrivalStopMapsUrl: string;
  summary: string;
  steps: string[];
  pinXPercent: number;
  pinYPercent: number;
  origXPercent: number;
  origYPercent: number;
}

export interface ExploreSpot {
  id: string;
  cityId: string;
  name: string;
  cityLabel: string;
  category: 'Host Hub' | 'Andalusia Highlight' | 'Recommended Visit';
  shortNote: string;
  travelTime: string;
  carTime: string;
  busTime: string;
  description: string;
  highlights: string[];
  image: string;
  pinXPercent: number;
  pinYPercent: number;
  origXPercent: number;
  origYPercent: number;
}

export interface PackingItem {
  id: string;
  label: string;
  category: 'Documents & Health' | 'Clothing & Climate' | 'Sessions & Travel';
  note: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface CulturalPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  objectPosition?: string;
}

export interface TeamContact {
  name: string;
  email: string;
  phone?: string;
}
