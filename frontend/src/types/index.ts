export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  travelStyle?: string;
  budgetRange?: string;
  interests?: string[];
  dietaryNeeds?: string[];
  mobilityNeeds?: string;
  profileImage?: string;
}

export interface Trip {
  id: string;
  userId: string;
  title: string;
  destination: string;
  description?: string;
  startDate: string;
  endDate: string;
  budget?: number;
  travelStyle?: string;
  groupSize: number;
  interests?: string[];
  status: 'planning' | 'ongoing' | 'completed' | 'archived';
  coverImage?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Itinerary {
  id: string;
  tripId: string;
  dayNumber: number;
  date: string;
  title?: string;
  description?: string;
  activityIds?: string[];
}

export interface Activity {
  id: string;
  itineraryId: string;
  title: string;
  description?: string;
  category?: string;
  location?: string;
  latitude?: number;
  longitude?: number;
  startTime?: string;
  endTime?: string;
  duration?: number;
  cost?: number;
  bookingUrl?: string;
  notes?: string;
}

export interface Expense {
  id: string;
  tripId: string;
  category: string;
  description?: string;
  amount: number;
  currency: string;
  date: string;
  paidBy?: string;
}

export interface BudgetAllocation {
  id: string;
  tripId: string;
  category: string;
  allocatedAmount: number;
}

export interface ChatMessage {
  id: string;
  tripId: string;
  userId: string;
  role: 'user' | 'assistant';
  content: string;
  createdAt: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export interface AuthResponse {
  token: string;
  type: string;
  id: string;
  name: string;
  email: string;
  role: string;
}
