import {Component, signal} from '@angular/core';
import {UserListComponent} from './user-list/user-list';

@Component({
  selector: 'app-root',
  imports: [UserListComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('NaumenTestApp');
}
