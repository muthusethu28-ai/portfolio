import { Component, inject } from '@angular/core';
import { ToastService } from '../../../core/services/toast.service';
import { Icon } from '../icon/icon';

@Component({
  selector: 'app-toast',
  imports: [Icon],
  template: `
    <div class="toast-region" aria-live="polite" aria-atomic="true">
      @if (toast.message(); as message) {
        <div class="toast" role="status">
          <span class="toast-icon"><app-icon name="info" [size]="18" /></span>
          <p>{{ message }}</p>
          <button class="toast-close" type="button" aria-label="Dismiss notification" (click)="toast.dismiss()">
            <app-icon name="close" [size]="16" />
          </button>
        </div>
      }
    </div>
  `,
  styles: `
    .toast-region {
      position: fixed;
      right: 1.25rem;
      bottom: 1.25rem;
      left: 1.25rem;
      z-index: 300;
      display: flex;
      justify-content: center;
      pointer-events: none;
    }

    .toast {
      display: flex;
      align-items: flex-start;
      gap: 0.75rem;
      width: min(100%, 30rem);
      padding: 0.9rem 0.95rem;
      border: 1px solid rgba(124, 156, 255, 0.32);
      border-radius: 14px;
      background: rgba(15, 19, 34, 0.96);
      box-shadow: 0 22px 55px rgba(0, 0, 0, 0.5);
      backdrop-filter: blur(16px);
      pointer-events: auto;
      animation: toast-in 0.28s cubic-bezier(0.22, 1, 0.36, 1);
    }

    .toast-icon {
      display: inline-flex;
      margin-top: 0.1rem;
      color: var(--blue);
    }

    p {
      flex: 1;
      margin: 0;
      font-size: 0.875rem;
      line-height: 1.55;
      color: var(--text-soft);
    }

    .toast-close {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 1.75rem;
      height: 1.75rem;
      padding: 0;
      border: 0;
      border-radius: 8px;
      background: transparent;
      color: var(--muted);
      cursor: pointer;
      transition:
        background-color 0.2s ease,
        color 0.2s ease;
    }

    .toast-close:hover {
      background: rgba(255, 255, 255, 0.07);
      color: var(--text);
    }

    @keyframes toast-in {
      from {
        opacity: 0;
        transform: translateY(12px) scale(0.98);
      }
      to {
        opacity: 1;
        transform: translateY(0) scale(1);
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .toast {
        animation: none;
      }
    }
  `,
})
export class Toast {
  protected readonly toast = inject(ToastService);
}
