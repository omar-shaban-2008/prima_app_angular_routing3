export interface NamedAPIResource {
  name: string;
  url: string;
}

export interface TypeListResponse {
  count: number;
  results: NamedAPIResource[];
}

export interface TypePokemonEntry {
  slot: number;
  pokemon: NamedAPIResource;
}

export interface TypeDetail {
  id: number;
  name: string;
  pokemon: TypePokemonEntry[];
}

export interface PokemonType {
  type: NamedAPIResource;
}

export interface PokemonDetail {
  id: number;
  name: string;
  height: number;
  weight: number;
  sprites: {
    front_default: string | null;
    other?: {
      'official-artwork'?: {
        front_default?: string | null;
      };
      dream_world?: {
        front_default?: string | null;
      };
    };
  };
  types: PokemonType[];
}
