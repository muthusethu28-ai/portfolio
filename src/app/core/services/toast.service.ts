import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ToastService {
  readonly message = signal<string | null>(null);
  private timeoutId: number | null = null;

  show(message: string, duration = 5000): void {
    this.clearTimer();
    this.message.set(message);
    this.timeoutId = window.setTimeout(() => this.message.set(null), duration);
  }

  dismiss(): void {
    this.clearTimer();
    this.message.set(null);
  }

  private clearTimer(): void {
    if (this.timeoutId !== null) {
      window.clearTimeout(this.timeoutId);
      this.timeoutId = null;
    }
  }
}
