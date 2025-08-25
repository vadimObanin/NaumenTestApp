import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';

export interface User {
  id: number;
  name: string;
  email: string;
  active: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private users: User[] = [
    { id: 1, name: 'Анна', email: 'anna@example.com', active: true },
    { id: 2, name: 'Борис', email: 'boris@example.com', active: false },
    { id: 3, name: 'Виктория', email: 'vika@example.com', active: true },
    { id: 4, name: 'Глеб', email: 'gleb@example.com', active: false },
    { id: 5, name: 'Дарья', email: 'dasha@example.com', active: true }
  ];

  getUsers(): Observable<User[]> {
    return of(this.users).pipe(delay(300));
  }
}
