import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonBackButton,IonButtons,IonCard,IonCardContent,IonCardHeader,
  IonCardSubtitle,IonCardTitle,IonContent,IonHeader,IonIcon,
  IonImg,IonItem,IonLabel,IonList,IonListHeader,IonTitle,IonToolbar,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
  logoAngular,logoCss3,logoHtml5,logoJavascript,
} from 'ionicons/icons';

@Component({
  selector: 'app-author',
  templateUrl: './author.page.html',
  styleUrls: ['./author.page.scss'],
  standalone: true,
  imports: [
    CommonModule,FormsModule,IonBackButton,IonButtons,IonCard,IonCardContent,
    IonCardHeader,IonCardSubtitle,IonCardTitle,IonContent,IonHeader,IonIcon,
    IonImg,IonItem,IonLabel,IonList,IonListHeader,IonTitle,IonToolbar,
  ],
})
export class AuthorPage implements OnInit {
  constructor() {
    addIcons({ logoAngular,logoCss3,logoHtml5,logoJavascript });
  }

  ngOnInit() {
    console.log();
  }
}
