export interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  iconName: string;
  category: 'restorative' | 'cosmetic' | 'preventive' | 'orthodontic' | 'pediatric';
  benefits: string[];
  procedureSteps: string[];
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'clinic' | 'equipment' | 'treatment' | 'patient';
  imageUrl: string;
  caption: string;
}

export interface ReviewItem {
  id: string;
  patientName: string;
  treatment: string;
  rating: number;
  date: string;
  comment: string;
  verified: boolean;
}

export interface AppointmentFormData {
  fullName: string;
  phone: string;
  email: string;
  preferredDate: string;
  preferredTime?: string;
  treatment: string;
  message: string;
}
