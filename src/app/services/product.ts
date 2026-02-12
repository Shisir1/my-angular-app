import { Injectable } from '@angular/core';

export type Product = {
  id: number;
  name: string;
  price: number;
  description: string;
};

@Injectable({
  providedIn: 'root',
})

export class ProductService {
  private products: Product[] = [
    { id: 1, name: 'Laptop', price: 999.99, description: 'A high-performance laptop.' },
    { id: 2, name: 'Smartphone', price: 499.99, description: 'A sleek smartphone with a great camera.' },
    { id: 3, name: 'Headphones', price: 199.99, description: 'Noise-cancelling over-ear headphones.' },
  ];

  getAll(): Product[] {
    return this.products;
}

  getById(id: number): Product | undefined {
  return this.products.find(product => product.id === id);
}
}