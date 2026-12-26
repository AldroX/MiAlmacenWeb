import { Component } from '@angular/core';

interface KpiCard {
  title: string;
  value: string;
  subtitle: string;
  icon: string;
  color: string;
}

interface LowStockItem {
  id: string;
  product: string;
  variant: string;
  current: number;
  minimum: number;
}

interface RecentMovement {
  id: string;
  type: 'ENTRADA' | 'SALIDA';
  product: string;
  variant: string;
  quantity: number;
  user: string;
  date: string;
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  template: `
    <div class="space-y-6">
      <!-- Page Header -->
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 class="text-2xl font-bold text-foreground">Dashboard</h1>
          <p class="text-muted text-sm">
            Resumen operativo del almacén en tiempo real
          </p>
        </div>
        <div class="flex gap-2">
          <button
            class="px-4 py-2 bg-primary text-white rounded-lg text-sm font-medium hover:bg-secondary transition-colors"
          >
            Nuevo movimiento
          </button>
          <button
            class="px-4 py-2 bg-surface text-foreground border border-border rounded-lg text-sm font-medium hover:bg-accent/50 transition-colors"
          >
            Exportar reporte
          </button>
        </div>
      </div>

      <!-- KPI Cards -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        @for (card of kpiCards; track card.title) {
          <div class="bg-surface border border-border rounded-xl p-5 shadow-soft">
            <div class="flex items-center justify-between mb-3">
              <div>
                <p class="text-sm text-muted">{{ card.title }}</p>
                <h2 class="text-2xl font-bold text-foreground">{{ card.value }}</h2>
                <p class="text-xs text-muted mt-1">{{ card.subtitle }}</p>
              </div>
              <div class="w-10 h-10 rounded-lg flex items-center justify-center bg-secondary/10 text-secondary font-bold">
                {{ card.icon }}
              </div>
            </div>
          </div>
        }
      </div>

      <!-- Alertas de stock bajo -->
      <section class="bg-surface border border-border rounded-xl p-5 shadow-soft">
        <div class="flex items-center justify-between mb-4">
          <h2 class="text-lg font-bold text-foreground">Alertas de stock bajo</h2>
          <span
            class="px-2 py-1 rounded text-xs font-bold bg-warning/10 text-warning"
          >
            {{ lowStockItems.length }} producto(s)
          </span>
        </div>

        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="border-b border-border">
                <th class="pb-2 text-xs font-semibold text-muted uppercase tracking-wider">Producto</th>
                <th class="pb-2 text-xs font-semibold text-muted uppercase tracking-wider">Variante</th>
                <th class="pb-2 text-xs font-semibold text-muted uppercase tracking-wider text-center">Stock actual</th>
                <th class="pb-2 text-xs font-semibold text-muted uppercase tracking-wider text-center">Mínimo</th>
                <th class="pb-2 text-xs font-semibold text-muted uppercase tracking-wider text-center">Estado</th>
                <th class="pb-2 text-xs font-semibold text-muted uppercase tracking-wider text-right">Acción</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-border">
              @for (item of lowStockItems; track item.id) {
                <tr class="hover:bg-accent/5 transition-colors">
                  <td class="py-3 text-sm text-foreground">{{ item.product }}</td>
                  <td class="py-3 text-sm text-muted">{{ item.variant }}</td>
                  <td class="py-3 text-sm font-mono text-center">{{ item.current }}</td>
                  <td class="py-3 text-sm font-mono text-center">{{ item.minimum }}</td>
                  <td class="py-3 text-center">
                    <span class="inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-bold bg-warning/10 text-warning">
                      <span class="w-1.5 h-1.5 rounded-full bg-warning"></span>
                      Bajo
                    </span>
                  </td>
                  <td class="py-3 text-right">
                    <button class="text-sm text-primary hover:text-secondary font-medium">Ingresar stock</button>
                  </td>
                </tr>
              }
              @if (lowStockItems.length === 0) {
                <tr>
                  <td colspan="6" class="py-4 text-center text-muted">
                    No hay productos con stock bajo.
                  </td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      </section>

      <!-- Últimos movimientos -->
      <section class="bg-surface border border-border rounded-xl p-5 shadow-soft">
        <div class="flex items-center justify-between mb-4">
          <h2 class="text-lg font-bold text-foreground">Últimos movimientos</h2>
          <a href="#" class="text-sm text-primary hover:text-secondary font-medium">Ver todo</a>
        </div>

        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="border-b border-border">
                <th class="pb-2 text-xs font-semibold text-muted uppercase tracking-wider">Fecha</th>
                <th class="pb-2 text-xs font-semibold text-muted uppercase tracking-wider">Tipo</th>
                <th class="pb-2 text-xs font-semibold text-muted uppercase tracking-wider">Producto</th>
                <th class="pb-2 text-xs font-semibold text-muted uppercase tracking-wider">Variante</th>
                <th class="pb-2 text-xs font-semibold text-muted uppercase tracking-wider text-center">Cantidad</th>
                <th class="pb-2 text-xs font-semibold text-muted uppercase tracking-wider">Usuario</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-border">
              @for (movement of recentMovements; track movement.id) {
                <tr class="hover:bg-accent/5 transition-colors">
                  <td class="py-3 text-sm text-muted font-mono">{{ movement.date }}</td>
                  <td class="py-3 text-sm">
                    <span
                      class="inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-bold
                        {{ movement.type === 'ENTRADA' ? 'bg-success/10 text-success' : 'bg-danger/10 text-danger' }}"
                    >
                      {{ movement.type }}
                    </span>
                  </td>
                  <td class="py-3 text-sm text-foreground">{{ movement.product }}</td>
                  <td class="py-3 text-sm text-muted">{{ movement.variant }}</td>
                  <td class="py-3 text-sm font-mono text-center">{{ movement.quantity }}</td>
                  <td class="py-3 text-sm text-muted">{{ movement.user }}</td>
                </tr>
              }
              @if (recentMovements.length === 0) {
                <tr>
                  <td colspan="6" class="py-4 text-center text-muted">
                    No hay movimientos registrados.
                  </td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      </section>
    </div>
  `,
})
export class DashboardComponent {
  protected readonly kpiCards: KpiCard[] = [
    {
      title: 'Productos activos',
      value: '124',
      subtitle: 'En el catálogo',
      icon: '📦',
      color: 'primary',
    },
    {
      title: 'Variantes',
      value: '312',
      subtitle: 'Con stock disponible',
      icon: '📊',
      color: 'secondary',
    },
    {
      title: 'Stock bajo',
      value: '8',
      subtitle: 'Requieren reposición',
      icon: '⚠️',
      color: 'warning',
    },
    {
      title: 'Movimientos hoy',
      value: '45',
      subtitle: 'Entradas y salidas',
      icon: '🔄',
      color: 'info',
    },
  ];

