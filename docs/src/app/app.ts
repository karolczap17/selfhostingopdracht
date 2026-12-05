import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { pages } from './app.routes';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <nav>
      @for (page of pages; track page.path) {
        <a [routerLink]="'/' + page.path" routerLinkActive="active"
           [routerLinkActiveOptions]="{ exact: true }">{{ page.label }}</a>
      }
    </nav>
    <main><router-outlet /></main>
  `,
  styles: `
    nav { display:flex; flex-wrap:wrap; gap:.5rem; padding:1rem; background:var(--card); border-bottom:1px solid var(--border); justify-content:center; }
    nav a { padding:.35rem .9rem; border-radius:999px; text-decoration:none; color:var(--text); font-weight:600; }
    nav a.active { background:var(--accent); color:#fff; }
    main { max-width:860px; margin:2rem auto; padding:0 1rem; }
  `,
})
export class App {
  readonly pages = pages;
}
