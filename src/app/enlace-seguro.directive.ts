import { Directive, ElementRef, inject, input } from '@angular/core';

//ng g directive | ng g d
//configuración minima para una directiva selector y stand alone.
//al host se le pueden agregar eventlisteners
@Directive({
  selector: 'a[appEnlaceSeguro]',
  standalone: true,
  host: {
    '(click)': 'alConfirmarSalirPagina($event)',
  },
})
export class EnlaceSeguroDirective {
  parametroConsulta = input('miapp', { alias: 'appEnlaceSeguro' });
  private referenciaElementoHost = inject<ElementRef<HTMLAnchorElement>>(ElementRef);

  constructor() {
    console.log('La directiva del enlace esta activa.');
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
