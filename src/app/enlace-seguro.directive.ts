import { Directive, ElementRef, inject, input } from '@angular/core';
import { MonitorDirective } from './monitor.directive';

//ng g directive | ng g d
//configuración minima para una directiva selector y stand alone.
//al host se le pueden agregar eventlisteners
@Directive({
  selector: 'a[appEnlaceSeguro]',
  standalone: true,
  host: {
    '(click)': 'alConfirmarSalirPagina($event)',
  },
  hostDirectives:[MonitorDirective]
})
export class EnlaceSeguroDirective {
  parametroConsulta = input('miapp', { alias: 'appEnlaceSeguro' });
  private referenciaElementoHost = inject<ElementRef<HTMLAnchorElement>>(ElementRef);

  constructor() {
  }

  alConfirmarSalirPagina(event: MouseEvent) {
    const quiereSalir = window.confirm('¿Quieres salir de la aplicación?');

    if (quiereSalir) {
      const direccion = this.referenciaElementoHost.nativeElement.href;
      (event.target as HTMLAnchorElement).href =
        direccion + '?from=' + this.parametroConsulta();

      return;
    }

    event.preventDefault();
  }
}
