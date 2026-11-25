import { DecimalPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import {
  ActionSheetController,
  IonBadge,
  IonButtons,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardSubtitle,
  IonCardTitle,
  IonContent,
  IonFab,
  IonFabButton,
  IonHeader,
  IonIcon,
  IonItem,
  IonLabel,
  IonList,
  IonListHeader,
  IonMenuButton,
  IonNote,
  IonTitle,
  IonToolbar,
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import { checkmarkCircle, shareSocial } from 'ionicons/icons';

import { GestosDirective, type Direccion } from '../../../shared/gestos.directive';
import { PinchZoomDirective } from '../../../shared/pinch-zoom.directive';

interface Cuota {
  mes: string;
  monto: number;
  estado: 'Pendiente' | 'Pagada';
  vence: string;
}

@Component({
  selector: 'app-cuotas',
  templateUrl: './cuotas.page.html',
  styleUrls: ['./cuotas.page.scss'],
  imports: [
    DecimalPipe,
    GestosDirective,
    PinchZoomDirective,
    IonBadge,
    IonButtons,
    IonCard,
    IonCardContent,
    IonCardHeader,
    IonCardSubtitle,
    IonCardTitle,
    IonContent,
    IonFab,
    IonFabButton,
    IonHeader,
    IonIcon,
    IonItem,
    IonLabel,
    IonList,
    IonListHeader,
    IonMenuButton,
    IonNote,
    IonTitle,
    IonToolbar,
  ],
})
export class CuotasPage {
  private actionSheetCtrl = inject(ActionSheetController);

  cuotas: Cuota[] = [
    { mes: 'Agosto 2026', monto: 3500, estado: 'Pagada', vence: '31 ago' },
    { mes: 'Septiembre 2026', monto: 3500, estado: 'Pagada', vence: '30 sep' },
    { mes: 'Octubre 2026', monto: 3500, estado: 'Pagada', vence: '31 oct' },
    { mes: 'Noviembre 2026', monto: 3500, estado: 'Pendiente', vence: '30 nov' },
  ];
  indice = this.cuotas.length - 1;

  constructor() {
    addIcons({ checkmarkCircle, shareSocial });
  }

  get cuota(): Cuota {
    return this.cuotas[this.indice];
  }

  seleccionar(i: number): void {
    this.indice = i;
  }

  cambiarMes(direccion: Direccion): void {
    if (direccion === 'izquierda' && this.indice < this.cuotas.length - 1) {
      this.indice++;
    }
    if (direccion === 'derecha' && this.indice > 0) {
      this.indice--;
    }
  }

  async opciones(): Promise<void> {
    const sheet = await this.actionSheetCtrl.create({
      header: this.cuota.mes,
      buttons: [
        { text: 'Ver desglose' },
        { text: 'Compartir comprobante' },
        { text: 'Cancelar', role: 'cancel' },
      ],
    });
    await sheet.present();
  }
}
