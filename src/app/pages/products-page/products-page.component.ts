import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [RouterLink, NgFor],
  templateUrl: './products-page.component.html',
  styleUrl: './products-page.component.css'
})
export class ProductsComponent {
  categories = [
    {
      title: 'Living Room',
      slug:'living-room',
      description: 'Sofas, coffee tables, TV units & more',
      items: '500+ items',
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&h=600&fit=crop',
      link: '/products/living-room',
      colClass: 'col-md-4'
    },
    {
      title: 'Bedroom',
      slug:'bed-room',
      description: 'Beds, wardrobes, nightstands & more',
      items: '450+ items',
      image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600&h=600&fit=crop',
      link: '/bedroom',
      colClass: 'col-md-4'
    },
    {
      title: 'Dining',
      slug:'dining-room',
      description: 'Dining tables, chairs, cabinets & more',
      items: '300+ items',
      image: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?w=600&h=600&fit=crop',
      link: '/products/dining',
      colClass: 'col-md-4'
    },
    {
      title: 'Study',
      slug:'study-room',
      description: 'Desks, bookshelves, chairs & more',
      items: '250+ items',
      image: 'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?w=600&h=600&fit=crop',
      link: '/products/study',
      colClass: 'col-md-4'
    },
    {
      title: 'Office',
      slug:'office',
      description: 'Office desks, chairs, storage & more.',
      items: '250+ items',
      image: 'https://images.unsplash.com/photo-1593062096033-9a26b09da705?w=600&h=600&fit=crop',
      link: '/products/office',
      colClass: 'col-md-4'
    },
    {
      title: 'Outdoors',
      slug:'outdoor',
      description: 'Patio sets, garden furniture & more',
      items: '150+ items',
      image: 'https://images.unsplash.com/photo-1600210491369-e753d80a41f3?w=600&h=600&fit=crop',
      link: '/products/outdoors',
      colClass: 'col-md-4'
    }
  ];

  features = [
    { icon: '🚚', title: 'Free delivery', desc: 'On orders above ₹2999' },
    { icon: '🔒', title: 'Secure Payment', desc: '100% secure transactions' },
    { icon: '⭐', title: 'Premium Quality', desc: 'Handpicked materials' },
    { icon: '💬', title: '24/7 Support', desc: 'Always here to help' }
  ];
}