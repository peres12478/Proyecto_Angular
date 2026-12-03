// ============================================================
// app.component.ts - COMPONENTE RAÍZ
// ============================================================
// Un componente es un bloque reutilizable de UI con tres partes:
//   1) Lógica (este archivo .ts) -> datos y comportamiento
//   2) Vista (template HTML)      -> lo que se ve en pantalla
//   3) Estilo (CSS)              -> cómo se ve
//
// El @Component({...}) "decora" la clase y le dice a Angular:
//   - selector: nombre de la etiqueta HTML (<app-root>)
//   - standalone: este componente se usa solo (no necesita módulos)
//   - template: HTML inline (también podría ser un archivo aparte)
//   - styles:   CSS inline (también podría ser un archivo aparte)
// ============================================================

import { Component, signal } from '@angular/core';
import { SaludoComponent } from './saludo/saludo.component';
import { FormsModule } from '@angular/forms';
import { ListaComponent } from './lista/lista.component';
@Component({
  selector: 'app-root',                  // <app-root> en index.html
  standalone: true,                       // Componente independiente (Angular moderno)
  imports: [SaludoComponent , FormsModule , ListaComponent ],             // Aquí se importan otros componentes que usa la plantilla
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})

export class AppComponent {
  // -------- DATOS (estado del componente) --------
  lenguajes = ['python' , 'C#', 'c++' , 'java']
  // Con "signal" Angular sabe CUÁNDO cambia el dato y actualiza la vista.
  // Piensa en un signal como una variable "reactiva".
  contador = signal(0);
  
  cambios = signal<number>(0);
  info = 'Hola, este es tu primer proyecto Angular.';
  titulo = '🌱 Mi primera app Angular'
  // -------- MÉTODOS (comportamiento) --------
  colorSaludo = '#2f739b';
  colortitulo = '#1a1c1e';
  cambiarTitulo() {
    this.info = '¡El título ha cambiado! Has hecho clic a las ' + new Date().toLocaleTimeString();
    this.cambios.update(i => i + 1);
    
    this.titulo = 'Felicidades viste que me cambie ahora presiona el boton , me has cambiado ';
    if(this.cambios() >= 10 && this.cambios() < 30){
      this.titulo = 'En serio sigues presionandome que sorpresa';
    }else if(this.cambios() >= 30 && this.cambios() < 50){
      this.titulo = 'No tienes nada mas que hacer sabes que ya no me voy a cambiar mas';
    }else if(this.cambios() >= 50){
      this.titulo = 'Enserio ya no mas' ;
    }
  }
  resetear(){
    this.cambios.set(0);
    this.titulo = '🌱 Mi primera app Angular' ;
  }
  

  // Se ejecuta cuando el componente hijo (<app-saludo>) emite el evento "incrementar"
  contadorActualizado(nuevoValor: number) {
    this.contador.set(nuevoValor);
  }
}
