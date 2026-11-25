import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import {
  IonApp,
  IonContent,
  IonHeader,
  IonIcon,
  IonItem,
  IonLabel,
  IonList,
  IonMenu,
  IonMenuToggle,
  IonRouterOutlet,
  IonSplitPane,
  IonTitle,
  IonToolbar,
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import { home, megaphone, person, wallet } from 'ionicons/icons';

interface OpcionMenu {
  titulo: string;
  ruta: string;
  icono: string;
}

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  imports: [
    RouterLink,
    RouterLinkActive,
    IonApp,
    IonContent,
    IonHeader,
    IonIcon,
    IonItem,
    IonLabel,
    IonList,
    IonMenu,
    IonMenuToggle,
    IonRouterOutlet,
    IonSplitPane,
    IonTitle,
    IonToolbar,
  ],
})
export class AppComponent {
  opciones: OpcionMenu[] = [
    { titulo: 'Inicio', ruta: '/tabs/inicio', icono: 'home' },
    { titulo: 'Avisos', ruta: '/tabs/avisos', icono: 'megaphone' },
    { titulo: 'Cuotas', ruta: '/tabs/cuotas', icono: 'wallet' },
    { titulo: 'Perfil', ruta: '/tabs/perfil', icono: 'person' },
  ];

  constructor() {
    addIcons({ home, megaphone, person, wallet });
  }
}
