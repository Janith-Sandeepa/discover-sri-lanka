import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Destination = {
  id: string;
  name: string;
  description: string;
  short_description: string;
  image_url: string;
  location: string;
  category: string;
  featured: boolean;
  created_at: string;
};

export type Experience = {
  id: string;
  title: string;
  description: string;
  short_description: string;
  image_url: string;
  duration: string;
  price_from: number;
  category: string;
  featured: boolean;
  created_at: string;
};

export type Testimonial = {
  id: string;
  name: string;
  country: string;
  rating: number;
  comment: string;
  avatar_url: string;
  featured: boolean;
  created_at: string;
};
