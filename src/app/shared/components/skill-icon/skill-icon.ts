import { Component, input } from '@angular/core';
import { SkillIconName } from '../../../core/models/portfolio.models';

/**
 * Self-contained, dependency-free technology marks used on skill cards and in
 * the hero visual. All artwork is original SVG built for this portfolio.
 */
@Component({
  selector: 'app-skill-icon',
  template: `
    <span class="logo" [style.width.px]="size()" [style.height.px]="size()">
      <svg viewBox="0 0 48 48" aria-hidden="true" focusable="false">
        @switch (name()) {
          @case ('angular') {
            <defs>
              <linearGradient id="ng-shield" x1="8" y1="4" x2="40" y2="44" gradientUnits="userSpaceOnUse">
                <stop stop-color="#ff6b7a" />
                <stop offset="1" stop-color="#d81f3f" />
              </linearGradient>
            </defs>
            <path d="M24 3.5 42.5 10l-2.8 25.8L24 44.5 8.3 35.8 5.5 10 24 3.5Z" fill="url(#ng-shield)" />
            <path d="M24 3.5 42.5 10l-2.8 25.8L24 44.5V3.5Z" fill="#000" opacity=".18" />
            <path d="M24 10.8 13.2 34.1h4.2l2.1-5.2h9l2.1 5.2H35L24 10.8Zm0 7.6 2.8 6.4h-5.6L24 18.4Z" fill="#fff" />
          }
          @case ('typescript') {
            <defs>
              <linearGradient id="ts-tile" x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
                <stop stop-color="#4a9cf5" />
                <stop offset="1" stop-color="#2469c9" />
              </linearGradient>
            </defs>
            <rect x="3" y="3" width="42" height="42" rx="11" fill="url(#ts-tile)" />
            <text x="39" y="36" text-anchor="end" font-family="'Manrope Variable', Manrope, sans-serif" font-size="20" font-weight="800" fill="#fff">TS</text>
          }
          @case ('javascript') {
            <rect x="3" y="3" width="42" height="42" rx="11" fill="#f7df1e" />
            <text x="39" y="36" text-anchor="end" font-family="'Manrope Variable', Manrope, sans-serif" font-size="20" font-weight="800" fill="#12141d">JS</text>
          }
          @case ('html5') {
            <path d="M8 5h32l-2.9 33.2L24 43.5 10.9 38.2 8 5Z" fill="#e44d26" />
            <path d="M24 5h16l-2.9 33.2L24 43.5V5Z" fill="#f16529" />
            <text x="24" y="34.5" text-anchor="middle" font-family="'Manrope Variable', Manrope, sans-serif" font-size="22" font-weight="800" fill="#fff">5</text>
          }
          @case ('css3') {
            <defs>
              <linearGradient id="css-shield" x1="8" y1="5" x2="40" y2="44" gradientUnits="userSpaceOnUse">
                <stop stop-color="#38b6ff" />
                <stop offset="1" stop-color="#1572b6" />
              </linearGradient>
            </defs>
            <path d="M8 5h32l-2.9 33.2L24 43.5 10.9 38.2 8 5Z" fill="url(#css-shield)" />
            <text x="24" y="34.5" text-anchor="middle" font-family="'Manrope Variable', Manrope, sans-serif" font-size="22" font-weight="800" fill="#fff">3</text>
          }
          @case ('bootstrap') {
            <defs>
              <linearGradient id="bs-tile" x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
                <stop stop-color="#9068d4" />
                <stop offset="1" stop-color="#6b43a8" />
              </linearGradient>
            </defs>
            <rect x="3" y="3" width="42" height="42" rx="11" fill="url(#bs-tile)" />
            <path d="M18 12.5h8.2c4.7 0 7.3 2.1 7.3 5.5 0 2.3-1.2 3.9-3.3 4.7 2.8.7 4.3 2.5 4.3 5.2 0 4-3 6.3-8.3 6.3H18V12.5Zm4.6 3.6v5.7h3c2.2 0 3.3-.9 3.3-2.8 0-2-1.1-2.9-3.3-2.9h-3Zm0 9.2v6.3h3.5c2.5 0 3.9-1 3.9-3.1s-1.4-3.2-3.9-3.2h-3.5Z" fill="#fff" />
          }
          @case ('rxjs') {
            <defs>
              <linearGradient id="rx-tile" x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
                <stop stop-color="#d631a5" />
                <stop offset="1" stop-color="#9b0f77" />
              </linearGradient>
            </defs>
            <rect x="3" y="3" width="42" height="42" rx="11" fill="url(#rx-tile)" />
            <text x="24" y="31" text-anchor="middle" font-family="'Manrope Variable', Manrope, sans-serif" font-size="18" font-weight="800" fill="#fff">Rx</text>
            <path d="M14 37c4.2 1.2 6.2-1 5.2-4" stroke="#fff" stroke-width="2.4" stroke-linecap="round" fill="none" opacity=".65" />
          }
          @case ('api') {
            <defs>
              <linearGradient id="api-tile" x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
                <stop stop-color="#2dd4bf" />
                <stop offset="1" stop-color="#0e8fa3" />
              </linearGradient>
            </defs>
            <rect x="3" y="3" width="42" height="42" rx="11" fill="url(#api-tile)" />
            <path d="M18.5 13.5c-4.2 0-6.2 2.1-6.2 5.7v2.4c0 1.8-.8 2.7-2.3 3.2v2.4c1.5.5 2.3 1.4 2.3 3.2v2.4c0 3.6 2 5.7 6.2 5.7M29.5 13.5c4.2 0 6.2 2.1 6.2 5.7v2.4c0 1.8.8 2.7 2.3 3.2v2.4c-1.5.5-2.3 1.4-2.3 3.2v2.4c0 3.6-2 5.7-6.2 5.7" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none" />
            <circle cx="24" cy="25" r="2.4" fill="#fff" />
          }
          @case ('react') {
            <circle cx="24" cy="24" r="4.2" fill="#61dafb" />
            <g stroke="#61dafb" stroke-width="2.6" fill="none">
              <ellipse cx="24" cy="24" rx="18" ry="7.2" />
              <ellipse cx="24" cy="24" rx="18" ry="7.2" transform="rotate(60 24 24)" />
              <ellipse cx="24" cy="24" rx="18" ry="7.2" transform="rotate(120 24 24)" />
            </g>
          }
          @case ('github') {
            <rect x="3" y="3" width="42" height="42" rx="11" fill="#151a2c" />
            <rect x="3.75" y="3.75" width="40.5" height="40.5" rx="10.25" fill="none" stroke="#3a4566" stroke-width="1.5" />
            <path
              transform="translate(9 9) scale(1.25)"
              fill="#f5f7fc"
              d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2.17c-3.2.7-3.87-1.36-3.87-1.36-.53-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.7 5.38-5.27 5.66.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"
            />
          }
          @case ('git') {
            <defs>
              <linearGradient id="git-tile" x1="8" y1="8" x2="40" y2="40" gradientUnits="userSpaceOnUse">
                <stop stop-color="#ff8a5c" />
                <stop offset="1" stop-color="#e2452a" />
              </linearGradient>
            </defs>
            <path d="M24 6.5 41.5 24 24 41.5 6.5 24 24 6.5Z" fill="url(#git-tile)" />
            <path d="M22.5 15.5v16M22.5 22.5c4 0 6.5 2 6.5 5.5M22.5 22.5c3.2 0 5.5-1.6 5.5-4.5" stroke="#fff" stroke-width="2.8" stroke-linecap="round" fill="none" />
            <circle cx="22.5" cy="15" r="2.7" fill="#fff" />
            <circle cx="22.5" cy="32" r="2.7" fill="#fff" />
            <circle cx="29.5" cy="28.5" r="2.7" fill="#fff" />
          }
        }
      </svg>
    </span>
  `,
  styles: `
    :host {
      display: inline-flex;
      flex: none;
      line-height: 0;
    }

    .logo,
    svg {
      display: block;
    }

    svg {
      width: 100%;
      height: 100%;
    }
  `,
})
export class SkillIcon {
  readonly name = input.required<SkillIconName>();
  readonly size = input(44);
}
