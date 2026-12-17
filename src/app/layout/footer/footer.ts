import { Component } from '@angular/core';
import { PORTFOLIO } from '../../core/data/portfolio.data';
import { SafeLinkDirective } from '../../core/directives/safe-link.directive';
import { Icon } from '../../shared/components/icon/icon';

@Component({
  selector: 'app-footer',
  imports: [Icon, SafeLinkDirective],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer {
  protected readonly profile = PORTFOLIO.profile;
  protected readonly year = new Date().getFullYear();
}
