import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { forkJoin, map, mergeMap, Observable, of } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Item, Pokemon, Pokemons, Result } from '../interfaces/ipokemon';

@Injectable({
  providedIn: 'root',
})
export class PokeapiService {
  // Inyección de dependencias
  private http = inject(HttpClient);

  // Atributos de clase
  private apiUrl = environment.apiUrl;
  private limit = 10; // Cantidad de Pokémon por página

  constructor() {}

  // Método para obtener el listado de Pokémon
  getPokemonList(offset: number): Observable<Pokemon[]> {
    return this.http
      .get<Pokemons>(
        `${this.apiUrl}/pokemon?limit=${this.limit}&offset=${offset}`
      )
      .pipe(
        mergeMap((response: Pokemons) => {
          const pokemonDetails$ = response.results.map((result: Result) =>
            this.getPokemonDetails(result.url)
          );
          return forkJoin(pokemonDetails$);
        })
      );
  }

  // Método para obtener los detalles de un Pokémon
  getPokemonDetails(url: string): Observable<Pokemon> {
    return this.http.get<Pokemon>(url).pipe(
      mergeMap((pokemon: Pokemon) => {
        // Hacer una consulta a la URL de la especie para obtener el color y la descripción
        return this.getSpeciesDetails(pokemon.species.url).pipe(
          mergeMap((speciesInfo: any) => {
            // Asignar el color al Pokémon
            pokemon.color = speciesInfo.color.name;

            // Obtener la descripción en español
            const descriptionEntry = speciesInfo.flavor_text_entries.find(
              (entry: any) => entry.language.name === 'en'
            );

            // Asignar la descripción al Pokémon
            pokemon.description = descriptionEntry
              ? descriptionEntry.flavor_text
              : 'Descripción no disponible';

            // Retornar el Pokémon con los nuevos datos
            return of(pokemon);
          })
        );
      })
    );
  }

  // Método para obtener detalles de la especie, incluyendo el color
  getSpeciesDetails(url: string): Observable<any> {
    return this.http.get<any>(url).pipe(
      map((speciesInfo: any) => {
        // Retorna toda la información de la especie, no solo el color
        return speciesInfo;
      })
    );
  }

  // Método para obtener la descripción del pokemon
  getPokemonDescription(id: number): Observable<string | null> {
    return this.http.get<any>(`${this.apiUrl}/pokemon-species/${id}`).pipe(
      map((speciesData) => {
        // Buscar la descripción en español
        const flavorTextEntry = speciesData.flavor_text_entries.find(
          (entry: any) => entry.language.name === 'en'
        );
        // Retornar la descripción o null si no está disponible
        return flavorTextEntry ? flavorTextEntry.flavor_text : null;
      })
    );
  }

  // Método para obtener el listado de Pokémon
  getAllPokemonList(): Observable<Item[]> {
    return this.http
      .get<Pokemons>(`${this.apiUrl}/pokemon?limit=1350&offset=0`)
      .pipe(
        map((response: Pokemons) =>
          response.results.map((pokemon) => ({
            text: this.capitalizeFirstLetter(pokemon.name),
            value: pokemon.name.toLowerCase(),
          }))
        )
      );
  }
  // Retorna la cadema pasada por parametro con la inicial mayúscula
  private capitalizeFirstLetter(name: string): string {
    return name.charAt(0).toUpperCase() + name.slice(1);
  }

  // Método para obtener un Pokémon específico por su nombre
  getPokemonByName(name: string): Observable<Pokemon> {
    return this.http.get<Pokemon>(`${this.apiUrl}/pokemon/${name}`).pipe(
      mergeMap((pokemon: Pokemon) => {
        if (!pokemon.species || !pokemon.species.url) {
          // Si no hay información de especie, retorna el Pokémon sin descripción y color
          return of({
            ...pokemon,
            color: 'Desconocido', // Valor por defecto si no se encuentra el color
            description: 'Descripción no disponible',
          });
        }

        // Si species.url está disponible, obtiene los detalles de la especie
        return this.getSpeciesDetails(pokemon.species.url).pipe(
          map((speciesInfo: any) => {
            pokemon.color = speciesInfo.color?.name ?? 'Desconocido';
            const descriptionEntry = speciesInfo.flavor_text_entries.find(
              (entry: any) => entry.language.name === 'en'
            );
            pokemon.description = descriptionEntry
              ? descriptionEntry.flavor_text
              : 'Descripción no disponible';
            return pokemon;
          })
        );
      })
    );
  }
}
