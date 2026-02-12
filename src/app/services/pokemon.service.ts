
import { Injectable } from '@angular/core';
import { CapacitorHttp, HttpResponse } from '@capacitor/core';
import { IPokemon, IType } from '../models/pokemon.model';

@Injectable({
  providedIn: 'root',
})
export class PokemonService {
  // URL API POKEAPI
  private readonly URL_BASE = 'https://pokeapi.co/api/v2/pokemon';
  private nextUrl = `${this.URL_BASE}?limit=40&offset=0`

  getPokemonId(id: number){
    const options = {
      url:`${this.URL_BASE}/${id}`,
      params:{}
    }
    return CapacitorHttp.get(options).then((response:HttpResponse)=> this.processPokemon(response.data));
  }

  async getPokemons(): Promise<IPokemon[]> {
    if (!this.nextUrl) return [];

    const response: HttpResponse = await CapacitorHttp.get({
      url: this.nextUrl,
      params: {}
    });

    const pokemons: IPokemon[] = [];

    if (response.data) {
      const results = response.data.results;
      this.nextUrl = response.data.next;

      const promises: Promise<HttpResponse>[] = results.map((r: any) =>
        CapacitorHttp.get({ url: r.url, params: {} })
      );

      const responses: HttpResponse[] = await Promise.all(promises);

      responses.forEach(r => {
        pokemons.push(this.processPokemon(r.data));
      });
    }

    return pokemons;
  }


  private processPokemon(pokemonData: any): IPokemon {

    const pokemon: IPokemon = {
      id: pokemonData.id,
      name: pokemonData.name,

      type: pokemonData.types.map((t: any): IType => ({
        name: t.type.name
      })),

      sprite: pokemonData.sprites.front_default,
      height: pokemonData.height/10,
      weight: pokemonData.weight/10,

      abilities: pokemonData.abilities.map((a: any) => a.ability.name),

      hiddenAbility: pokemonData.abilities.find((a: any) => a.is_hidden)
        ?.ability.name,

      stats: pokemonData.stats.map((s: any) => ({
        base_stat: s.base_stat,
        name: s.stat.name
      }))
    };

    return pokemon;
  }

}
