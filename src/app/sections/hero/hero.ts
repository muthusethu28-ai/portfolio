import { Component, inject } from '@angular/core';
import { PORTFOLIO } from '../../core/data/portfolio.data';
import { RevealDirective } from '../../core/directives/reveal.directive';
import { SafeLinkDirective } from '../../core/directives/safe-link.directive';
import { ToastService } from '../../core/services/toast.service';
import { Icon } from '../../shared/components/icon/icon';
import { SkillIcon } from '../../shared/components/skill-icon/skill-icon';

@Component({
  selector: 'app-hero',
  imports: [Icon, SkillIcon, RevealDirective, SafeLinkDirective],
  templateUrl: './hero.html',
  styleUrl: './hero.css',
  // Keeps the spacing inside the syntax-highlighted code snippet exact.
  preserveWhitespaces: true,
})
export class Hero {
  private readonly toast = inject(ToastService);

  protected readonly profile = PORTFOLIO.profile;
  protected readonly socials = PORTFOLIO.socials;

  /**
   * Downloads the resume PDF when it exists in public/assets. If the file has
   * not been added yet, shows a helpful notice instead of a broken 404 page.
   */
  protected async onResumeClick(event: MouseEvent): Promise<void> {
    event.preventDefault();

    const { resumeUrl, resumeFileName, email } = this.profile;

    try {
      const response = await fetch(resumeUrl, { method: 'HEAD', cache: 'no-store' });
      const contentType = response.headers.get('content-type') ?? '';

      // Dev servers can answer missing routes with index.html; only download a real PDF.
      if (!response.ok || contentType.includes('text/html')) {
        throw new Error('Resume PDF is not available yet.');
      }

      const link = document.createElement('a');
      link.href = resumeUrl;
      link.download = resumeFileName;
      link.rel = 'noopener';
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch {
      this.toast.show(
        `The resume PDF isn't available right now. Email me at ${email} and I'll send a copy.`,
      );
    }
  }
}
