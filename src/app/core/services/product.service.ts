import { Injectable, inject } from '@angular/core';

import { HttpClient, HttpParams } from '@angular/common/http';
@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:3000/products';

  getProducts(category?: string, brand?: string, minPrice?: number, maxPrice?: number) {
    let url = 'http://localhost:3000/products?';
    const params: string[] = [];

    if (category && category !== 'all') {
      params.push(`category=${category}`);
    }
    if (brand) params.push(`brand=${brand}`);
    if (minPrice !== undefined) params.push(`price_gte=${minPrice}`);
    if (maxPrice !== undefined) params.push(`price_lte=${maxPrice}`);

    return this.http.get<any[]>(url + params.join('&'));
}
}
