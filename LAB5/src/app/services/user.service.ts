import { Injectable } from '@angular/core';
import axios from 'axios';
import { Observable, from } from 'rxjs';

export interface User {
  name: { first: string; last: string };
  gender: string;
  dob: { date: string; age: number };
  email: string;
  phone: string;
  picture: { large: string };
}

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private apiUrl = 'https://randomuser.me/api/?results=10';

  getUsers(): Observable<User[]> {
    return from(axios.get(this.apiUrl).then(res => res.data.results));
    }
}
