import { Component } from '@angular/core';
import { PORTFOLIO } from '../../core/data/portfolio.data';
import { RevealDirective } from '../../core/directives/reveal.directive';
import { SafeLinkDirective } from '../../core/directives/safe-link.directive';
import { isPlaceholderValue } from '../../core/utils/link.util';
import { ProjectPreview } from '../../features/projects/project-preview/project-preview';
import { Icon } from '../../shared/components/icon/icon';
import { SectionHeading } from '../../shared/components/section-heading/section-heading';

@Component({
  selector: 'app-projects',
  imports: [SectionHeading, ProjectPreview, Icon, RevealDirective, SafeLinkDirective],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export class Projects {
  protected readonly projects = PORTFOLIO.projects;
  protected readonly totalProjects = String(PORTFOLIO.projects.length).padStart(2, '0');

  /**
   * Only real URLs are treated as links. Placeholder tokens (YOUR_*, YOUR-*,
   * example.com, [brackets]) keep the GitHub / Live Demo buttons hidden until a
   * real URL is added in portfolio.data.ts.
   */
  protected hasRealLink(url: string): boolean {
    return url.trim().length > 0 && !isPlaceholderValue(url);
  }
}
