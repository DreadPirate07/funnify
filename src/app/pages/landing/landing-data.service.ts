import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Category, Feature, FeaturedProduct, HeroSlide } from './landing.models';

@Injectable({ providedIn: 'root' })
export class LandingDataService {
  private readonly baseUrl = 'http://localhost:3000';

  constructor(private http: HttpClient) {}

  getHeroSlides(): Observable<HeroSlide[]> {
    return this.http.get<HeroSlide[]>(`${this.baseUrl}/heroSlides`);
  }

  getFeatures(): Observable<Feature[]> {
    return this.http.get<Feature[]>(`${this.baseUrl}/features`);
  }

  getCategories(): Observable<Category[]> {
    return this.http.get<Category[]>(`${this.baseUrl}/categories`);
  }

  getFeaturedProducts(): Observable<FeaturedProduct[]> {
    return this.http.get<FeaturedProduct[]>(`${this.baseUrl}/featuredProducts`);
  }
}
