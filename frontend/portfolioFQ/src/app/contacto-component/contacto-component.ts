import { Component } from '@angular/core';

@Component({
  selector: 'app-contacto-component',
  imports: [],
  templateUrl: './contacto-component.html',
  styleUrl: './contacto-component.css',
})
export class ContactoComponent {
  copiado = false;

  copiarEmail(): void {
    navigator.clipboard.writeText('fjquemadavalle@outlook.com').then(() => {
      this.copiado = true;
      setTimeout(() => (this.copiado = false), 2000);
    });
  }
}
