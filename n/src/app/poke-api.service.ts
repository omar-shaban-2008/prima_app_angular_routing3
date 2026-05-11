import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PokemonDetail, TypeDetail, TypeListResponse } from './models';

@Injectable({ providedIn: 'root' })
export class PokeApiService {
  private readonly baseUrl = 'https://pokeapi.co/api/v2';

  constructor(private http: HttpClient) {}

  getTypes(): Observable<TypeListResponse> {
    return this.http.get<TypeListResponse>(`${this.baseUrl}/type`);
  }

  getType(typeName: string): Observable<TypeDetail> {
    return this.http.get<TypeDetail>(`${this.baseUrl}/type/${typeName}`);
  }

  getPokemon(name: string): Observable<PokemonDetail> {
    return this.http.get<PokemonDetail>(`${this.baseUrl}/pokemon/${name}`);
  }
}
