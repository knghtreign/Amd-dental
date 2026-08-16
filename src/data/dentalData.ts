import { Treatment, Doctor, Review, Statistic, WhyPoint, ClinicLocation } from '../types';

export const CLINIC_INFO: ClinicLocation = {
  address: 'BH-68, Sector 70, Noida',
  landmark: 'Near Supertech Capetown & Basai Village Road',
  city: 'Noida',
  state: 'Uttar Pradesh',
  pincode: '201301',
  phone: '+91 99999 70388',
  phoneRaw: '+919999970388',
  whatsapp: '919999970388',
  email: 'contact@amdentalstation.com',
  timings: {
    weekdays: 'Mon – Sat: 10:00 AM – 8:00 PM',
    sundays: 'Sunday: By Prior Appointment'
  },
  rating: 4.9,
  reviewCount: 350,
  googleMapsLink: 'https://maps.google.com/?q=A%26M+Dental+Station+Sector+70+Noida',
  mapEmbedSrc: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3503.7431777271424!2d77.38289457630713!3d28.577488075694248!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cef94e1e03a93%3A0xe54d24268e3daff2!2sA%26M%20Dental%20Station!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin'
};

export const CLINIC_STATS: Statistic[] = [
  {
    id: 'rating',
    value: 4.9,
    decimals: 1,
    suffix: ' ★',
    label: 'Google Patient Rating',
    description: 'Consistently rated 5 stars for painless procedures and clinical precision.'
  },
  {
    id: 'reviews',
    value: 350,
    suffix: '+',
    label: 'Verified 5-Star Reviews',
    description: 'Trusted by families across Noida Sector 70, 74, 75, 76, 77, and Greater Noida.'
  },
  {
    id: 'experience',
    value: 12,
    suffix: '+ Yrs',
    label: 'Clinical Experience',
    description: 'Led by specialist MDS doctors with over a decade of microscopic dental practice.'
  },
  {
    id: 'patients',
    value: 10000,
    suffix: '+',
    label: 'Successful Treatments',
    description: 'From micro-endodontics and implants to painless preventative pediatric care.'
  }
];

