import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { PokeApiService } from './poke-api.service';
import { TypeDetail } from './models';

@Component({
  standalone: true,
  selector: 'category-items',
  imports: [CommonModule, RouterLink],
  template: `
    <section class="card">
      <div class="header-row">
        <div>
          <h2>Categoria: {{ typeName() | titlecase }}</h2>
          <p>Lista di Pokémon che appartengono a questa tipologia.</p>
        </div>
        <a routerLink="/" class="back-link">← Torna alle categorie</a>
      </div>

      <div *ngIf="loading()" class="status">Caricamento della categoria...</div>
      <div *ngIf="error()" class="status error">{{ error() }}</div>

      <div *ngIf="!loading() && typeDetail()" class="list-wrapper">
        <p class="subtitle">Totale Pokémon: {{ typeDetail()!.pokemon.length }}</p>
        <ul class="list">
          <li *ngFor="let entry of typeDetail()!.pokemon">
            <a [routerLink]="['/pokemon', entry.pokemon.name]">{{ entry.pokemon.name | titlecase }}</a>
          </li>
        </ul>
      </div>
    </section>
  `,
  styles: [
    `
      .card {
        max-width: 860px;
        width: 100%;
        padding: 1.75rem;
        background: var(--surface);
        border: 1px solid var(--border);
        border-radius: 1.3rem;
        box-shadow: var(--card-shadow);
      }

      .header-row {
        display: flex;
        justify-content: space-between;
        gap: 1rem;
        align-items: baseline;
        flex-wrap: wrap;
      }

      .header-row h2 {
        margin: 0;
        font-size: 1.9rem;
        color: var(--text);
      }

      .back-link {
        color: var(--primary);
        text-decoration: none;
        font-weight: 600;
      }

      .back-link:hover {
        text-decoration: underline;
      }

      .subtitle {
        margin: 0.85rem 0 1.25rem;
        font-size: 0.98rem;
        color: var(--muted);
      }

      .list {
        list-style: none;
        padding: 0;
        display: grid;
        gap: 0.85rem;
      }

      .list a {
        display: block;
        padding: 1rem 1.1rem;
        background: var(--surface-alt);
        border: 1px solid var(--border);
        border-radius: 1rem;
        color: var(--text);
        text-decoration: none;
        transition: transform 0.2s ease, box-shadow 0.2s ease;
      }

      .list a:hover {
        transform: translateY(-1px);
        box-shadow: var(--card-shadow);
      }

      .status {
        margin: 1.1rem 0;
        color: var(--muted);
      }

      .error {
        color: #b91c1c;
      }
    `,
  ],
})
export class CategoryItemsComponent {
  private readonly api = inject(PokeApiService);
  private readonly route = inject(ActivatedRoute);

  typeName = signal('');
  typeDetail = signal<TypeDetail | null>(null);
  loading = signal(true);
  error = signal('');

  constructor() {
    this.route.paramMap.subscribe((params) => {
      const typeName = params.get('typeName') || '';
      this.typeName.set(typeName);
      this.typeDetail.set(null);
      this.error.set('');
      this.loading.set(true);

      this.api.getType(typeName).subscribe({
        next: (data) => {
          this.typeDetail.set(data);
          this.loading.set(false);
        },
        error: () => {
          this.error.set(`Tipo '${typeName}' non trovato.`);
          this.loading.set(false);
        },
      });
    });
  }
}
