// ============================================================
// saludo.component.ts - COMPONENTE HIJO DE EJEMPLO
// ============================================================
// Este componente muestra cómo:
//   - Recibir datos del padre (con @Input)
//   - Enviar eventos al padre (con @Output + EventEmitter)
// ============================================================

import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-saludo',                // Se usa como <app-saludo>...</app-saludo>
  standalone: true,
  templateUrl: './saludo.component.html' ,
  styleUrl: './saludo.component.css'
})
export class SaludoComponent {
  // @Input  -> el PADRE nos manda este dato
  // En el HTML del padre se ve así: <app-saludo [contador]="valor"></app-saludo>
  @Input() contador: number = 0;

  // @Output -> nosotros emitimos un evento hacia el PADRE
  // En el HTML del padre se ve así: <app-saludo (incrementar)="..."></app-saludo>
  @Output() incrementar = new EventEmitter<number>();

  // Efecto de sonido independiente del contador y sin archivos externos.
  

  sumar() {
    // Cuando emitimos, el padre recibe el nuevo valor y decide qué hacer.
    this.incrementar.emit(this.contador + 1);
  }
  reset() {
    // Cuando emitimos, el padre recibe el nuevo valor y decide qué hacer.
    this.incrementar.emit(0);
  }
}
