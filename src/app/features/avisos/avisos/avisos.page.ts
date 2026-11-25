import { Component, signal } from '@angular/core';
import {
  IonButton,
  IonContent,
  IonHeader,
  IonItem,
  IonItemOption,
  IonItemOptions,
  IonItemSliding,
  IonLabel,
  IonList,
  IonNote,
  IonTitle,
  IonToolbar,
} from '@ionic/angular';

interface Aviso {
  id: number;
  titulo: string;
  detalle: string;
  fecha: string;
}

const AVISOS_INICIALES: Aviso[] = [
  { id: 1, titulo: 'Corte de agua programado', detalle: 'Sábado de 8:00 a.m. a 12:00 p.m.', fecha: '14 nov' },
  { id: 2, titulo: 'Asamblea de propietarios', detalle: 'Salón social, 7:00 p.m.', fecha: '10 nov' },
  { id: 3, titulo: 'Mantenimiento de ascensor', detalle: 'Edificio 8, martes por la mañana', fecha: '05 nov' },
];

@Component({
  selector: 'app-avisos',
  templateUrl: './avisos.page.html',
  styleUrls: ['./avisos.page.scss'],
  imports: [
    IonButton,
    IonContent,
    IonHeader,
    IonItem,
    IonItemOption,
    IonItemOptions,
    IonItemSliding,
    IonLabel,
    IonList,
    IonNote,
    IonTitle,
    IonToolbar,
  ],
})
export class AvisosPage {
  avisos = signal<Aviso[]>([...AVISOS_INICIALES]);

    eliminar(a: Aviso, slider: IonItemSliding): void {
    slider.close();
    this.avisos.update((lista) => lista.filter((x) => x.id !== a.id));
  }

    archivar(a: Aviso, slider: IonItemSliding): void {
    slider.close();
    // Por ahora se oculta igual que eliminar; más adelante se guardará en un historial.
    this.avisos.update((lista) => lista.filter((x) => x.id !== a.id));
  }

    restaurar(): void {
    this.avisos.set([...AVISOS_INICIALES]);
  }
}
