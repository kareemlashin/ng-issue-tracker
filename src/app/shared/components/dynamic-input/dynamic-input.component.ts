import { Component, Input } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dynamic-input',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './dynamic-input.component.html',
  styleUrl: './dynamic-input.component.scss'
})
export class DynamicInputComponent {
  @Input() field: any;
  @Input() form!: FormGroup;
  @Input() isSubmitted = false;

  getError(controlName: string): string {
    const control = this.form.get(controlName);
    if (!control) return '';

    if ((this.isSubmitted || control.touched) && control.errors) {
      if (control.errors['required']) return `${this.field.label} is required`;
      if (control.errors['minlength'])
        return `${this.field.label} must be at least ${control.errors['minlength'].requiredLength} characters`;
      if (control.errors['maxlength'])
        return `${this.field.label} must be at most ${control.errors['maxlength'].requiredLength} characters`;
    }

    return '';
  }
  hasError(): boolean {
    const control = this.form.get(this.field.name);
    return !!(control && (this.isSubmitted || control.touched) && control.errors);
  }

  hasSuccess(): boolean {
    const control = this.form.get(this.field.name);
    return !!(control && control.valid && (this.isSubmitted || control.touched) && control.value);
  }

  isRequired(): boolean {
    return this.field.validators?.some((validator: any) => validator.name === 'required') || false;
  }
}