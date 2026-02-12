import { Component } from '@angular/core';
import { ProductService, Product } from '../../services/product';
import { NgForOf } from "@angular/common";
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-product-list',
  imports: [NgForOf, RouterLink],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
})
export class ProductList {
  products: Product[];

  constructor(private productService: ProductService) {
    this.products = this.productService.getAll();
  }

}
