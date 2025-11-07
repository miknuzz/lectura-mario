import { Component } from '@angular/core';
import { MarioComponent } from './mario/mario';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [MarioComponent],
  template: `<app-mario />`
})
export class AppComponent {}
