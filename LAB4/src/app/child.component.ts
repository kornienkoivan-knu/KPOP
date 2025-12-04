import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'child-comp',
  standalone: true,      
  imports: [CommonModule], 
  templateUrl: './child.component.html',
  styleUrls: ['./child.component.css']
})
export class ChildComponent {
  @Input() text: string = '';

  get sortedWords(): string[] {
    if (!this.text) return [];
    return this.text
      .split(' ')
      .filter(word => word.trim() !== '')
      .sort((a, b) => a.localeCompare(b));
  }
}
