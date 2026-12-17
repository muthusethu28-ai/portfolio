import { Component, input } from '@angular/core';
import { RevealDirective } from '../../../core/directives/reveal.directive';

@Component({
  selector: 'app-section-heading',
  imports: [RevealDirective],
  template: `
    <header class="section-heading" appReveal>
      <p class="section-eyebrow">
        <span class="section-index">{{ index() }}</span>
        <span class="section-rule" aria-hidden="true"></span>
        <span>{{ eyebrow() }}</span>
      </p>
      <h2 [id]="headingId()">
        {{ title() }}
        @if (highlight()) {
          <span class="text-gradient">{{ highlight() }}</span>
        }
      </h2>
      @if (description()) {
        <p class="section-description">{{ description() }}</p>
      }
    </header>
  `,
  styles: `
    .section-heading {
      margin-bottom: clamp(2.5rem, 5vw, 4rem);
      max-width: 780px;
    }

    .section-eyebrow {
      display: flex;
      align-items: center;
      gap: 0.85rem;
      margin: 0 0 1.15rem;
      font-family: var(--font-mono);
      font-size: 0.74rem;
      font-weight: 600;
      letter-spacing: 0.16em;
      text-transform: uppercase;
      color: var(--text-soft);
    }

    .section-index {
      color: var(--blue);
    }

    .section-rule {
      width: 2rem;
      height: 1px;
      background: linear-gradient(90deg, var(--blue), transparent);
    }

    h2 {
      margin: 0;
      font-size: clamp(2.05rem, 4vw, 3.1rem);
      font-weight: 700;
      line-height: 1.12;
      letter-spacing: -0.035em;
      color: var(--text);
      text-wrap: balance;
    }

    .section-description {
      margin: 1.25rem 0 0;
      max-width: 620px;
      font-size: clamp(1rem, 1.2vw, 1.075rem);
      line-height: 1.75;
      color: var(--muted);
    }
  `,
})
export class SectionHeading {
  readonly index = input.required<string>();
  readonly eyebrow = input.required<string>();
  readonly title = input.required<string>();
  readonly headingId = input.required<string>();
  readonly highlight = input('');
  readonly description = input('');
}
