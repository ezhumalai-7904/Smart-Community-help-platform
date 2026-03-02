export interface Request {
  id: string;
  type: 'blood' | 'food' | 'ambulance' | 'shelter' | 'medical' | 'other';
  title: string;
  description: string;
  location: string;
  city: string;
  priority: 'low' | 'medium' | 'high';
  status: 'pending' | 'accepted' | 'completed';
  createdAt: Date;
  userName: string;
  userScore: number;
  isEmergency: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  city: string;
  role: 'volunteer' | 'requester';
  trustScore: number;
  badge: string;
  helpedCount: number;
  requestsCreated: number;
  avatar: string;
}

export interface City {
  id: string;
  name: string;
  activeRequests: number;
  volunteers: number;
}

export const cities: City[] = [
  { id: '1', name: 'New York', activeRequests: 24, volunteers: 156 },
  { id: '2', name: 'Los Angeles', activeRequests: 18, volunteers: 142 },
  { id: '3', name: 'Chicago', activeRequests: 15, volunteers: 98 },
  { id: '4', name: 'Houston', activeRequests: 12, volunteers: 87 },
  { id: '5', name: 'Phoenix', activeRequests: 9, volunteers: 65 },
  { id: '6', name: 'San Francisco', activeRequests: 21, volunteers: 178 },
];

export const mockRequests: Request[] = [
  {
    id: '1',
    type: 'blood',
    title: 'Urgent: O+ Blood Needed',
    description: 'Need O+ blood for emergency surgery at Memorial Hospital',
    location: '123 Main St',
    city: 'New York',
    priority: 'high',
    status: 'pending',
    createdAt: new Date(Date.now() - 1000 * 60 * 15),
    userName: 'Sarah Johnson',
    userScore: 95,
    isEmergency: true,
  },
  {
    id: '2',
    type: 'food',
    title: 'Food for Homeless Shelter',
    description: 'Need meals for 50 people at the downtown shelter',
    location: '456 Oak Ave',
    city: 'New York',
    priority: 'medium',
    status: 'pending',
    createdAt: new Date(Date.now() - 1000 * 60 * 45),
    userName: 'Michael Chen',
    userScore: 88,
    isEmergency: false,
  },
  {
    id: '3',
    type: 'ambulance',
    title: 'Medical Transport Required',
    description: 'Elderly patient needs transport to dialysis center',
    location: '789 Pine Rd',
    city: 'New York',
    priority: 'high',
    status: 'accepted',
    createdAt: new Date(Date.now() - 1000 * 60 * 30),
    userName: 'Emily Rodriguez',
    userScore: 92,
    isEmergency: true,
  },
  {
    id: '4',
    type: 'shelter',
    title: 'Temporary Shelter Needed',
    description: 'Family displaced by fire needs temporary housing',
    location: '321 Elm St',
    city: 'New York',
    priority: 'high',
    status: 'pending',
    createdAt: new Date(Date.now() - 1000 * 60 * 60),
    userName: 'David Kim',
    userScore: 90,
    isEmergency: false,
  },
  {
    id: '5',
    type: 'medical',
    title: 'Medical Supplies Needed',
    description: 'Wheelchair and crutches needed for recovery patient',
    location: '555 Maple Dr',
    city: 'New York',
    priority: 'low',
    status: 'pending',
    createdAt: new Date(Date.now() - 1000 * 60 * 90),
    userName: 'Jennifer Park',
    userScore: 85,
    isEmergency: false,
  },
  {
    id: '6',
    type: 'other',
    title: 'Elderly Care Assistance',
    description: 'Need volunteer to help elderly person with grocery shopping',
    location: '999 Cedar Ln',
    city: 'New York',
    priority: 'low',
    status: 'completed',
    createdAt: new Date(Date.now() - 1000 * 60 * 120),
    userName: 'Robert Lee',
    userScore: 78,
    isEmergency: false,
  },
];

export const mockUser: User = {
  id: 'user1',
  name: 'Alex Thompson',
  email: 'alex.thompson@example.com',
  city: 'New York',
  role: 'volunteer',
  trustScore: 94,
  badge: 'Community Guardian',
  helpedCount: 47,
  requestsCreated: 12,
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex',
};

export const activityTimeline = [
  {
    id: '1',
    type: 'helped',
    description: 'Helped with blood donation request',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2),
    points: 15,
  },
  {
    id: '2',
    type: 'created',
    description: 'Created food assistance request',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24),
    points: 5,
  },
  {
    id: '3',
    type: 'helped',
    description: 'Provided medical transport',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 48),
    points: 20,
  },
  {
    id: '4',
    type: 'badge',
    description: 'Earned "Community Guardian" badge',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 72),
    points: 50,
  },
];
