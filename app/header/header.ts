import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { SessionService } from '../services/session/session';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './header.html',
  styleUrls: ['./header.css']
})
export class HeaderComponent {
  constructor(public session: SessionService, private router: Router) {}

  logout() {
    this.session.logout();
    this.router.navigate(['/login']);
  }
}