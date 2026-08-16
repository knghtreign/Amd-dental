export interface Treatment {
  id: string;
  title: string;
  category: string;
  shortDescription: string;
  fullDescription: string;
  duration: string;
  advantages: string[];
  idealFor: string;
  image: string;
  isPopular?: boolean;
}

export interface Doctor {
  id: string;
  name: string;
  role: string;
  qualifications: string;
  experience: string;
  bio: string;
  specializations: string[];
  image: string;
}

export interface Review {
  id: string;
  author: string;
  location: string;
  rating: number;
  date: string;
  treatment: string;
  text: string;
  verified: boolean;
}

export interface Statistic {
  id: string;
  value: number;
  decimals?: number;
  suffix: string;
  label: string;
  description: string;
}

export interface WhyPoint {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface ClinicLocation {
  address: string;
  landmark: string;
  city: string;
  state: string;
  pincode: string;
  phone: string;
  phoneRaw: string;
  whatsapp: string;
  email: string;
  timings: {
    weekdays: string;
    sundays: string;
  };
  rating: number;
  reviewCount: number;
  googleMapsLink: string;
  mapEmbedSrc: string;
}
