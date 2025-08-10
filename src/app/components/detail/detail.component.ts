import { Component, inject, Input, OnInit } from '@angular/core';
import {
  IonBadge,IonButton,IonButtons,IonCard,IonCardContent,IonCardHeader,
  IonCardSubtitle,IonChip,IonCol,IonContent,IonFooter,IonGrid,IonIcon,
  IonImg,IonItem,IonLabel,IonNote,IonRow,IonThumbnail,IonToolbar,ModalController,
} from '@ionic/angular/standalone';
import { CommonModule } from '@angular/common';
import { addIcons } from 'ionicons';
import { chevronBackCircleOutline, heartOutline, informationCircleOutline } from 'ionicons/icons';

@Component({
  selector: 'app-detail',
  templateUrl: './detail.component.html',
  styleUrls: ['./detail.component.scss'],
  standalone: true,
  imports: [
    CommonModule,IonBadge,IonButton,IonButtons,IonCard,IonCardContent,
    IonCardHeader,IonCardSubtitle,IonChip,IonCol,IonContent,IonFooter,
    IonGrid,IonIcon,IonImg,IonItem,IonLabel,IonRow,IonThumbnail,IonToolbar,
  ],
})
export class DetailComponent implements OnInit {
  // Agregando Inputs para recibir parametros en el componente
  @Input() data: any

  // Inyectando las dependencias
  private modalCtrl = inject(ModalController)

  oculto = 150
  backdrop: string = ""
  catImg: string = ""
  catImg2: string = ""
  heart = 'heart-outline'
  favoriteColor = 'light-goldenrod-yellow'
  exist = false

  constructor() {
    addIcons({informationCircleOutline,chevronBackCircleOutline,heartOutline});
  }

  ngOnInit() {
    switch (this.data.types[0].type.name) {
      case "bug":
        this.backdrop = "assets/img/bug.jpg"
        this.catImg = "assets/icon/bug.png"
        if(this.data.types.length > 1)
          this.catImg2 = "assets/icon/"+ this.data.types[1].type.name +".png"
        break
      case "dark":
        this.backdrop = "assets/img/dark.jpg"
        this.catImg = "assets/icon/dark.png"
        if(this.data.types.length > 1)
          this.catImg2 = "assets/icon/"+ this.data.types[1].type.name +".png"
        break
      case "dragon":
        this.backdrop = "assets/img/dragon.jpg"
        this.catImg = "assets/icon/dragon.png"
        if(this.data.types.length > 1)
          this.catImg2 = "assets/icon/"+ this.data.types[1].type.name +".png"
        break
      case "electric":
        this.backdrop = "assets/img/electric.jpg"
        this.catImg = "assets/icon/electric.png"
        if(this.data.types.length > 1)
          this.catImg2 = "assets/icon/"+ this.data.types[1].type.name +".png"
        break
      case "fairy":
        this.backdrop = "assets/img/fairy.jpg"
        this.catImg = "assets/icon/fairy.png"
        if(this.data.types.length > 1)
          this.catImg2 = "assets/icon/"+ this.data.types[1].type.name +".png"
        break
      case "fighting":
        this.backdrop = "assets/img/fighting.jpg"
        this.catImg = "assets/icon/fighting.png"
        if(this.data.types.length > 1)
          this.catImg2 = "assets/icon/"+ this.data.types[1].type.name +".png"
        break
      case "fire":
        this.backdrop = "assets/img/fire.jpg"
        this.catImg = "assets/icon/fire.png"
        if(this.data.types.length > 1)
          this.catImg2 = "assets/icon/"+ this.data.types[1].type.name +".png"
        break
      case "fliying":
        this.backdrop = "assets/img/fliying.jpg"
        this.catImg = "assets/icon/fliying.png"
        if(this.data.types.length > 1)
          this.catImg2 = "assets/icon/"+ this.data.types[1].type.name +".png"
        break
      case "ghost":
        this.backdrop = "assets/img/ghost.jpg"
        this.catImg = "assets/icon/ghost.png"
        if(this.data.types.length > 1)
          this.catImg2 = "assets/icon/"+ this.data.types[1].type.name +".png"
        break
      case "grass":
        this.backdrop = "assets/img/grass.jpg"
        this.catImg = "assets/icon/grass.png"
        if(this.data.types.length > 1)
          this.catImg2 = "assets/icon/"+ this.data.types[1].type.name +".png"
        break
      case "ground":
        this.backdrop = "assets/img/ground.jpg"
        this.catImg = "assets/icon/ground.png"
        if(this.data.types.length > 1)
          this.catImg2 = "assets/icon/"+ this.data.types[1].type.name +".png"
        break
      case "ice":
        this.backdrop = "assets/img/ice.jpg"
        this.catImg = "assets/icon/ice.png"
        if(this.data.types.length > 1)
          this.catImg2 = "assets/icon/"+ this.data.types[1].type.name +".png"
        break
      case "leaf":
        this.backdrop = "assets/img/leaf.jpg"
        this.catImg = "assets/icon/leaf.png"
        if(this.data.types.length > 1)
          this.catImg2 = "assets/icon/"+ this.data.types[1].type.name +".png"
        break
      case "normal":
        this.backdrop = "assets/img/normal.jpg"
        this.catImg = "assets/icon/normal.png"
        if(this.data.types.length > 1)
          this.catImg2 = "assets/icon/"+ this.data.types[1].type.name +".png"
        break
      case "poison":
        this.backdrop = "assets/img/poison.jpg"
        this.catImg = "assets/icon/poison.png"
        if(this.data.types.length > 1)
          this.catImg2 = "assets/icon/"+ this.data.types[1].type.name +".png"
        break
      case "psychic":
        this.backdrop = "assets/img/psychic.jpg"
        this.catImg = "assets/icon/psychic.png"
        if(this.data.types.length > 1)
          this.catImg2 = "assets/icon/"+ this.data.types[1].type.name +".png"
        break
      case "rock":
        this.backdrop = "assets/img/rock.jpg"
        this.catImg = "assets/icon/rock.png"
        if(this.data.types.length > 1)
          this.catImg2 = "assets/icon/"+ this.data.types[1].type.name +".png"
        break
      case "steel":
        this.backdrop = "assets/img/steel.jpg"
        this.catImg = "assets/icon/steel.png"
        if(this.data.types.length > 1)
          this.catImg2 = "assets/icon/"+ this.data.types[1].type.name +".png"
        break
      case "water":
        this.backdrop = "assets/img/water.jpg"
        this.catImg = "assets/icon/water.png"
        if(this.data.types.length > 1)
          this.catImg2 = "assets/icon/"+ this.data.types[1].type.name +".png"
        break
    }
  }

  getObjectKeys(obj: any): string[] {
    return Object.keys(obj)
  }

  onClose() {
    this.modalCtrl.dismiss()
  }
}
