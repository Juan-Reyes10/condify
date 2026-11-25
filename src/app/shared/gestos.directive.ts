import { Directive, ElementRef, EventEmitter, inject, Output, type OnDestroy, type OnInit } from '@angular/core';
import { GestureController } from '@ionic/angular';

export type Direccion = 'izquierda' | 'derecha';

@Directive({ selector: '[appGestos]' })
export class GestosDirective implements OnInit, OnDestroy {
  @Output() largaPulsacion = new EventEmitter<void>();
  @Output() deslizar = new EventEmitter<Direccion>();

  private el = inject(ElementRef);
  private gestureCtrl = inject(GestureController);
  private gesture?: ReturnType<GestureController['create']>;
  private temporizador?: ReturnType<typeof setTimeout>;
  private seMovio = false;

  ngOnInit(): void {
    this.gesture = this.gestureCtrl.create(
      {
        el: this.el.nativeElement,
        gestureName: 'gestos-condify',
        threshold: 0,
        onStart: () => {
          this.seMovio = false;
          this.temporizador = setTimeout(() => {
            if (!this.seMovio) {
              this.largaPulsacion.emit();
            }
          }, 600);
        },
        onMove: (ev) => {
          if (Math.abs(ev.deltaX) > 10 || Math.abs(ev.deltaY) > 10) {
            this.seMovio = true;
            clearTimeout(this.temporizador);
          }
        },
        onEnd: (ev) => {
          clearTimeout(this.temporizador);
          if (Math.abs(ev.deltaX) > 80) {
            this.deslizar.emit(ev.deltaX > 0 ? 'derecha' : 'izquierda');
          }
        },
      },
      true,
    );
    this.gesture.enable(true);
  }

  ngOnDestroy(): void {
    clearTimeout(this.temporizador);
    this.gesture?.destroy();
  }
}
