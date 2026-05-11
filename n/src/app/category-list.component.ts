import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { PokeApiService } from './poke-api.service';
import { NamedAPIResource } from './models';

@Component({
  standalone: true,
  selector: 'category-list',
  imports: [CommonModule, RouterLink],
  template: `
    <section class="card">
      <h2>Liste di categorie</h2>
      <p>Seleziona una categoria di tipo per vedere i Pokémon associati.</p>

      <div *ngIf="loading()" class="status">Caricamento categorie...</div>
      <div *ngIf="error()" class="status error">{{ error() }}</div>

      <ul *ngIf="!loading() && !error()" class="list">
        <li *ngFor="let type of categories()">
          <a [routerLink]="['/types', type.name]">{{ type.name | titlecase }}</a>
        </li>
      </ul>
    </section>
  `,
  styles: [
    `
      .card {
        max-width: 720px;
        width: 100%;
        padding: 1.75rem;
        background: var(--surface);
        border: 1px solid var(--border);
        border-radius: 1.25rem;
        box-shadow: var(--card-shadow);
      }

      .card h2 {
        margin-top: 0;
        margin-bottom: 0.6rem;
        font-size: 1.75rem;
        color: var(--text);
      }

      .list {
        list-style: none;
        padding: 0;
        display: grid;
        gap: 0.9rem;
        margin-top: 1.25rem;
      }

      .list a {
        display: block;
        padding: 1rem 1.15rem;
        background: var(--surface-soft);
        border: 1px solid var(--border-strong);
        border-radius: 1rem;
        text-decoration: none;
        color: var(--text);
        font-weight: 600;
        transition: transform 0.2s ease, box-shadow 0.2s ease, background 0.2s ease;
      }

      .list a:hover {
        transform: translateY(-1px);
        background: var(--surface-alt);
        box-shadow: var(--card-shadow);
      }

      .status {
        margin: 1.2rem 0;
        color: var(--muted);
      }

      .error {
        color: #b91c1c;
      }
    `,
  ],
})
export class CategoryListComponent {
  private readonly api = inject(PokeApiService);

  categories = signal<NamedAPIResource[]>([]);
  loading = signal(true);
  error = signal('');

  constructor() {
    this.api.getTypes().subscribe({
      next: (data) => {
        this.categories.set(data.results.slice(0, 3));
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Impossibile caricare le categorie dal server PokeAPI.');
        this.loading.set(false);
      },
    });
  }
}
