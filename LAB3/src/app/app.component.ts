import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TriangleCalculatorComponent } from './triangle-calculator/triangle-calculator.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, TriangleCalculatorComponent],
  template: `
    <h1>Triangle Dashboard</h1>
    <app-triangle-calculator></app-triangle-calculator>
  `
})
export class AppComponent {}
