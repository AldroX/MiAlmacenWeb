import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-section-placeholder',
  standalone: true,
  template: `
    <section class="space-y-6">
      <header>
        <p class="text-xs font-semibold uppercase tracking-[0.16em] text-[#0F4C5C]">
          MiAlmacén
        </p>
        <h1 class="mt-2 text-2xl font-bold text-slate-900 dark:text-slate-50">{{ title }}</h1>
      </header>

      <div
        class="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
      >
        <h2 class="font-semibold text-slate-900 dark:text-slate-50">Sección en preparación</h2>
        <p class="mt-1 text-sm text-slate-500 dark:text-slate-400">
          La ruta está lista. El contenido de esta sección aún no está implementado.
        </p>
      </div>
    </section>
  `,
})
export class SectionPlaceholderComponent {
  protected readonly title: string;

  constructor(route: ActivatedRoute) {
    const title = route.snapshot.data['title'];
    if (typeof title !== 'string') {
      throw new Error('A section placeholder route must define a title.');
    }

    this.title = title;
  }
}
