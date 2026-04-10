import { Component, Input, OnChanges, OnInit, SimpleChanges, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductCardComponent } from '../product-card/product-card.component';
import { ProductService } from '../../services/product.service';
import { Product, Category } from '../../models/product.model';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, ProductCardComponent],
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css']
})
export class ProductListComponent implements OnInit, OnChanges {
  @Input() selectedCategory: Category | null = null;
  products: Product[] = [];

  constructor(
    private productService: ProductService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.loadAllProducts();
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['selectedCategory']) {
      if (this.selectedCategory) {
        this.productService.getProductsByCategory(this.selectedCategory.id).subscribe(p => {
          this.products = [...p];
          this.cdr.detectChanges();
        });
      } else {
        this.loadAllProducts();
      }
    }
  }

  loadAllProducts() {
    this.productService.getAllProducts().subscribe(p => {
      this.products = [...p];
      this.cdr.detectChanges();
    });
  }

  deleteProduct(product: Product) {
    this.productService.deleteProduct(product.id).subscribe(() => {
      this.products = this.products.filter(p => p.id !== product.id);
      this.cdr.detectChanges();
    });
  }
}