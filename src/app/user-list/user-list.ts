import { Component } from '@angular/core';
import { FilterStatus, FILTER_STATUS } from '../models/filter-status';
import {UserService} from '../user';

interface User {
  id: number;
  name: string;
  email: string;
  active: boolean;
}

@Component({
  selector: 'app-user-list',
  templateUrl: './user-list.html',
  styleUrls: ['./user-list.scss'],
  standalone: true
})
export class UserListComponent {
  pending = true;
  users: User[] = [];
  filteredUsers: User[] = [];
  searchTerm: string = '';
  filterStatus: FilterStatus = 'all';

  selectedUser: User | null = null;

  readonly FILTER_STATUS = FILTER_STATUS;

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.userService.getUsers().subscribe(data => {
      this.users = data;
      this.applyFilters();
      this.pending = false;
    });
  }

  onUserClick(user: User): void {
    this.selectedUser = user;
  }

  onSearchChange(): void {
    this.applyFilters();
  }

  onFilterChange(value: string): void {
    if (this.FILTER_STATUS.includes(value as FilterStatus)) {
      this.filterStatus = value as FilterStatus;
    }
    this.applyFilters();
  }

  private applyFilters(): void {
    this.filteredUsers = this.users.filter(user => {
      const matchesSearch = user.name.toLowerCase().includes(this.searchTerm.toLowerCase());
      let matchesStatus = true;

      if (this.filterStatus === 'active') {
        matchesStatus = user.active;
      } else if (this.filterStatus === 'inactive') {
        matchesStatus = !user.active;
      }

      return matchesSearch && matchesStatus;
    });
  }
}
