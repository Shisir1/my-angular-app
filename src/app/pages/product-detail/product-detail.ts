import { Component } from '@angular/core';
import { Product, ProductService } from '../../services/product';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { NgIf } from "@angular/common";

@Component({
  selector: 'app-product-detail',
  imports: [NgIf, RouterLink],
  templateUrl: './product-detail.html',
  styleUrl: './product-detail.css',
})
export class ProductDetail {
  product?: Product;

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService
  ) {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.product = this.productService.getById(id);
  }

}
