import { Directive, ElementRef, inject } from '@angular/core';

@Directive({
  selector: '[appMonitor]',
  standalone: true,
  host:{
    '(click)': 'onMonitoring()'
  }
})
export class MonitorDirective {

  private elementRef = inject(ElementRef);

  onMonitoring(){
    console.log("Click on console");
    console.log(this.elementRef.nativeElement);
  }
 
}
