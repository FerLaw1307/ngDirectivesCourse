import { Directive, effect, inject, input, TemplateRef, ViewContainerRef } from '@angular/core';
import { Permiso } from './autenticacion.model';
import { AutenticacionService } from './autenticacion.service';

@Directive({
  selector: '[appAuthentication]',
  standalone: true,
})
export class AuthenticationDirective {
  private authenticationService = inject(AutenticacionService);
  userType = input.required<Permiso>({ alias: 'appAuthentication' });
  private templeteRef= inject(TemplateRef);//da acceso al contenido de la plantilla
  private viewContainerRef = inject(ViewContainerRef);//referencia al lugar del dom donde se esta usando en el dom donde se esta usando esta plantilla

  constructor() {
    effect(() => {
      if (this.authenticationService.permisoActivo() === this.userType()) {
        console.log(this);
        this.viewContainerRef.createEmbeddedView(this.templeteRef);
      } else {
        console.log(this);
        this.viewContainerRef.clear();
      }
    });
  }
}
