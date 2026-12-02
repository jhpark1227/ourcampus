// User Types
export interface User {
  id: string;
  name: string;
  email: string;
  studentId?: string;
  phone?: string;
}

// Facility Types
export interface Facility {
  id: string;
  name: string;
  category: string;
  building?: string;
  capacity: number;
  description?: string;
  images?: string[];
  location?: string;
  availableTime?: string;
  rating?: number;
}

export interface OperationTime {
  name: string;
  startTime: string;
  endTime: string;
}

export interface BuildingFacility {
  id: number;
  name: string;
  description: string;
  purpose: string;
  item: string;
  caution: string;
  location: string;
  thumbnailImage: string;
  operationTime: OperationTime[];
  building: Building;
}

// Building Types
export interface Building {
  id: number;
  name: string;
  label: string;
  thumbnailImage: string;
  images?: string[];
  latitude: number;
  longitude: number;
  operationTimes?: OperationTime[];
  facilities?: Facility[];
  location?: string;
  description?: string;
}

// Theme Types
export interface Theme {
  id: number;
  name: string;
}

// Reservation Types
export enum ReservationStatus {
  PENDING = 'PENDING',
  CONFIRMED = 'CONFIRMED',
  CANCELLED = 'CANCELLED',
  COMPLETED = 'COMPLETED',
}

export interface Reservation {
  id: string;
  facilityId: string;
  facilityName?: string;
  userId: string;
  date: string;
  startTime: string;
  endTime: string;
  numberOfPeople?: number;
  status: ReservationStatus;
  purpose?: string;
  createdAt?: string;
}

// Review Types
export interface Review {
  id: string;
  facilityId: string;
  userId: string;
  userName?: string;
  rating: number;
  content: string;
  images?: string[];
  createdAt: string;
}

// Notice Types
export enum NoticeType {
  ANNOUNCEMENT = 'ANNOUNCEMENT',
  SYSTEM = 'SYSTEM',
  RESERVATION = 'RESERVATION',
}

export interface Notice {
  id: string;
  type: NoticeType;
  title: string;
  content: string;
  createdAt: string;
  isRead?: boolean;
}

// FAQ Types
export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category?: string;
}

// Inquiry Types
export interface Inquiry {
  id: string;
  userId: string;
  title: string;
  content: string;
  status: 'PENDING' | 'ANSWERED';
  answer?: string;
  createdAt: string;
  answeredAt?: string;
}

// Route Params Types
export interface FacilityParams {
  id: string;
}

export interface BuildingParams {
  id: string;
}
