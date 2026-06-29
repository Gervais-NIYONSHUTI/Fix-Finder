export type Profession =
  | "Electrician"
  | "Plumber"
  | "Mechanic"
  | "Cleaner"
  | "Painter"
  | "Carpenter"
  | "Mason"
  | "Welder"
  | "Gardener"
  | "AC Technician"
  | "Tiler"
  | "Roofer";

export interface PortfolioImage {
  url: string;
  caption: string;
}

export interface Review {
  id: string;
  authorName: string;
  authorPhoto: string;
  rating: number;
  date: string;
  comment: string;
  jobType: string;
}

export interface Worker {
  id: string;
  name: string;
  profession: Profession;
  location: string;
  sector: string;
  rating: number;
  reviewCount: number;
  yearsExperience: number;
  startingPrice: number;
  bio: string;
  longBio: string;
  skills: string[];
  verified: boolean;
  photo: string;
  coverPhoto: string;
  portfolio: PortfolioImage[];
  reviews: Review[];
  availability: "Available now" | "Available this week" | "Booked until next week";
  responseTime: string;
  languages: string[];
  completedJobs: number;
}

export interface Category {
  id: string;
  name: Profession;
  icon: string;
  description: string;
  workerCount: number;
}

export interface Testimonial {
  id: string;
  name: string;
  photo: string;
  role: string;
  quote: string;
  rating: number;
}
