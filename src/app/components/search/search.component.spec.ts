import {
  Component,EventEmitter,inject,Input,OnInit,Output,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  IonButton,IonButtons,IonContent,IonHeader,IonItem,
  IonList,IonRadio,IonRadioGroup,IonSearchbar,IonTitle,
  IonToolbar,ModalController,
} from '@ionic/angular/standalone';
import { Item } from 'src/app/interfaces/ipokemon';

@Component({
  selector: 'app-search',
  templateUrl: './search.component.html',
  styleUrls: ['./search.component.scss'],
  standalone: true,
  imports: [
    FormsModule,IonButton,IonButtons,IonContent,IonHeader,
    IonItem,IonList,IonRadio,IonRadioGroup,IonSearchbar,
    IonTitle,IonToolbar,
  ],
})
export class SearchComponent implements OnInit {
  @Input() items: Item[] = [];
  @Input() selectedItem: string = '';
  @Input() title = 'Select Items';

  @Output() selectionCancel = new EventEmitter<void>();
  @Output() selectionChange = new EventEmitter<string>();

  private modalCtrl = inject(ModalController);

  filteredItems: Item[] = [];
  searchQuery: string = '';

  ngOnInit() {
    this.filteredItems = [...this.items.slice(0, 6)];
  }

  searchbarInput(ev: any) {
    this.filterList(ev.target.value);
  }

  filterList(searchQuery: string | undefined) {
    if (searchQuery === undefined || searchQuery === '') {
      this.filteredItems = [...this.items.slice(0, 8)];
    } else {
      const normalizedQuery = searchQuery.toLowerCase();
      this.filteredItems = this.items
        .filter((item) => item.text.toLowerCase().includes(normalizedQuery))
        .slice(0, Math.min(6, this.items.length)); // Limita la búsqueda a los primeros 8 resultados
    }
  }

  // Métodos de confirmación y cancelación
  // Emitir evento al confirmar la selección
  confirmChanges() {
    this.selectionChange.emit(this.selectedItem); // Emite el string seleccionado
    this.modalCtrl.dismiss(this.selectedItem); // Envía el valor y cierra el modal
  }

  // Emitir evento al cancelar
  cancelChanges() {
    this.selectionCancel.emit();
    this.modalCtrl.dismiss(); // Cerrar sin enviar datos
  }

  radioChange(ev: any) {
    const value = ev.detail.value;

    if (value) {
      this.selectedItem = value; // Asigna el valor seleccionado
      this.searchQuery = value; // Actualiza el campo de búsqueda
    }
  }
}
