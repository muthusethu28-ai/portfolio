import { Component, ElementRef, inject, signal, viewChild } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { PORTFOLIO } from '../../core/data/portfolio.data';
import { RevealDirective } from '../../core/directives/reveal.directive';
import { SafeLinkDirective } from '../../core/directives/safe-link.directive';
import { ToastService } from '../../core/services/toast.service';
import { isPlaceholderValue } from '../../core/utils/link.util';
import { Icon } from '../../shared/components/icon/icon';

type FieldName = 'email' | 'message' | 'name' | 'subject';

@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule, Icon, RevealDirective, SafeLinkDirective],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
  private readonly formBuilder = inject(NonNullableFormBuilder);
  private readonly toast = inject(ToastService);
  private readonly formElement = viewChild.required<ElementRef<HTMLFormElement>>('contactForm');

  protected readonly profile = PORTFOLIO.profile;
  protected readonly contactMethods = PORTFOLIO.contactMethods;
  protected readonly submitted = signal(false);
  protected readonly mailtoReady = signal(false);

  protected readonly form = this.formBuilder.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    subject: ['', [Validators.required, Validators.minLength(3)]],
    message: ['', [Validators.required, Validators.minLength(10)]],
  });

  protected showError(field: FieldName): boolean {
    const control = this.form.controls[field];
    return control.invalid && (control.touched || this.submitted());
  }

  protected errorMessage(field: FieldName): string {
    const control = this.form.controls[field];

    if (control.hasError('required')) {
      switch (field) {
        case 'name':
          return 'Please enter your name.';
        case 'email':
          return 'Please enter your email address.';
        case 'subject':
          return 'Please add a short subject.';
        case 'message':
          return 'Please write a short message.';
      }
    }

    switch (field) {
      case 'name':
        return 'Your name should be at least 2 characters long.';
      case 'email':
        return 'Please enter a valid email address.';
      case 'subject':
        return 'Your subject should be at least 3 characters long.';
      case 'message':
        return 'Your message should be at least 10 characters long.';
    }
  }

  protected onSubmit(): void {
    this.submitted.set(true);
    this.mailtoReady.set(false);

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.focusFirstInvalidField();
      return;
    }

    if (isPlaceholderValue(this.profile.email)) {
      this.toast.show(
        'The email address is still a placeholder. Update it in src/app/core/data/portfolio.data.ts to activate the form.',
      );
      return;
    }

    const { name, email, subject, message } = this.form.getRawValue();
    const mailtoSubject = encodeURIComponent(`[Portfolio] ${subject}`);
    const mailtoBody = encodeURIComponent(
      `Hi ${this.profile.name},\n\n${message}\n\nBest regards,\n${name}\n${email}`,
    );

    window.location.href = `mailto:${this.profile.email}?subject=${mailtoSubject}&body=${mailtoBody}`;
    this.mailtoReady.set(true);
  }

  private focusFirstInvalidField(): void {
    const fields: readonly FieldName[] = ['name', 'email', 'subject', 'message'];
    const firstInvalid = fields.find((field) => this.form.controls[field].invalid);

    if (!firstInvalid) {
      return;
    }

    this.formElement()
      .nativeElement.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)
      ?.focus();
  }
}
