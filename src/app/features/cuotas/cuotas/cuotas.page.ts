import { DecimalPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import {
  ActionSheetController,
  IonBadge,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardSubtitle,
  IonCardTitle,
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
} from '@ionic/angular';

import { GestosDirective, type Direccion } from '../../../shared/gestos.directive';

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
    IonBadge,
    IonCard,
    IonCardContent,
    IonCardHeader,
    IonCardSubtitle,
    IonCardTitle,
    IonContent,
    IonHeader,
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

  get cuota(): Cuota {
    return this.cuotas[this.indice];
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
