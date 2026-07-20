export interface Stat {
  id: string;
  label: string;
  value: number;
  suffix: string;
  prefix?: string;
  iconName: string;
}

export interface Service {
  id: string;
  title: string;
  shortDescription: string;
  longDescription: string;
  iconName: string;
  image: string;
}

export interface Project {
  id: string;
  name: string;
  category: 'Houses' | 'Villas' | 'Plazas' | 'Commercial Buildings' | 'Roads' | 'Bridges' | 'Industrial Projects' | string;
  location: string;
  completionYear: string;
  image: string;
  description: string;
}

export interface ProcurementItem {
  id: string;
  name: string;
  category: 'Raw Materials' | 'Finishing & Hardware' | 'Equipment & Machinery' | 'Electrical & Plumbing' | string;
  description: string;
  items: string[];
}

export interface WhyChooseUsItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  image: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  review: string;
  rating: number;
  photo: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface CoreValue {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface CompanyData {
  companyName: string;
  tagline: string;
  shortIntro: string;
  detailedIntro: string;
  industry: string;
  foundedYear: string;
  phone: string;
  phoneRaw: string;
  whatsapp: string;
  whatsappRaw: string;
  email: string;
  address: string;
  officeHours: string;
  googleMapsEmbedUrl: string;
  
  socialLinks: {
    facebook: string;
    linkedin: string;
    instagram: string;
    youtube: string;
  };

  emailJS: {
    serviceId: string;
    templateId: string;
    publicKey: string;
  };

  hero: {
    title: string;
    subtitle: string;
    backgroundImage: string;
    additionalSlides: Array<{
      title: string;
      subtitle: string;
      image: string;
    }>;
  };

  mission: string;
  vision: string;
  history: Array<{
    year: string;
    title: string;
    description: string;
  }>;

  stats: Stat[];
  coreValues: CoreValue[];
  services: Service[];
  projects: Project[];
  procurement: ProcurementItem[];
  whyChooseUs: WhyChooseUsItem[];
  gallery: GalleryItem[];
  testimonials: Testimonial[];
  faqs: FAQItem[];
}
