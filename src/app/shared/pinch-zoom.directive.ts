import { Directive, ElementRef, inject, type OnDestroy, type OnInit } from '@angular/core';

const ESCALA_MIN = 1;
const ESCALA_MAX = 5;

@Directive({ selector: '[appPinchZoom]' })
export class PinchZoomDirective implements OnInit, OnDestroy {
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private escala = 1;
  private x = 0;
  private y = 0;
  private distanciaInicial = 0;
  private escalaInicial = 1;
  private toqueX = 0;
  private toqueY = 0;
  private baseX = 0;
  private baseY = 0;
  private ultimoToque = 0;

  private readonly alTocar = (ev: TouchEvent): void => {
    if (ev.touches.length === 2) {
      this.distanciaInicial = this.distancia(ev);
      this.escalaInicial = this.escala;
    } else if (ev.touches.length === 1) {
      this.iniciarArrastre(ev.touches[0]);
      const ahora = Date.now();
      if (ahora - this.ultimoToque < 300) {
        this.reiniciar();
      }
      this.ultimoToque = ahora;
    }
  };

  private readonly alMover = (ev: TouchEvent): void => {
    if (ev.touches.length === 2 && this.distanciaInicial > 0) {
      ev.preventDefault();
      const factor = this.distancia(ev) / this.distanciaInicial;
      this.escala = Math.min(ESCALA_MAX, Math.max(ESCALA_MIN, this.escalaInicial * factor));
      this.aplicar();
    } else if (ev.touches.length === 1 && this.escala > 1) {
      ev.preventDefault();
      this.x = this.baseX + (ev.touches[0].clientX - this.toqueX);
      this.y = this.baseY + (ev.touches[0].clientY - this.toqueY);
      this.aplicar();
    }
  };

  private readonly alSoltar = (ev: TouchEvent): void => {
    if (this.escala <= 1.01) {
      this.reiniciar();
    } else if (ev.touches.length === 1) {
      this.iniciarArrastre(ev.touches[0]);
    }
  };

  // Ctrl + rueda del mouse (o pellizco en el trackpad) para probar en la computadora.
  private readonly alRueda = (ev: WheelEvent): void => {
    if (!ev.ctrlKey) {
      return;
    }
    ev.preventDefault();
    const cambio = ev.deltaY < 0 ? 0.2 : -0.2;
    this.escala = Math.min(ESCALA_MAX, Math.max(ESCALA_MIN, this.escala + cambio));
    if (this.escala === ESCALA_MIN) {
      this.reiniciar();
    } else {
      this.aplicar();
    }
  };

  private readonly alDobleClic = (): void => {
    this.reiniciar();
  };

  ngOnInit(): void {
    this.el.style.touchAction = 'none';
    this.el.style.transformOrigin = 'center center';
    this.el.addEventListener('touchstart', this.alTocar, { passive: false });
    this.el.addEventListener('touchmove', this.alMover, { passive: false });
    this.el.addEventListener('touchend', this.alSoltar);
    this.el.addEventListener('wheel', this.alRueda, { passive: false });
    this.el.addEventListener('dblclick', this.alDobleClic);
  }

  ngOnDestroy(): void {
    this.el.removeEventListener('touchstart', this.alTocar);
    this.el.removeEventListener('touchmove', this.alMover);
    this.el.removeEventListener('touchend', this.alSoltar);
    this.el.removeEventListener('wheel', this.alRueda);
    this.el.removeEventListener('dblclick', this.alDobleClic);
  }

  private distancia(ev: TouchEvent): number {
    const a = ev.touches[0];
    const b = ev.touches[1];
    return Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
  }

  private iniciarArrastre(toque: Touch): void {
    this.toqueX = toque.clientX;
    this.toqueY = toque.clientY;
    this.baseX = this.x;
    this.baseY = this.y;
  }

  private aplicar(): void {
    // Evita que la imagen se salga del recuadro al moverla con zoom.
    const maxX = (this.el.offsetWidth * (this.escala - 1)) / 2;
    const maxY = (this.el.offsetHeight * (this.escala - 1)) / 2;
    this.x = Math.max(-maxX, Math.min(maxX, this.x));
    this.y = Math.max(-maxY, Math.min(maxY, this.y));
    this.el.style.transform = `translate(${this.x}px, ${this.y}px) scale(${this.escala})`;
  }

  private reiniciar(): void {
    this.escala = 1;
    this.x = 0;
    this.y = 0;
    this.aplicar();
  }
}
