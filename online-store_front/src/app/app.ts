import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductListComponent } from './components/product-list/product-list.component';
import { ProductService } from './services/product.service';
import { Category } from './models/product.model';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
  imports: [CommonModule, ProductListComponent],
})
export class App implements OnInit {
  categories: Category[] = [];
  selectedCategory: Category | null = null;

  constructor(
    private productService: ProductService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.productService.getCategories().subscribe({
      next: (cats) => {
        this.categories = [...cats];
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.log('Ошибка:', err);
      }
    });
  }

  selectCategory(cat: Category) {
    this.selectedCategory = cat;
  }
}