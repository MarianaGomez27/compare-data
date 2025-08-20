import { Component, OnInit } from '@angular/core';
import { JsonplaceholderService } from 'src/app/core/services/jsonplaceholder.service';
import { User } from 'src/app/core/models/user.model';

@Component({
  selector: 'app-users-table',
  templateUrl: './users-table.component.html',
  styleUrls: ['./users-table.component.scss']
})
export class UsersTableComponent implements OnInit {
  users: User[] = [];
  loading = true;
  error?: string;

  constructor(private api: JsonplaceholderService) {}

  ngOnInit(): void {
    this.api.getUsers().subscribe({
      next: (users) => { this.users = users; this.loading = false; },
      error: () => { this.error = 'No se pudo cargar la lista de usuarios.'; this.loading = false; }
    });
  }
}
