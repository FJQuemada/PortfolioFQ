import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-proyecto-component',
  imports: [],
  templateUrl: './proyecto-component.html',
  styleUrl: './proyecto-component.css',
})
export class ProyectoComponent {
  @Input() name = '';
  @Input() description = '';
  @Input() img = '';
  @Input() url = '';
  @Input() button = '';
  @Input() frameworks: string[] = [];
}
