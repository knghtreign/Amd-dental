import { ServiceItem, GalleryItem, ReviewItem } from '../types';

export const CLINIC_INFO = {
  name: "A&M Dental Station",
  tagline: "Advanced Dentistry, Delivered with Care",
  heroSubtitle: "Precision-driven dental care for adults and children — gentle, ethical, and trusted.",
  heroAdditionalText: "From routine check-ups to advanced microscopic dentistry, we treat every smile with attention and compassion.",
  address: "BH-68, Sector 70, Noida, Basi Bahuddin Nagar, Uttar Pradesh 201301, India",
  area: "Sector 70, Noida",
  phoneDisplay: "099999 70388",
  phoneRaw: "09999970388",
  whatsappNumber: "919999970388",
  whatsappFormatted: "+91 99999 70388",
  email: "info@amdentalstation.com",
  currentWebsite: "amdentalstation.com",
  googleMapsUrl: "https://maps.google.com/?q=A%26M+Dental+Station+BH-68+Sector+70+Noida",
  mapsEmbedIframe: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3503.456789012345!2d77.3820!3d28.5830!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce5d31234567f%3A0x123456789abcdef!2sBH-68%2C%20Sector%2070%2C%20Noida%2C%20Uttar%20Pradesh%20201301!5e0!3m2!1sen!2sin!4v1680000000000!5m2!1sen!2sin",
  openingHours: [
    { days: "Monday - Saturday", hours: "10:00 AM – 8:30 PM" },
    { days: "Sunday", hours: "By Prior Appointment Only" }
  ]
};

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: "root-canal",
    title: "Root Canal Treatment",
    shortDesc: "Painless and precise root canal treatment to save infected teeth and relieve dental pain.",
    fullDesc: "At A&M Dental Station, root canal therapy is performed using high-precision rotary endodontics and magnification to ensure thorough cleaning, disinfection, and sealing of the root canal system with minimal discomfort.",
    iconName: "Activity",
    category: "restorative",
    benefits: [
      "Relieves severe toothaches and sensitivity",
      "Saves your natural tooth from extraction",
      "Performed under local anesthesia for a painless experience",
      "Restores normal chewing function and biting force"
    ],
    procedureSteps: [
      "Comprehensive digital X-ray evaluation",
      "Local anesthesia application for complete comfort",
      "Removal of infected pulp with rotary instruments",
      "Disinfection and sealing of canals",
      "Custom crown placement for structural strength"
    ]
  },
  {
    id: "dental-implants",
    title: "Dental Implants",
    shortDesc: "Permanent and natural-looking replacement for missing teeth using advanced implant solutions.",
    fullDesc: "Restore your confidence and chewing ability with titanium dental implants that integrate seamlessly with your jawbone, offering the look, feel, and function of natural teeth.",
    iconName: "ShieldCheck",
    category: "restorative",
    benefits: [
      "Permanent replacement solution for missing teeth",
      "Preserves adjacent healthy teeth without filing",
      "Prevents jawbone loss and maintains facial structure",
      "Natural aesthetic appearance and high stability"
    ],
    procedureSteps: [
      "CBCT / 3D imaging & bone density assessment",
      "Precision surgical implant placement",
      "Healing period for osseointegration",
      "Custom crown attachment for a complete smile"
    ]
  },
  {
    id: "braces-aligners",
    title: "Braces & Aligners",
    shortDesc: "Orthodontic treatment using braces and clear aligners to correct misaligned teeth and improve your smile.",
    fullDesc: "Achieve a straight, healthy smile with our custom orthodontic solutions ranging from traditional ceramic or metal braces to virtually invisible clear aligner systems.",
    iconName: "Smile",
    category: "orthodontic",
    benefits: [
      "Corrects overcrowding, gaps, and bite misalignments",
      "Options for invisible clear aligners or discreet ceramic braces",
      "Improves long-term oral hygiene and bite alignment",
      "Tailored treatment plans for teenagers and adults"
    ],
    procedureSteps: [
      "Digital intraoral scan & smile assessment",
      "Custom treatment simulation and planning",
      "Appliance fitting or aligner tray delivery",
      "Periodic progress adjustments and retention"
    ]
  },
  {
    id: "pediatric-dentistry",
    title: "Pediatric Dentistry",
    shortDesc: "Gentle and friendly dental care tailored specifically for children to build healthy lifelong habits.",
    fullDesc: "We create a warm, anxiety-free environment for kids, offering preventive sealants, cavity fillings, fluoride therapy, and habit counseling with utmost patience.",
    iconName: "HeartHandshake",
    category: "pediatric",
    benefits: [
      "Gentle and cheerful approach to eliminate dental fear",
      "Preventive fluoride applications & dental sealants",
      "Early evaluation of jaw growth and tooth eruption",
      "Educational guidance for parents on childhood oral health"
    ],
    procedureSteps: [
      "Playful orientation to acclimatize the young patient",
      "Gentle examination & ultrasonic cleaning if needed",
      "Protective sealant application on deep grooves",
      "Fun preventive oral health education"
    ]
  },
  {
    id: "cosmetic-dentistry",
    title: "Cosmetic Dentistry & Whitening",
    shortDesc: "Professional teeth whitening, veneers, and smile design to enhance your smile's natural brilliance.",
    fullDesc: "Transform discolored, chipped, or uneven teeth into a radiant smile with safe in-office whitening procedures, composite bonding, and custom porcelain veneers.",
    iconName: "Sparkles",
    category: "cosmetic",
    benefits: [
      "Lifts tough stains safely without damaging enamel",
      "Fixes chipped, cracked, or gapped teeth",
      "Customized smile design aligned with your facial features",
      "Quick and dramatic aesthetic improvements"
    ],
    procedureSteps: [
      "Cosmetic consultation & smile analysis",
      "Gums protection & barrier application",
      "Application of professional whitening formula",
      "Final polish and post-care guidance"
    ]
  },
  {
    id: "dental-cleaning",
    title: "Dental Cleaning & Scaling",
    shortDesc: "Deep ultrasonic scaling and polishing to keep gums healthy, remove plaque, and refresh breath.",
    fullDesc: "Regular professional cleanings remove stubborn tartar and plaque buildup that normal brushing cannot reach, helping prevent gum disease and bad breath.",
    iconName: "Sparkle",
    category: "preventive",
    benefits: [
      "Removes stubborn plaque, calculus, and coffee/tea stains",
      "Prevents gingivitis and periodontitis (gum disease)",
      "Refreshes breath and smooths tooth surfaces",
      "Essential foundation for overall oral health"
    ],
    procedureSteps: [
      "Comprehensive examination of teeth and gum pockets",
      "Gentle ultrasonic calculus removal",
      "Interdental flossing and plaque check",
      "Enamel polishing with fluoridated paste"
    ]
  },
  {
    id: "general-checkups",
    title: "General Check-ups & Preventive Care",
    shortDesc: "Routine examinations, digital X-rays, and customized oral hygiene advice for long-term health.",
    fullDesc: "Early detection is the key to painless dentistry. Our routine check-ups combine digital diagnostics with thorough visual assessments to spot potential issues early.",
    iconName: "CheckCircle2",
    category: "preventive",
    benefits: [
      "Detects cavities and micro-cracks before they cause pain",
      "Evaluates gum health and bite stability",
      "Personalized advice on brushing and flossing techniques",
      "Saves time and expense through preventive intervention"
    ],
    procedureSteps: [
      "Visual inspection of teeth, gums, and oral soft tissues",
      "Low-radiation digital intraoral radiograph if needed",
      "Transparent discussion of findings with intraoral camera views",
      "Tailored preventive plan"
    ]
  }
];

