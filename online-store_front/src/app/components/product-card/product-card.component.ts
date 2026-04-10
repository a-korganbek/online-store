import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '../../models/product.model';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-card.component.html',
  styleUrls: ['./product-card.component.css']
})
export class ProductCardComponent implements OnInit {
  @Input() product!: Product;
  @Output() deleteProduct = new EventEmitter<Product>();

  mainImage!: string;
  currentIndex = 0;

  constructor(private productService: ProductService) {}

  ngOnInit() {
    this.mainImage = this.product.image;
  }

  stars(): boolean[] {
    const fullStars = Math.round(this.product.rating);
    return Array(5).fill(false).map((_, i) => i < fullStars);
  }

  like() {
    const newLikes = this.product.likes + 1;
    this.productService.likeProduct(this.product.id, newLikes).subscribe(updated => {
      this.product.likes = updated.likes;
    });
  }

  delete() {
    if (confirm(`Are you sure delete ${this.product.name}?`)) {
      this.deleteProduct.emit(this.product);
    }
  }

  encode(str: string) {
    return encodeURIComponent(str);
  }
}