import { Directive, HostListener, inject, input } from '@angular/core';
import { ToastService } from '../services/toast.service';
import { isPlaceholderValue } from '../utils/link.util';

/**
 * Prevents visitors from landing on a broken page while a link still points to
 * a placeholder URL. Once a real URL is added to portfolio.data.ts, the link
 * behaves like a normal anchor again.
 */
@Directive({
  selector: 'a[appSafeLink]',
})
export class SafeLinkDirective {
  readonly appSafeLink = input.required<string>();

  private readonly toast = inject(ToastService);

  @HostListener('click', ['$event'])
  onClick(event: MouseEvent): void {
    if (!isPlaceholderValue(this.appSafeLink())) {
      return;
    }

    event.preventDefault();
    this.toast.show(
      'This link is still a placeholder. Add your real URL in src/app/core/data/portfolio.data.ts.',
    );
  }
}
