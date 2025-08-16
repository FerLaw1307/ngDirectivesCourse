import { Directive } from "@angular/core";

//ng g directive | ng g d
//configuración minima para una directiva selector y stand alone.
@Directive({
    selector: 'a[appEnlaceSeguro]',
    standalone: true,

})
export class EnlaceSeguroDirective{
    constructor(){
        console.log('La directiva del enlace esta activa.');
    }
}