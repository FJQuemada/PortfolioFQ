import { Component } from '@angular/core';

@Component({
  selector: 'app-navbar-component',
  imports: [],
  templateUrl: './navbar-component.html',
  styleUrl: './navbar-component.css',
})
export class NavbarComponent {
  secciones = [
    { nombre: 'Inicio', enlace: '#containerInicio' },
    { nombre: 'Sobre mí', enlace: '#containerSobreMi' },
    { nombre: 'Tecnologías', enlace: '#containerConocimientos' },
    { nombre: 'Experiencia', enlace: '#containerExperiencia' },
    { nombre: 'Proyectos', enlace: '#containerProyectos' },
    { nombre: 'Contacto', enlace: '#containerContacto' },
  ];
}
