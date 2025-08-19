import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { AutenticacionService } from './autenticacion.service';
import { MonitorDirective } from '../monitor.directive';

@Component({
  selector: 'app-autenticacion',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './autenticacion.component.html',
  styleUrl: './autenticacion.component.css',
  hostDirectives: [MonitorDirective],
})
export class AutenticacionComponent {
  //[(ngModel)] es una directiva de atributo hace vinculación bidireccional.
  //Directivas estructurales cambia el comportamiento del y la estructura del DOM.
  //Directivas de atributo solo cambia el comportamiento de un elemento en particular.

  //En Angular moderno ya no quedan directivas estructuradas incorporadas que sean estandar, han sido reemplazadas por estrucuras mas modernas.
  email = signal('');
  clave = signal('');
  private autenticacionService = inject(AutenticacionService);

  alEnviar() {
    this.autenticacionService.autenticar(this.email(), this.clave());
  }
}
