import { Component, signal, OnInit } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MfeConfigService, MFEConfig } from './services/mfe-config.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, CommonModule],
  template: `
    <div class="shell-container">
      <header class="header">
        <button class="hamburger" (click)="toggleMenu()">☰</button>
        <div class="logo">Shell MFE</div>
      </header>

      <nav class="sidebar" [class.open]="menuOpen()">
        <ul>
          <li>
            <a routerLink="/" 
               routerLinkActive="active" 
               [routerLinkActiveOptions]="{exact: true}" 
               (click)="closeMenu()">
              🏠 Home
            </a>
          </li>
          @for (mfe of mfeConfigs(); track mfe.name) {
            <li>
              <a [routerLink]="'/' + mfe.route" 
                 routerLinkActive="active" 
                 (click)="closeMenu()">
                {{ mfe.icon }} {{ mfe.displayName }}
              </a>
            </li>
          }
        </ul>
      </nav>

      <main class="content">
        <router-outlet></router-outlet>
      </main>
    </div>
  `,
  styleUrl: './app.css'
})
export class App implements OnInit {
  protected readonly title = signal('shell-mfe');
  protected readonly menuOpen = signal(false);
  protected readonly mfeConfigs = signal<MFEConfig[]>([]);

  constructor(private mfeConfigService: MfeConfigService) {}

  ngOnInit() {
    this.mfeConfigs.set(this.mfeConfigService.getMFEConfigs());
  }

  toggleMenu() {
    this.menuOpen.set(!this.menuOpen());
  }

  closeMenu() {
    this.menuOpen.set(false);
  }
}
