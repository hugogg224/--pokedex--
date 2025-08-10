import { Component, inject, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  AnimationController,IonBadge,IonButton,IonButtons,IonCard,IonCardContent,
  IonCardSubtitle,IonCardTitle,IonCol,IonContent,IonHeader,IonIcon,IonImg,
  IonInfiniteScroll,IonInfiniteScrollContent,IonModal,IonRow,IonTitle,
  IonToolbar,ModalController,
} from '@ionic/angular/standalone';
import { PokeapiService } from 'src/app/services/pokeapi.service';
import { Item, Pokemon } from 'src/app/interfaces/ipokemon';
import { addIcons } from 'ionicons';
import {
  airplane,aperture,body,bonfire,bug,construct,earth,eye,fitness,flame,
  flash,help,leaf,menuOutline,moon,optionsOutline,personCircleOutline,
  rocket,rose,searchCircleOutline,skull,snow,water,
} from 'ionicons/icons';
import { RouterLink } from '@angular/router';
import { DetailComponent } from 'src/app/components/detail/detail.component';
import { SearchComponent } from 'src/app/components/search/search.component';
import { SkeletonComponent } from 'src/app/components/skeleton/skeleton.component';

@Component({
  selector: 'app-main',
  templateUrl: './main.page.html',
  styleUrls: ['./main.page.scss'],
  standalone: true,
  imports: [
    CommonModule,IonBadge,IonButton,IonButtons,IonCard,IonCardContent,IonCardSubtitle,
    IonCardTitle,IonCol,IonContent,IonHeader,IonIcon,IonImg,IonInfiniteScroll,
    IonInfiniteScrollContent,IonRow,IonTitle,IonToolbar,RouterLink,SkeletonComponent
  ],
})
export class MainPage implements OnInit {
  @ViewChild('modal', { static: true }) modal!: IonModal;
  // Inyección de dependencias
  private pokemonSrvc = inject(PokeapiService);
  private modalCtrl = inject(ModalController);
  private animationCtrl = inject(AnimationController);

  // Atributos de clase
  pokemonList: Pokemon[] = [];
  offset: number = 0;
  limit: number = 10;
  allPokemonList: Item[] = [];
  selectedPokemon: string = ''
  selectedPokemonsText: string = '0 Items';
  loaded: boolean = false

  constructor() {
    addIcons({
      airplane,aperture,body,bonfire,bug,construct,earth,eye,fitness,flame,
      flash,help,leaf,menuOutline,moon,optionsOutline,personCircleOutline,
      rocket,rose,searchCircleOutline,skull,snow,water,
    });
  }

  ngOnInit() {
    this.loadPokemon();
  }

  loadPokemon(event?: any) {
    this.pokemonSrvc.getPokemonList(this.offset).subscribe({
      next: (data) => {
        this.pokemonList = data; // Asigna la lista de Pokémon al arreglo
        this.loaded = true; // Desactivando el skeleton
      },
      error: (error) => {
        console.error('Error al cargar Pokémon', error); // Manejo de errores
      },
    });
  }

  loadMore(event: any) {
    this.offset += this.limit; // Aumenta el offset para la siguiente carga
    this.pokemonSrvc.getPokemonList(this.offset).subscribe({
      next: (data) => {
        this.pokemonList.push(...data); // Agrega los nuevos Pokémon al listado existente
        event.target.complete(); // Indica que la carga ha terminado
      },
      error: (error) => {
        console.error('Error al cargar más Pokémon', error); // Manejo de errores
        event.target.complete(); // Asegúrate de completar el evento incluso si hay un error
      },
    });
  }

  getIconByType(type: string): string {
    const typeIconMap: { [key: string]: string } = {
      grass: 'leaf',
      fire: 'flame',
      water: 'water',
      electric: 'flash',
      bug: 'bug',
      poison: 'skull',
      ground: 'earth',
      rock: 'aperture',
      psychic: 'eye',
      ghost: 'bonfire',
      dragon: 'rocket',
      dark: 'moon',
      steel: 'construct',
      fairy: 'rose',
      ice: 'snow',
      fighting: 'fitness',
      flying: 'airplane',
      normal: 'body',
    };

    // Retorna el icono correspondiente o un valor por defecto
    return typeIconMap[type] || 'help'; // 'help' es un ícono por defecto si no se encuentra el tipo
  }

  async goToDetail(data: any) {
    const modal = await this.modalCtrl.create({
      component: DetailComponent,
      componentProps: { data },
      animated: true,
      enterAnimation: this.enterAnimation,
      leaveAnimation: this.leaveAnimation,
    });

    modal.present();
  }

  enterAnimation = (baseEl: HTMLElement) => {
    const root = baseEl.shadowRoot;

    const backdropAnimation = this.animationCtrl
      .create()
      .addElement(root?.querySelector('ion-backdrop')!)
      .fromTo('opacity', '0.01', 'var(--backdrop-opacity)');

    const wrapperAnimation = this.animationCtrl
      .create()
      .addElement(root?.querySelector('.modal-wrapper')!)
      .keyframes([
        { offset: 0, opacity: '0', transform: 'scale(0)' },
        { offset: 1, opacity: '0.99', transform: 'scale(1)' },
      ]);

    return this.animationCtrl
      .create()
      .addElement(baseEl)
      .easing('ease-out')
      .duration(600)
      .addAnimation([backdropAnimation, wrapperAnimation]);
  };

  leaveAnimation = (baseEl: HTMLElement) => {
    return this.enterAnimation(baseEl).direction('reverse');
  };

  searchPokemon() {
    this.pokemonSrvc.getAllPokemonList().subscribe({
      next: async (data) => {
        this.allPokemonList = data; // Asigna la lista de Pokémon al arreglo
        const modal = await this.modalCtrl.create({
          component: SearchComponent,
          componentProps: {
            title: 'Search by name',
            items: this.allPokemonList,
            selectedItem: this.selectedPokemon,
          },
          animated: true,
          cssClass: 'pokesearch',
        });

        modal.onDidDismiss().then((data) => {
          if (data.data) {
            // console.log(data.data);
            // Recoge la lista de Pokémon seleccionados
            this.selectedPokemon = data.data;

            this.pokemonSelectionChanged(data.data)
          }
        });

        await modal.present();
      },
      error: (error) => {
        console.error('Error al cargar Pokémon', error); // Manejo de errores
      },
    });
  }

  pokemonSelectionChanged(pokemonName: string) {
    this.pokemonSrvc.getPokemonByName(pokemonName).subscribe({
      next: (resp) =>{
        // console.log(resp);
        // this.modalCtrl.dismiss();
        this.goToDetail(resp)
      },
      error: (error) => {
        console.error(error);
      }
    })
  }
}