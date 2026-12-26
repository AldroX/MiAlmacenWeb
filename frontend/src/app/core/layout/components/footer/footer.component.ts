import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer class="mt-auto border-t border-border bg-surface">
      <div class="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p class="text-sm text-muted">
          MiAlmacén · Sistema de gestión de inventario
        </p>
        <p class="text-sm text-muted">
          © {{ currentYear() }} Todos los derechos reservados.
        </p>
      </div>
    </footer>
  `,
})
export class FooterComponent {
  protected readonly currentYear = () => new Date().getFullYear();
}
