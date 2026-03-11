export interface Client {
  id: string;
  name: string;
  service: string;
  location: string;
  budget: number;
  avatar?: string;
}

export interface Provider {
  id: string;
  name: string;
  rating: number;
  services: string[];
  pricing: number;
  availability: string;
  location: string;
  reviews: number;
  avatar?: string;
  bio?: string;
}

export interface Lead {
  id: string;
  clientId: string;
  service: string;
  location: string;
  budget: number;
  status: 'New' | 'Pending' | 'Confirmed' | 'Completed';
  createdAt: Date;
}

export interface Booking {
  id: string;
  leadId: string;
  providerId: string;
  middlemanId: string;
  clientId: string;
  service: string;
  datetime: Date;
  price: number;
  status: 'Pending' | 'Confirmed' | 'Completed' | 'Cancelled';
  commission: number;
}

export interface NetworkPost {
  id: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  type: 'Lead Share' | 'Provider Request' | 'Partnership';
  content: string;
  service?: string;
  location?: string;
  budget?: number;
  timestamp: Date;
  replies: number;
}

export interface EarningsData {
  date: string;
  amount: number;
}

export const mockClients: Client[] = [
  {
    id: 'c1',
    name: 'Sarah M',
    service: 'Cleaning',
    location: 'Sandton',
    budget: 250,
  },
  {
    id: 'c2',
    name: 'John K',
    service: 'Plumbing',
    location: 'Durban',
    budget: 500,
  },
  {
    id: 'c3',
    name: 'Lisa R',
    service: 'Electrical',
    location: 'Cape Town',
    budget: 400,
  },
  {
    id: 'c4',
    name: 'Michael T',
    service: 'Gardening',
    location: 'Pretoria',
    budget: 300,
  },
];

export const mockProviders: Provider[] = [
  {
    id: 'p1',
    name: 'CleanPro Services',
    rating: 4.7,
    services: ['Cleaning', 'Deep Cleaning', 'Office Cleaning'],
    pricing: 250,
    availability: '08:00-18:00',
    location: 'Sandton',
    reviews: 142,
    bio: 'Professional cleaning services with 5+ years experience',
  },
  {
    id: 'p2',
    name: 'Durban Plumbers',
    rating: 4.9,
    services: ['Plumbing', 'Emergency Repairs', 'Installations'],
    pricing: 500,
    availability: '09:00-17:00',
    location: 'Durban',
    reviews: 203,
    bio: 'Licensed plumbers available for all your plumbing needs',
  },
  {
    id: 'p3',
    name: 'Cape Electricians',
    rating: 4.8,
    services: ['Electrical', 'Wiring', 'Repairs'],
    pricing: 400,
    availability: '07:00-19:00',
    location: 'Cape Town',
    reviews: 178,
    bio: 'Certified electricians with 24/7 emergency service',
  },
  {
    id: 'p4',
    name: 'Garden Masters',
    rating: 4.6,
    services: ['Gardening', 'Landscaping', 'Maintenance'],
    pricing: 300,
    availability: '08:00-16:00',
    location: 'Pretoria',
    reviews: 95,
    bio: 'Transform your outdoor spaces with our expert team',
  },
];

export const mockLeads: Lead[] = [
  {
    id: '001',
    clientId: 'c1',
    service: 'Cleaning',
    location: 'Sandton',
    budget: 250,
    status: 'New',
    createdAt: new Date('2026-03-10T09:00:00'),
  },
  {
    id: '002',
    clientId: 'c2',
    service: 'Plumbing',
    location: 'Durban',
    budget: 500,
    status: 'Pending',
    createdAt: new Date('2026-03-09T14:30:00'),
  },
  {
    id: '003',
    clientId: 'c3',
    service: 'Electrical',
    location: 'Cape Town',
    budget: 400,
    status: 'Confirmed',
    createdAt: new Date('2026-03-08T11:15:00'),
  },
  {
    id: '004',
    clientId: 'c4',
    service: 'Gardening',
    location: 'Pretoria',
    budget: 300,
    status: 'New',
    createdAt: new Date('2026-03-10T10:45:00'),
  },
];

export const mockBookings: Booking[] = [
  {
    id: 'b001',
    leadId: '003',
    providerId: 'p3',
    middlemanId: 'm1',
    clientId: 'c3',
    service: 'Electrical',
    datetime: new Date('2026-03-12T14:00:00'),
    price: 400,
    status: 'Confirmed',
    commission: 40,
  },
];

export const mockNetworkPosts: NetworkPost[] = [
  {
    id: 'n1',
    userId: 'u1',
    userName: 'Thabo M',
    type: 'Lead Share',
    content: 'I have a client looking for premium cleaning services in Sandton. Budget R350. Anyone interested?',
    service: 'Cleaning',
    location: 'Sandton',
    budget: 350,
    timestamp: new Date('2026-03-10T08:30:00'),
    replies: 3,
  },
  {
    id: 'n2',
    userId: 'u2',
    userName: 'Zanele N',
    type: 'Provider Request',
    content: 'Looking for a reliable electrician in Cape Town for ongoing projects. Must have good ratings.',
    service: 'Electrical',
    location: 'Cape Town',
    timestamp: new Date('2026-03-09T16:20:00'),
    replies: 7,
  },
  {
    id: 'n3',
    userId: 'u3',
    userName: 'Sipho K',
    type: 'Partnership',
    content: 'Started a new partnership with a cleaning company. Looking to expand to Johannesburg. DM me!',
    timestamp: new Date('2026-03-09T12:00:00'),
    replies: 12,
  },
  {
    id: 'n4',
    userId: 'u4',
    userName: 'Nomsa P',
    type: 'Lead Share',
    content: 'Urgent: Client needs plumbing repairs in Durban tomorrow morning. R600 budget.',
    service: 'Plumbing',
    location: 'Durban',
    budget: 600,
    timestamp: new Date('2026-03-10T07:45:00'),
    replies: 5,
  },
];

export const mockEarningsData: EarningsData[] = [
  { date: '2026-03-04', amount: 120 },
  { date: '2026-03-05', amount: 200 },
  { date: '2026-03-06', amount: 150 },
  { date: '2026-03-07', amount: 300 },
  { date: '2026-03-08', amount: 250 },
  { date: '2026-03-09', amount: 180 },
  { date: '2026-03-10', amount: 400 },
];

export const mockWeeklyEarnings: EarningsData[] = [
  { date: 'Week 1', amount: 850 },
  { date: 'Week 2', amount: 1200 },
  { date: 'Week 3', amount: 950 },
  { date: 'Week 4', amount: 1400 },
];

export const mockMonthlyEarnings: EarningsData[] = [
  { date: 'Dec', amount: 3200 },
  { date: 'Jan', amount: 4100 },
  { date: 'Feb', amount: 3800 },
  { date: 'Mar', amount: 4400 },
];
