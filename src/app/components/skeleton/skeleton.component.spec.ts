import { Component, Input } from '@angular/core';
import {
  IonCard,
  IonCardContent,
  IonCol,
  IonLabel,
  IonRow,
  IonSkeletonText,
  IonThumbnail,
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-skeleton',
  templateUrl: './skeleton.component.html',
  styleUrls: ['./skeleton.component.scss'],
  standalone: true,
  imports: [
    IonCard,
    IonCardContent,
    IonCol,
    IonLabel,
    IonRow,
    IonSkeletonText,
    IonThumbnail,
  ],
})
export class SkeletonComponent {
  @Input() loaded: boolean = false;

  constructor() {}
}