export const TREATMENTS: Treatment[] = [
  {
    id: 'root-canal',
    title: 'Microscopic Root Canal Treatment',
    category: 'Endodontics',
    shortDescription: 'Advanced single-sitting or two-sitting root canal treatment performed under high magnification for complete pain relief and tooth preservation.',
    fullDescription: 'Our signature specialty. By utilizing advanced optical magnification, apex locators, and rotary nickel-titanium instruments, we isolate and eliminate infected root pulp with sub-millimeter precision, preserving your natural tooth without discomfort.',
    duration: '45–60 mins / Single Visit',
    advantages: [
      'Over 98% tooth retention rate',
      'Advanced digital apex locators for exact depth',
      'Virtually pain-free local anesthesia protocols',
      'Minimally invasive tissue preservation'
    ],
    idealFor: 'Severe toothache, deep decay, sensitive pulp infection, or trauma.',
    image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=80',
    isPopular: true
  },
  {
    id: 'dental-implants',
    title: 'Permanent Dental Implants',
    category: 'Implantology',
    shortDescription: 'Biocompatible titanium implants and custom monolithic zirconia crowns to permanently replace missing teeth with natural bite strength.',
    fullDescription: 'Replace missing teeth with biocompatible titanium root fixtures topped by custom-shaded zirconia crowns. Designed to look, feel, and function exactly like natural healthy teeth, preventing bone resorption.',
    duration: '2–3 Planned Stages',
    advantages: [
      'Lifelong structural permanence',
      'Restores 100% natural chewing efficiency',
      'Prevents adjacent teeth drifting and jawbone loss',
      'High-grade biocompatible medical titanium'
    ],
    idealFor: 'Single missing tooth, multiple missing teeth, or loose denture replacements.',
    image: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1200&q=80',
    isPopular: true
  },
  {
    id: 'braces-aligners',
    title: 'Orthodontics & Clear Aligners',
    category: 'Orthodontics',
    shortDescription: 'Custom clear invisible aligners and precision ceramic braces to straighten teeth, close gaps, and correct bite misalignment discreetly.',
    fullDescription: 'Custom-designed 3D treatment plans to gently guide teeth into optimal alignment. Choose between virtually invisible removable aligners or low-profile aesthetic ceramic braces.',
    duration: '6–18 Months Treatment',
    advantages: [
      'Discreet, nearly invisible aesthetics',
      'Removable for effortless eating and brushing',
      'Digital 3D simulation of your future smile',
      'Customized comfortable fit without metal sores'
    ],
    idealFor: 'Crowded teeth, gaps, overbites, underbites, and aesthetic smile realignment.',
    image: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1200&q=80',
    isPopular: true
  },
  {
    id: 'crowns-bridges',
    title: 'Zirconia & Ceramic Crowns',
    category: 'Prosthodontics',
    shortDescription: 'Metal-free, ultra-durable zirconia and E-Max ceramic crowns tailored to protect treated teeth and restore pristine aesthetics.',
    fullDescription: 'Custom-milled monolithic zirconia and lithium disilicate crowns designed to seamlessly match the translucency and contour of your adjacent natural teeth.',
    duration: '2 Visits / Digital Impression',
    advantages: [
      'Zero dark metal margin at the gumline',
      'Exceptional fracture resistance and durability',
      'Precision optical shade matching',
      'Protects root canal treated teeth from cracking'
    ],
    idealFor: 'Post-RCT protection, fractured teeth, or large worn restorations.',
    image: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'teeth-cleaning',
    title: 'Ultrasonic Scaling & Polishing',
    category: 'Preventive Care',
    shortDescription: 'Painless ultrasonic deep cleaning to eliminate stubborn tartar, plaque buildup, and surface coffee/tea stains while fortifying gums.',
    fullDescription: 'Gentle ultrasonic waves and fine water mist remove hardened calculus and bacterial biofilm above and below the gumline, preventing periodontitis, bad breath, and bleeding gums.',
    duration: '30–40 mins',
    advantages: [
      'Prevents gum disease and tooth mobility',
      'Instant stain removal and surface polishing',
      'Gentle on enamel with zero scratching',
      'Essential for long-term oral hygiene'
    ],
    idealFor: 'Routine 6-month checkups, bleeding gums, staining, or tartar buildup.',
    image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'cosmetic-dentistry',
    title: 'Cosmetic Smile Design & Whitening',
    category: 'Aesthetic Dentistry',
    shortDescription: 'In-office professional LED teeth whitening, porcelain veneers, and composite edge bonding to deliver a radiant, balanced smile.',
    fullDescription: 'Combining digital smile aesthetics with conservative dentistry. Safely brighten tooth enamel by several shades or repair chipped edges with micro-hybrid composite bonding.',
    duration: '45–60 mins',
    advantages: [
      'Up to 6–8 shades brighter in one session',
      'Enamel-safe, sensitivity-controlled formulation',
      'Conservative composite edge bonding',
      'Natural, balanced illumination without chalkiness'
    ],
    idealFor: 'Discolored enamel, fluorosis stains, chipped edges, or wedding preparations.',
    image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'wisdom-teeth',
    title: 'Painless Wisdom Tooth Extractions',
    category: 'Oral Surgery',
    shortDescription: 'Atraumatic surgical extractions of impacted or painful wisdom teeth with focused local anesthesia and gentle recovery protocols.',
    fullDescription: 'Careful pre-operative radiographic assessment and atraumatic surgical techniques to remove impacted or infected wisdom teeth safely, preserving surrounding bone and nerve structures.',
    duration: '30–45 mins',
    advantages: [
      'Atraumatic bone-preserving techniques',
      'Detailed post-op recovery guidance and medication',
      'Eliminates chronic jaw pain and swelling',
      'Prevents damage to adjacent second molars'
    ],
    idealFor: 'Impacted molars, pericoronitis, localized jaw pain, or crowding pressure.',
    image: 'https://images.unsplash.com/photo-1629909615184-74f495363b67?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'pediatric-dental',
    title: 'Gentle Kids & Pediatric Dentistry',
    category: 'Pediatric Care',
    shortDescription: 'Compassionate, friendly preventive care, fluoride treatments, and painless pit-and-fissure sealants designed to keep children comfortable.',
    fullDescription: 'A warm, stress-free environment crafted to build lifelong positive dental habits for children. We focus on early prevention, painless decay management, and habit counseling.',
    duration: '20–30 mins',
    advantages: [
      'Stress-free, friendly communication style',
      'Protective fluoride and cavity sealants',
      'Preventive guidance for developing jaws',
      'Positive, trauma-free dental experience'
    ],
    idealFor: 'Children of all ages for checkups, cavity prevention, and space maintainers.',
    image: 'https://images.unsplash.com/photo-1588776814546-daab30f310ce?auto=format&fit=crop&w=1200&q=80'
  }
];

