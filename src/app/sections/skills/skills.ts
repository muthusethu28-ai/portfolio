import { Component } from '@angular/core';
import { PORTFOLIO } from '../../core/data/portfolio.data';
import { RevealDirective } from '../../core/directives/reveal.directive';
import { Icon } from '../../shared/components/icon/icon';
import { SectionHeading } from '../../shared/components/section-heading/section-heading';
import { SkillIcon } from '../../shared/components/skill-icon/skill-icon';

@Component({
  selector: 'app-skills',
  imports: [SectionHeading, SkillIcon, Icon, RevealDirective],
  templateUrl: './skills.html',
  styleUrl: './skills.css',
})
export class Skills {
  protected readonly skills = PORTFOLIO.skills;
  protected readonly skillGroups = PORTFOLIO.skillGroups;
}
