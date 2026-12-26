import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SidebarComponent } from './components/sidebar/sidebar.component';
import { NavbarComponent } from './components/navbar/navbar.component';
import { FooterComponent } from './components/footer/footer.component';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [RouterOutlet, SidebarComponent, NavbarComponent, FooterComponent],
  template: `
    <div class="flex h-screen flex-col overflow-hidden bg-background text-foreground">
      <app-navbar />

      <div class="h-16 shrink-0" aria-hidden="true"></div>

      <div class="flex min-h-0 flex-1 overflow-hidden">
        <app-sidebar />

        <main class="ml-16 min-h-0 min-w-0 flex-1 overflow-y-auto p-4 sm:ml-64 sm:p-8 lg:p-10">
          <router-outlet />
        </main>
      </div>

      <div class="ml-16 sm:ml-64">
        <app-footer />
      </div>
    </div>
  `,
})
export class LayoutComponent {}