export const DOCTORS: Doctor[] = [
  {
    id: 'dr-ashish',
    name: 'Dr. Ashish',
    role: 'Chief Endodontist & Dental Surgeon',
    qualifications: 'BDS, MDS (Conservative Dentistry & Endodontics)',
    experience: '12+ Years Clinical Practice',
    bio: 'Specialist in microscopic root canal treatments, complex endodontic retreatment, and aesthetic smile rehabilitation. Dr. Ashish is recognized for his gentle clinical touch, meticulous attention to detail, and conservative tooth-saving philosophy.',
    specializations: [
      'Microscopic Root Canal Treatment (RCT)',
      'Rotary & Single-Sitting Endodontics',
      'Post & Core Restorations',
      'Full Mouth Aesthetic Rehabilitation'
    ],
    image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 'dr-madhvi',
    name: 'Dr. Madhvi',
    role: 'Senior Dental Surgeon & Orthodontic Care',
    qualifications: 'BDS, MDS',
    experience: '10+ Years Clinical Practice',
    bio: 'Dedicated to comprehensive family dentistry, preventive pediatric care, clear aligners, and painless dental surgery. Dr. Madhvi prioritizes patient comfort, transparent diagnosis, and empathetic care for anxious patients and children.',
    specializations: [
      'Clear Aligners & Malocclusion Care',
      'Preventive & Pediatric Dentistry',
      'Cosmetic Veneers & Teeth Whitening',
      'Preventive Periodontal Maintenance'
    ],
    image: 'https://images.unsplash.com/photo-1594824813589-fb4d7c040d99?auto=format&fit=crop&w=1000&q=80'
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'rev-1',
    author: 'Rajiv Malhotra',
    location: 'Sector 70, Noida',
    rating: 5,
    date: '2 weeks ago',
    treatment: 'Microscopic Root Canal & Crown',
    text: 'I was extremely terrified of getting a root canal done due to a past bad experience elsewhere. Dr. Ashish at A&M Dental Station handled the procedure with such precision and calm that I felt zero pain throughout. The clinic is spotlessly clean and modern.',
    verified: true
  },
  {
    id: 'rev-2',
    author: 'Pooja Srivastava',
    location: 'Supertech Capetown, Noida',
    rating: 5,
    date: '1 month ago',
    treatment: 'Dental Implant & Zirconia Crown',
    text: 'Hands down the best dental clinic in Sector 70 Noida. Got my lower molar implant done here. The explanation before starting the procedure was very transparent, no hidden charges, and the crown fits naturally. Highly recommend!',
    verified: true
  },
  {
    id: 'rev-3',
    author: 'Amitabh Sen',
    location: 'Sector 74, Noida',
    rating: 5,
    date: '1 month ago',
    treatment: 'Teeth Cleaning & Scaling',
    text: 'Very professional doctors and courteous staff. Dr. Madhvi took time to explain proper oral hygiene habits after the cleaning session. The equipment is high-end and hygiene is 10/10.',
    verified: true
  },
  {
    id: 'rev-4',
    author: 'Sunita Verma',
    location: 'Sector 76, Noida',
    rating: 5,
    date: '2 months ago',
    treatment: 'Child Dental Checkup & Sealants',
    text: 'Brought my 7-year-old daughter for her first dental cavity checkup. The doctors were exceptionally friendly and made her feel comfortable immediately without any fear or crying. A true neighborhood gem.',
    verified: true
  },
  {
    id: 'rev-5',
    author: 'Gaurav Khanna',
    location: 'Sector 70, Noida',
    rating: 5,
    date: '3 months ago',
    treatment: 'Wisdom Tooth Extraction',
    text: 'Had an impacted wisdom tooth that was causing unbearable throbbing pain. Dr. Ashish extracted it smoothly in under 20 minutes with zero discomfort. Recovery was smooth with clear instructions.',
    verified: true
  }
];

export const WHY_CHOOSE_POINTS: WhyPoint[] = [
  {
    id: 'why-1',
    title: 'Microscopic & High-Magnification Precision',
    description: 'We perform endodontic and restorative procedures under optical magnification to detect micro-fractures, preserve maximum natural enamel, and ensure long-term clinical success.',
    iconName: 'Microscope'
  },
  {
    id: 'why-2',
    title: 'Gentle, Pain-Managed Anesthesia Protocol',
    description: 'Specialized topical numbing agents and slow, controlled injection techniques ensure that even deep root canal procedures and extractions remain virtually pain-free.',
    iconName: 'HeartPulse'
  },
  {
    id: 'why-3',
    title: 'Hospital-Grade 4-Tier Sterilization',
    description: 'Every handpiece and surgical instrument undergoes multi-stage ultrasonic cleaning and medical autoclave vacuum sterilization with sealed single-use patient pouches.',
    iconName: 'ShieldCheck'
  },
  {
    id: 'why-4',
    title: 'Transparent Diagnostics & Ethical Pricing',
    description: 'Digital X-rays and intra-oral camera images are shared directly on screen with you. We explain every option clearly with no surprise costs or unnecessary treatments.',
    iconName: 'FileCheck'
  }
];
