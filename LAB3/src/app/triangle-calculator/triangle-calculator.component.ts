import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-triangle-calculator',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <h2>Triangle Calculator</h2>
    <label>
      Катет A:
      <input type="number" [(ngModel)]="a" placeholder="Введіть a">
    </label>
    <br/>
    <label>
      Катет B:
      <input type="number" [(ngModel)]="b" placeholder="Введіть b">
    </label>
    <br/><br/>
    <button (click)="calculate()">Обчислити</button>
    <div *ngIf="hypotenuse && area">
      <p>Гіпотенуза: {{ hypotenuse | number:'1.2-2' }}</p>
      <p>Площа: {{ area | number:'1.2-2' }}</p>
    </div>
  `
})
export class TriangleCalculatorComponent {
  a = 0;
  b = 0;
  hypotenuse: number | null = null;
  area: number | null = null;

  calculate() {
    this.hypotenuse = Math.sqrt(this.a ** 2 + this.b ** 2);
    this.area = (this.a * this.b) / 2;
  }
}