export const GALLERY_IMAGES: GalleryItem[] = [
  {
    id: "gal-1",
    title: "Microscopic Dental Treatment",
    category: "equipment",
    imageUrl: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=80",
    caption: "Advanced microscopic dentistry for maximum precision during intricate procedures."
  },
  {
    id: "gal-2",
    title: "Modern Consultation Room",
    category: "clinic",
    imageUrl: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1200&q=80",
    caption: "Clean, hygienic, and comforting environment designed for patient relaxation."
  },
  {
    id: "gal-3",
    title: "High-Tech Dental Chair & Operatory",
    category: "equipment",
    imageUrl: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1200&q=80",
    caption: "Ergonomic treatment chairs equipped with modern digital diagnostics."
  },
  {
    id: "gal-4",
    title: "Gentle Patient Care",
    category: "patient",
    imageUrl: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1200&q=80",
    caption: "Attentive doctor-patient communication ensuring ethical and transparent treatment."
  },
  {
    id: "gal-5",
    title: "Sterilization & Hygiene Standards",
    category: "clinic",
    imageUrl: "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=1200&q=80",
    caption: "Strict multi-step autoclave sterilization protocols for every instrument."
  },
  {
    id: "gal-6",
    title: "Child-Friendly Dental Care",
    category: "patient",
    imageUrl: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=1200&q=80",
    caption: "Specialized care for young smiles in a friendly, reassuring setting."
  }
];

