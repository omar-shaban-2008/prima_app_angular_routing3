import { Routes } from '@angular/router';
import { CategoryListComponent } from './category-list.component';
import { CategoryItemsComponent } from './category-items.component';
import { PokemonDetailComponent } from './pokemon-detail.component';

export const routes: Routes = [
  { path: '', component: CategoryListComponent },
  { path: 'types/:typeName', component: CategoryItemsComponent },
  { path: 'pokemon/:pokemonName', component: PokemonDetailComponent },
  { path: '**', redirectTo: '' }
];
