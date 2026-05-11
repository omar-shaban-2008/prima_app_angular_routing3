import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { PokeApiService } from './poke-api.service';
import { PokemonDetail } from './models';

@Component({
  standalone: true,
  selector: 'pokemon-detail',
  imports: [CommonModule, RouterLink],
  template: `
    <section class="card detail-card">
      <div class="header-row">
        <div>
          <h2>Dettaglio Pokémon</h2>
          <p *ngIf="pokemon()">{{ pokemon()!.name | titlecase }} (#{{ pokemon()!.id }})</p>
        </div>
        <a routerLink="/" class="back-link">← Torna alle categorie</a>
      </div>

      <div *ngIf="loading()" class="status">Caricamento dettagli...</div>
      <div *ngIf="error()" class="status error">{{ error() }}</div>

      <div *ngIf="pokemon() as currentPokemon" class="detail-grid">
        <ng-container *ngIf="imageUrl(currentPokemon); else missingImage">
          <img
            [src]="imageUrl(currentPokemon)"
            [alt]="currentPokemon.name"
          />
        </ng-container>

        <ng-template #missingImage>
          <div class="pokemon-placeholder">
            <span>Immagine non disponibile</span>
          </div>
        </ng-template>

        <ul class="info-list">
          <li><strong>ID:</strong> {{ currentPokemon.id }}</li>
          <li><strong>Nome:</strong> {{ currentPokemon.name | titlecase }}</li>
          <li><strong>Altezza:</strong> {{ currentPokemon.height }} dm</li>
          <li><strong>Peso:</strong> {{ currentPokemon.weight }} hg</li>
          <li>
            <strong>Tipologie:</strong>
            <span>{{ currentPokemon.types.map((item) => item.type.name).join(', ') | titlecase }}</span>
          </li>
        </ul>
      </div>
    </section>
  `,
  styles: [
    `
      .card {
        max-width: 760px;
        width: 100%;
        padding: 1.75rem;
        background: var(--surface);
        border: 1px solid var(--border);
        border-radius: 1.5rem;
        box-shadow: var(--card-shadow);
      }

      .detail-card {
        display: grid;
        gap: 1.25rem;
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

      .detail-grid {
        display: grid;
        grid-template-columns: minmax(140px, 220px) minmax(0, 1fr);
        gap: 1.75rem;
        align-items: start;
      }

      img {
        width: 100%;
        max-width: 220px;
        border-radius: 1.25rem;
        background: var(--surface-soft);
        border: 1px solid rgba(148, 163, 184, 0.2);
        padding: 0.75rem;
      }

      .pokemon-placeholder {
        width: 100%;
        max-width: 220px;
        min-height: 220px;
        display: grid;
        place-items: center;
        border-radius: 1.25rem;
        background: linear-gradient(180deg, rgba(224, 226, 255, 0.9), rgba(226, 232, 255, 0.8));
        border: 1px dashed rgba(148, 163, 184, 0.5);
        color: var(--muted);
        text-align: center;
        padding: 1rem;
      }

      .pokemon-placeholder span {
        font-size: 0.95rem;
        line-height: 1.5;
      }

      .info-list {
        list-style: none;
        padding: 0;
        margin: 0;
        display: grid;
        gap: 0.95rem;
        color: var(--text);
      }

      .info-list li {
        display: grid;
        grid-template-columns: 110px 1fr;
        gap: 0.5rem;
        padding: 0.85rem 0;
        border-bottom: 1px solid rgba(148, 163, 184, 0.16);
      }

      .info-list li:last-child {
        border-bottom: none;
      }

      li strong {
        color: #475569;
      }

      .status {
        margin: 1.1rem 0;
        color: #475569;
      }

      .error {
        color: #b91c1c;
      }

      @media (max-width: 720px) {
        .detail-grid {
          grid-template-columns: 1fr;
        }

        .info-list li {
          grid-template-columns: 1fr;
        }
      }
    `,
  ],
})
export class PokemonDetailComponent {
  private readonly api = inject(PokeApiService);
  private readonly route = inject(ActivatedRoute);

  pokemon = signal<PokemonDetail | null>(null);
  loading = signal(true);
  error = signal('');

  imageUrl(pokemon: PokemonDetail): string | null {
    return (
      pokemon.sprites.front_default ||
      pokemon.sprites.other?.['official-artwork']?.front_default ||
      pokemon.sprites.other?.dream_world?.front_default ||
      null
    );
  }

  constructor() {
    this.route.paramMap.subscribe((params) => {
      const pokemonName = params.get('pokemonName') || '';
      this.pokemon.set(null);
      this.error.set('');
      this.loading.set(true);

      this.api.getPokemon(pokemonName).subscribe({
        next: (data) => {
          this.pokemon.set(data);
          this.loading.set(false);
        },
        error: () => {
          this.error.set(`Pokémon '${pokemonName}' non trovato.`);
          this.loading.set(false);
        },
      });
    });
  }
}
