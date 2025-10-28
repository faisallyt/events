export interface EventCategory {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon: string;
  image: string;
  subcategories?: string[];
}

export interface MenuItem {
  id: string;
  name: string;
  category: "veg" | "non-veg" | "jain" | "fusion" | "international";
  cuisine: string;
  description?: string;
  isPopular?: boolean;
}

export interface Venue {
  id: string;
  name: string;
  location: string;
  capacity: number;
  type: string;
  rating: number;
  images: string[];
  priceRange: string;
  amenities: string[];
}

export interface QuotationRequest {
  name: string;
  email: string;
  phone: string;
  eventType: string;
  eventDate: string;
  guestCount: number;
  venue?: string;
  budget?: string;
  message?: string;
  voiceNote?: File;
}

export interface Testimonial {
  id: string;
  name: string;
  event: string;
  rating: number;
  comment: string;
  image?: string;
  date: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  images: string[];
  description: string;
  venue?: string;
  guestCount?: number;
}
