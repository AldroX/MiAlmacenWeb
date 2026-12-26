import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

const MENU_ITEMS = [
  { label: 'Dashboard', icon: '📊', link: '/dashboard' },
  { label: 'Categorías', icon: '📁', link: '/categories' },
  { label: 'Productos', icon: '📦', link: '/products' },
  { label: 'Inventario', icon: '📦', link: '/inventory' },
  { label: 'Movimientos', icon: '🔄', link: '/movements' },
];

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <aside
      class="fixed left-0 top-16 bottom-0 z-30 flex w-16 flex-col border-r border-slate-200 bg-white text-slate-700 shadow-[4px_0_24px_rgba(15,76,92,0.04)] dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200 sm:w-64"
    >
      <div class="flex-1 overflow-y-auto">
        <p class="hidden px-6 pb-2 pt-6 text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400 sm:block">
          Menú principal
        </p>
        <nav aria-label="Navegación principal" class="space-y-1 px-2 py-5 sm:px-3 sm:pt-2">
          @for (item of menuItems; track item.link) {
            <a
              [routerLink]="item.link"
              routerLinkActive
              ariaCurrentWhenActive="page"
              [attr.aria-label]="item.label"
              class="group flex items-center justify-center gap-0 rounded-xl px-2 py-2.5 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50 hover:text-[#0F4C5C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F4C5C]/40 dark:text-slate-300 dark:hover:bg-slate-900 dark:hover:text-[#58C4E0] sm:justify-start sm:gap-3 sm:px-3 [&.router-link-active]:bg-[#EAF3F4] [&.router-link-active]:text-[#0F4C5C] dark:[&.router-link-active]:bg-[#123944] dark:[&.router-link-active]:text-[#58C4E0]"
            >
              <span
                class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-base transition-colors group-hover:bg-white/70 dark:group-hover:bg-slate-800"
                aria-hidden="true"
              >
                {{ item.icon }}
              </span>
              <span class="hidden sm:inline">{{ item.label }}</span>
            </a>
          }
        </nav>
      </div>
      <div class="border-t border-slate-100 p-2 dark:border-slate-800 sm:p-4">
        <button
          type="button"
          aria-label="Cerrar sesión"
          class="flex w-full items-center justify-center gap-0 rounded-xl px-2 py-2.5 text-sm font-medium text-slate-500 transition-colors hover:bg-rose-50 hover:text-rose-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500/40 dark:text-slate-400 dark:hover:bg-rose-950/40 dark:hover:text-rose-300 sm:justify-start sm:gap-3 sm:px-3"
        >
          <span class="flex h-9 w-9 shrink-0 items-center justify-center text-base" aria-hidden="true">
            🚪
          </span>
          <span class="hidden sm:inline">Cerrar sesión</span>
        </button>
      </div>
    </aside>
  `,
})
export class SidebarComponent {
  protected readonly menuItems = MENU_ITEMS;
}
