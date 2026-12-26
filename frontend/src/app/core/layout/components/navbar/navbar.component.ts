import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink],
  template: `
    <header
      class="sticky top-0 z-40 h-16 shrink-0 border-b border-slate-200 bg-white/95 backdrop-blur dark:border-slate-800 dark:bg-slate-950/95"
    >
      <div class="flex h-full items-center justify-between px-4 sm:px-6">
        <a
          routerLink="/"
          class="flex items-center gap-3 rounded-lg text-lg font-bold tracking-tight text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F4C5C]/40 dark:text-slate-50"
        >
          <span
            class="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0F4C5C] text-sm text-white"
            aria-hidden="true"
          >
            M
          </span>
          MiAlmacén
        </a>

        <div
          class="flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 py-1 pl-3 pr-1.5 text-sm font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
        >
          <span>Usuario</span>
          <img
            class="h-8 w-8 rounded-full border border-slate-200 object-cover dark:border-slate-700"
            src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felipe"
            alt="Perfil"
          />
        </div>
      </div>
    </header>
  `,
})
export class NavbarComponent {}
