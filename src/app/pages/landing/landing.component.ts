import { Component, OnInit } from '@angular/core';
import { NgClass, NgFor } from '@angular/common';
import { RouterLink } from '@angular/router';

import { LandingDataService } from './landing-data.service';
import { Category, Feature, FeaturedProduct, HeroSlide } from './landing.models';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [NgFor, NgClass, RouterLink],
  templateUrl: './landing.component.html',
  styleUrl: './landing.component.css'
})
export class LandingComponent implements OnInit {
  heroSlides: HeroSlide[] = [];
  features: Feature[] = [];
  categories: Category[] = [];
  featuredProducts: FeaturedProduct[] = [];

  constructor(private landingData: LandingDataService) {}

  ngOnInit(): void {
    this.landingData.getHeroSlides().subscribe((d) => (this.heroSlides = d));
    this.landingData.getFeatures().subscribe((d) => (this.features = d));
    this.landingData.getCategories().subscribe((d) => (this.categories = d));
    this.landingData.getFeaturedProducts().subscribe((d) => (this.featuredProducts = d));
  }
}