export const PATIENT_REVIEWS: ReviewItem[] = [
  {
    id: "rev-1",
    patientName: "Rajesh Kumar",
    treatment: "Root Canal Treatment",
    rating: 5,
    date: "July 2026",
    comment: "I was extremely anxious about getting a root canal, but the doctor at A&M Dental Station made the entire procedure completely painless. The microscopic precision and gentle approach were very impressive. Highly recommended clinic in Sector 70 Noida!",
    verified: true
  },
  {
    id: "rev-2",
    patientName: "Priyanka Sharma",
    treatment: "Braces & Aligners",
    rating: 5,
    date: "June 2026",
    comment: "Clean clinic, professional environment, and honest advice. They didn't push unnecessary procedures. My aligners treatment is progressing wonderfully and the team is always prompt with appointments.",
    verified: true
  },
  {
    id: "rev-3",
    patientName: "Amitabh Verma",
    treatment: "Dental Implants",
    rating: 5,
    date: "May 2026",
    comment: "Got a dental implant done here. The explanation of every step before starting gave me great confidence. The hygiene and sterilization standards are top-notch.",
    verified: true
  },
  {
    id: "rev-4",
    patientName: "Sneha Gupta",
    treatment: "Pediatric Dentistry",
    rating: 5,
    date: "August 2026",
    comment: "Took my 7-year-old daughter for a dental check-up and scaling. The doctor was so soft-spoken and patient with her. She didn't cry even once! Best pediatric friendly clinic in Noida.",
    verified: true
  }
];

export const WHY_CHOOSE_US_POINTS = [
  {
    title: "Advanced Dental Technology",
    desc: "Microscopic precision, rotary instruments, and digital intraoral tools for accurate diagnostics and superior treatment outcomes.",
    icon: "Cpu"
  },
  {
    title: "Gentle & Patient-Focused Care",
    desc: "Pain-minimizing techniques and a compassionate environment focused entirely on your comfort and peace of mind.",
    icon: "Heart"
  },
  {
    title: "Care for Adults & Children",
    desc: "Comprehensive family dentistry catering to routine preventive needs as well as specialized treatments for all age groups.",
    icon: "Users"
  },
  {
    title: "Ethical & Transparent Advice",
    desc: "Honest evaluations without selling unneeded procedures. You are involved in every decision regarding your dental health.",
    icon: "ShieldCheck"
  },
  {
    title: "Strict Sterilization Protocols",
    desc: "Hospital-grade multi-layer autoclave sterilization ensuring 100% safety and infection control for every patient.",
    icon: "Sparkles"
  }
];