  protected readonly lowStockItems: LowStockItem[] = [
    {
      id: '1',
      product: 'Arroz Blanco 1kg',
      variant: 'Bolsa 1kg',
      current: 3,
      minimum: 10,
    },
    {
      id: '2',
      product: 'Aceite Vegetal 900ml',
      variant: 'Botella 900ml',
      current: 2,
      minimum: 5,
    },
    {
      id: '3',
      product: 'Azúcar Refinada',
      variant: 'Bolsa 1kg',
      current: 0,
      minimum: 8,
    },
  ];

  protected readonly recentMovements: RecentMovement[] = [
    {
      id: '1',
      type: 'ENTRADA',
      product: 'Arroz Blanco 1kg',
      variant: 'Bolsa 1kg',
      quantity: 50,
      user: 'Admin',
      date: '26/12/2026 10:30',
    },
    {
      id: '2',
      type: 'SALIDA',
      product: 'Aceite Vegetal 900ml',
      variant: 'Botella 900ml',
      quantity: 5,
      user: 'Vendedor 1',
      date: '26/12/2026 09:15',
    },
    {
      id: '3',
      type: 'ENTRADA',
      product: 'Azúcar Refinada',
      variant: 'Bolsa 1kg',
      quantity: 20,
      user: 'Admin',
      date: '26/12/2026 08:45',
    },
  ];
}
