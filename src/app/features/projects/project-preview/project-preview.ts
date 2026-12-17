import { Component, input } from '@angular/core';
import { ProjectPreview as PreviewVariant } from '../../../core/models/portfolio.models';

@Component({
  selector: 'app-project-preview',
  templateUrl: './project-preview.html',
  styleUrl: './project-preview.css',
})
export class ProjectPreview {
  readonly variant = input.required<PreviewVariant>();
}
