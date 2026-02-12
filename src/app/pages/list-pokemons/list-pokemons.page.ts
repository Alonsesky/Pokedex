import { JsonPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
   LoadingController,
   IonGrid,
   IonCol,
   IonRow,
   IonImg,
   IonText,
   IonInfiniteScroll,
   IonInfiniteScrollContent,
   InfiniteScrollCustomEvent,

  } from '@ionic/angular/standalone';
import { IPokemon } from 'src/app/models/pokemon.model';
import { PokemonService } from 'src/app/services/pokemon.service';


@Component({
  selector: 'app-list-pokemons',
  templateUrl: './list-pokemons.page.html',
  styleUrls: ['./list-pokemons.page.scss'],
  standalone: true,
  imports: [IonInfiniteScrollContent, IonInfiniteScroll, IonText, IonImg, IonRow, IonCol, IonGrid, IonContent, IonHeader, IonTitle, IonToolbar ]
})
export class ListPokemonsPage {

  private pokemonService: PokemonService = inject(PokemonService);
  private loadingCtrl: LoadingController = inject(LoadingController);
  private router= inject(Router);

  public pokemons: IPokemon[] = [];

  constructor() { }

  ionViewWillEnter(){
    this.morePokemon();
  }

  async morePokemon(event?: InfiniteScrollCustomEvent) {
    const promisePokemons = this.pokemonService.getPokemons();
    if (promisePokemons) {

      let loading: any;
      if (!event) {
        loading = await this.loadingCtrl.create({
          message: 'Cargando...',
        });

        loading.present();
      }

      setTimeout(() => {
        promisePokemons.then((pokemons:IPokemon[]) => {
          this.pokemons = this.pokemons.concat(pokemons);
        }).catch(error =>{

        }).finally(() => {
          loading?.dismiss();

          event?.target.complete();
        })
      }, 500);
    }
  }

  getTypeGifSrc(type: string): string {
    const file = (type ?? '').toLowerCase().trim();
    return `/assets/type-pokemon/${file}.gif`;
  }

  goToDetail(pokemon: IPokemon){
    this.router.navigate(['detail-pokemon', pokemon.id])
  }


}
