import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserTableComponent } from './components/user-table/user-table.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, UserTableComponent],
  template: `<h1>Random Users</h1>
             <app-user-table></app-user-table>`,
})
export class AppComponent {}
