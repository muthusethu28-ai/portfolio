import { Component, DestroyRef, afterNextRender, inject, signal } from '@angular/core';
import { PORTFOLIO } from './core/data/portfolio.data';
import { Footer } from './layout/footer/footer';
import { Header } from './layout/header/header';
import { About } from './sections/about/about';
import { Contact } from './sections/contact/contact';
import { Experience } from './sections/experience/experience';
import { Hero } from './sections/hero/hero';
import { Projects } from './sections/projects/projects';
import { Skills } from './sections/skills/skills';
import { Toast } from './shared/components/toast/toast';

@Component({
  selector: 'app-root',
  imports: [Header, Hero, About, Skills, Projects, Experience, Contact, Footer, Toast],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  private readonly destroyRef = inject(DestroyRef);
  private readonly sectionIds = PORTFOLIO.nav.map((item) => item.id);

  protected readonly activeSection = signal(this.sectionIds[0]);
  protected readonly scrolled = signal(false);
  protected readonly scrollProgress = signal(0);

  constructor() {
    afterNextRender(() => this.observeScroll());
  }

  private observeScroll(): void {
    let frame = 0;

    const update = (): void => {
      frame = 0;

      const scrollY = window.scrollY;
      const doc = document.documentElement;
      const maxScroll = doc.scrollHeight - window.innerHeight;

      this.scrollProgress.set(maxScroll > 0 ? Math.min(1, Math.max(0, scrollY / maxScroll)) : 0);
      this.scrolled.set(scrollY > 16);

      const probe = scrollY + window.innerHeight * 0.34;
      let current = this.sectionIds[0];

      for (const id of this.sectionIds) {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top + scrollY <= probe) {
          current = id;
        }
      }

      if (window.innerHeight + scrollY >= doc.scrollHeight - 8) {
        current = this.sectionIds[this.sectionIds.length - 1];
      }

      this.activeSection.set(current);
    };

    const onScroll = (): void => {
      if (frame === 0) {
        frame = window.requestAnimationFrame(update);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    update();

    this.destroyRef.onDestroy(() => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    });
  }
}
