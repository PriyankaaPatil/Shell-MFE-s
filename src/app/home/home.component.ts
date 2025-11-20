import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="home-container">
      <h1>Shell MFE Home</h1>
      <p>Welcome to the Micro Frontend Shell Application</p>
      
      <div class="mfe-cards">
        <div class="card" routerLink="/tas">
          <h3>TAS Navigation</h3>
          <p>Task Assignment System - Version 1.0.0</p>
          <button>Open Module</button>
        </div>
        
        <div class="card" routerLink="/frm">
          <h3>FRM Module</h3>
          <p>Form Management System - Version 1.0.0</p>
          <button>Open Module</button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .home-container {
      max-width: 1200px;
      margin: 0 auto;
    }

    h1 {
      color: #1976d2;
      margin-bottom: 1rem;
    }

    .mfe-cards {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 2rem;
      margin-top: 2rem;
    }

    .card {
      background: white;
      padding: 2rem;
      border-radius: 8px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
      cursor: pointer;
      transition: transform 0.2s, box-shadow 0.2s;
    }

    .card:hover {
      transform: translateY(-4px);
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    }

    .card h3 {
      color: #1976d2;
      margin-bottom: 0.5rem;
    }

    .card button {
      background: #1976d2;
      color: white;
      border: none;
      padding: 0.5rem 1rem;
      border-radius: 4px;
      cursor: pointer;
      margin-top: 1rem;
    }

    .card button:hover {
      background: #1565c0;
    }
  `]
})
export class HomeComponent {}
