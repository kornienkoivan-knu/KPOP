import { Component, ChangeDetectorRef } from '@angular/core'; 
import { CommonModule, DatePipe } from '@angular/common';
import { UserService, User } from '../../services/user.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-user-table',
  standalone: true,
  imports: [CommonModule, FormsModule, DatePipe],
  templateUrl: './user-table.component.html',
  styleUrls: ['./user-table.component.css'],
})
export class UserTableComponent {
  users: User[] = [];
  selectedUser: User | null = null;
  favorites: User[] = [];

  constructor(
    private userService: UserService,
    private cdr: ChangeDetectorRef 
  ) {
    this.loadUsers();
  }

  loadUsers() {
    this.userService.getUsers().subscribe(users => {
      this.users = users;
      this.cdr.detectChanges(); 
    });
  }

  openPopup(user: User) {
    this.selectedUser = user;
  }

  closePopup() {
    this.selectedUser = null;
  }

  addFavorite(user: User) {
    if (!this.favorites.includes(user)) {
      this.favorites.push(user);
    }
  }
}