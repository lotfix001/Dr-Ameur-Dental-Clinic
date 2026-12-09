export interface Service {
  id: number;
  slug: string;
  icon: string;
  title_fr: string;
  title_ar: string;
  description_fr: string;
  description_ar: string;
  details_fr: string;
  details_ar: string;
  sort_order: number;
}

export interface GalleryItem {
  id: number;
  image_url: string;
  alt_fr: string;
  alt_ar: string;
  caption_fr: string;
  caption_ar: string;
  category_fr: string;
  category_ar: string;
  sort_order: number;
  featured: boolean;
}

export type Settings = Record<string, string>;

export interface Review {
  id: number;
  author: string;
  text: string;
  rating: number;
  photo_url: string | null;
  likes: number;
  dislikes: number;
  created_at: string;
}

export interface AppointmentPayload {
  name: string;
  phone: string;
  preferred_date: string;
  preferred_time: string;
  message: string;
  lang: "fr" | "ar";
  source?: string;
}

export interface AppointmentResponse {
  ok: boolean;
  appointment?: {
    id: number;
    name: string;
    preferred_date: string;
    preferred_time: string;
    created_at: string;
  };
  error?: string;
  message?: string;
}
