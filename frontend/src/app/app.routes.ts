import { Routes } from '@angular/router';
import { LayoutComponent } from './core/layout/layout.component';
import { DashboardComponent } from './features/dashboard/dashboard.component';
import { SectionPlaceholderComponent } from './features/section-placeholder/section-placeholder.component';

export const routes: Routes = [
  {
    path: '',
    component: LayoutComponent,
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: DashboardComponent },
      {
        path: 'categories',
        component: SectionPlaceholderComponent,
        data: { title: 'Categorías' },
      },
      {
        path: 'products',
        component: SectionPlaceholderComponent,
        data: { title: 'Productos' },
      },
      {
        path: 'inventory',
        component: SectionPlaceholderComponent,
        data: { title: 'Inventario' },
      },
      {
        path: 'movements',
        component: SectionPlaceholderComponent,
        data: { title: 'Movimientos' },
      },
    ],
  },
];
