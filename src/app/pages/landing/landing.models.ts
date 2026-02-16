export interface HeroSlide {
  id: number;
  badge: string;
  title: string;
  highlight: string;
  subtitle: string;
  image: string;
}

export interface Feature {
  id: number;
  icon: string;
  title: string;
  desc: string;
}

export interface Category {
  id: number;
  title: string;
  items: string;
  image: string;
  link: string;
}

export interface FeaturedProduct {
  id: number;
  name: string;
  price: string;
  rating: string;
  reviews: number;
  discount: string;
  image: string;
}
