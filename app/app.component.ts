import { Component, signal } from '@angular/core';
import { HeaderComponent } from "./header/header";
import { FooterComponent } from './footer/footer';
import { LoginComponent } from './login/login';
import { Game } from "./game/game";
import { RouterOutlet } from '@angular/router';


@Component({
  selector: 'app-root',
  standalone:true,
  imports: [HeaderComponent, FooterComponent,  RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.componenet.css'
})
export class AppComponent {
  protected readonly title = signal('rock-paper-scissors');
}
