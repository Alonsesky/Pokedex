import { JsonPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { IonContent, IonHeader, IonTitle, IonToolbar, LoadingController } from '@ionic/angular/standalone';
import { IPokemon } from 'src/app/models/pokemon.model';
import { PokemonService } from 'src/app/services/pokemon.service';


@Component({
  selector: 'app-list-pokemons',
  templateUrl: './list-pokemons.page.html',
  styleUrls: ['./list-pokemons.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, JsonPipe]
})
export class ListPokemonsPage {

  private pokemonService: PokemonService = inject(PokemonService)
  private loadingCtrl: LoadingController = inject(LoadingController)

  public pokemons: IPokemon[] = [];

  constructor() { }

  ionViewWillEnter(){
    this.morePokemon();
  }

  async morePokemon() {
    const promisePokemons = this.pokemonService.getPokemons();
    if (promisePokemons) {

      const loading = await this.loadingCtrl.create({
        message: 'Cargando...',
      });

      loading.present();

      setTimeout(() => {
        promisePokemons.then((pokemons:IPokemon[]) => {
          this.pokemons = this.pokemons.concat(pokemons);
        }).catch(error =>{

        }).finally(() => {
          loading.dismiss();
        })
      }, 1500);
    }
  }




}
