import { Component, inject, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, LoadingController, IonIcon, IonFabButton, IonFab, IonCardContent, IonCardHeader, IonCardTitle, IonCard, IonGrid, IonCol, IonRow, IonImg, IonHeader, IonToolbar } from '@ionic/angular/standalone';
import { PokemonService } from 'src/app/services/pokemon.service';
import { IPokemon } from 'src/app/models/pokemon.model';
import {addIcons} from 'ionicons';
import {arrowBackOutline} from 'ionicons/icons';
import { Router } from '@angular/router';

@Component({
  selector: 'app-detail-pokemon',
  templateUrl: './detail-pokemon.page.html',
  styleUrls: ['./detail-pokemon.page.scss'],
  standalone: true,
  imports: [IonToolbar, IonHeader, IonImg, IonRow, IonCol, IonGrid, IonCard, IonCardTitle, IonCardHeader, IonCardContent,  IonFab, IonFabButton, IonIcon, IonContent, CommonModule, FormsModule]
})
export class DetailPokemonPage {

  @Input() id!: number;
  private  pokemonService :PokemonService = inject(PokemonService);
  public pokemon!: IPokemon;
  private loadingCtrl: LoadingController = inject(LoadingController);
  private router: Router= inject(Router) ;

  constructor() {
    addIcons({
      arrowBackOutline,
    })
  }
  async ionViewWillEnter(){
    console.log(this.id);

    this.pokemonService.getPokemonId(this.id).then((pokemon:IPokemon) => {
      this.pokemon = pokemon;
    });
  }


  backToHome(){
    this.router.navigateByUrl('/list-pokemons');
  }

  getTypeGifSrc(type: string): string {
    const file = (type ?? '').toLowerCase().trim();
    return `/assets/type-pokemon/${file}.gif`;
  }
}
