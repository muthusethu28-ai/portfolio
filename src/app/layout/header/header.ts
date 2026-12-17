import { Component, DestroyRef, HostListener, inject, input, signal } from '@angular/core';
import { PORTFOLIO } from '../../core/data/portfolio.data';
import { SafeLinkDirective } from '../../core/directives/safe-link.directive';
import { Icon } from '../../shared/components/icon/icon';

@Component({
  selector: 'app-header',
  imports: [Icon, SafeLinkDirective],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  readonly activeSection = input.required<string>();
  readonly scrolled = input(false);
  readonly scrollProgress = input(0);

  protected readonly profile = PORTFOLIO.profile;
  protected readonly navItems = PORTFOLIO.nav;
  protected readonly socials = PORTFOLIO.socials;
  protected readonly menuOpen = signal(false);

  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    this.destroyRef.onDestroy(() => document.body.classList.remove('menu-open'));
  }

  protected toggleMenu(): void {
    this.setMenuOpen(!this.menuOpen());
  }

  protected closeMenu(): void {
    this.setMenuOpen(false);
  }

  protected onNavigate(): void {
    this.closeMenu();
  }

  @HostListener('document:keydown.escape')
  protected onEscape(): void {
    if (this.menuOpen()) {
      this.closeMenu();
    }
  }

  @HostListener('window:resize')
  protected onResize(): void {
    if (window.innerWidth > 960 && this.menuOpen()) {
      this.closeMenu();
    }
  }

  private setMenuOpen(open: boolean): void {
    this.menuOpen.set(open);
    document.body.classList.toggle('menu-open', open);
  }
}
