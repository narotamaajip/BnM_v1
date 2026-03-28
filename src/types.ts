export interface Service {
  id: string;
  name: string;
  duration: string;
  price: number;
  category: 'Tradisional' | 'Sport' | 'Bekam' | 'Add-on';
}

export const SERVICES: Service[] = [
  { id: 'trad-90', name: 'Tradisional Massage', duration: '90 Menit', price: 180000, category: 'Tradisional' },
  { id: 'trad-120', name: 'Tradisional Massage', duration: '120 Menit', price: 230000, category: 'Tradisional' },
  { id: 'sport-60', name: 'Sport Massage', duration: '60 Menit', price: 195000, category: 'Sport' },
  { id: 'bekam-60', name: 'Bekam + Massage', duration: '60 Menit', price: 180000, category: 'Bekam' },
  { id: 'kop', name: 'Kop (Add-on)', duration: '-', price: 40000, category: 'Add-on' },
  { id: 'kerok', name: 'Kerok (Add-on)', duration: '-', price: 40000, category: 'Add-on' },
];

export interface Booking {
  id?: string;
  customerName: string;
  phoneNumber: string;
  gender: 'Male' | 'Female';
  address: string;
  city: string;
  serviceType: string;
  duration: string;
  bookingTime: string;
  therapistGenderPreference: 'Male' | 'Female' | 'Any';
  notes: string;
  totalPrice: number;
  status: 'Pending' | 'Assigned' | 'Completed' | 'Cancelled';
  paymentStatus?: 'Unpaid' | 'Paid';
  assignedTherapistId?: string;
  createdAt: any;
}

export interface Therapist {
  id: string;
  name: string;
  gender: 'Male' | 'Female';
  areas: string[];
  isAvailable: boolean;
}
