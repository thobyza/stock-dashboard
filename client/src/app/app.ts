import { Component, signal } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [FormsModule, RouterLink, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})

export class App {
  protected readonly title = signal('stock-dashboard-2');
  public searchSymbol: string = '';

  constructor(private readonly router: Router) {}

  public submitSearch(): void {
    const symbol = this.searchSymbol.trim().toUpperCase();
    if (!symbol) return;

    this.router.navigate(['/stock', symbol]);
    this.searchSymbol = '';
  }

}
