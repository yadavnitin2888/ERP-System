import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { NgClass } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { AngularSvgIconModule } from 'angular-svg-icon';
import { toast } from 'ngx-sonner';
import { ButtonComponent } from '../../../../shared/components/button/button.component';
import { AuthService } from '../../../../core/services/auth.service';
import { AuthController } from '../../../../../shared/controllers/AuthController';

@Component({
  selector: 'app-sign-up',
  templateUrl: './sign-up.component.html',
  styleUrls: ['./sign-up.component.scss'],
  standalone: true,
  imports: [
    FormsModule,
    ReactiveFormsModule,
    RouterLink,
    AngularSvgIconModule,
    NgClass,
    ButtonComponent,
  ],
})
export class SignUpComponent implements OnInit {
  form!: FormGroup;
  submitted = false;
  isSubmitting = false;
  passwordTextType = false;
  confirmPasswordTextType = false;

  constructor(
    private readonly _formBuilder: FormBuilder,
    private readonly authService: AuthService,
    private readonly router: Router
  ) {}

  ngOnInit(): void {
    if (this.authService.isAuthenticated()) {
      this.router.navigate(['/dashboard']);
      return;
    }

    this.form = this._formBuilder.group({
      name: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(8)]],
      confirmPassword: ['', [Validators.required]],
      acceptTerms: [true, [Validators.requiredTrue]],
    });
  }

  get f() {
    return this.form.controls;
  }

  get passwordStrength(): number {
    const value: string = this.form?.get('password')?.value || '';
    let score = 0;
    if (value.length >= 8) score++;
    if (/[A-Za-z]/.test(value)) score++;
    if (/\d/.test(value)) score++;
    if (/[^A-Za-z0-9]/.test(value)) score++;
    return score;
  }

  get passwordsMismatch(): boolean {
    const { password, confirmPassword } = this.form.value;
    return Boolean(confirmPassword) && password !== confirmPassword;
  }

  togglePasswordTextType(): void {
    this.passwordTextType = !this.passwordTextType;
  }

  toggleConfirmPasswordTextType(): void {
    this.confirmPasswordTextType = !this.confirmPasswordTextType;
  }

  async onSubmit(): Promise<void> {
    this.submitted = true;
    if (this.form.invalid || this.passwordsMismatch) {
      if (this.passwordsMismatch) {
        toast.error('Passwords do not match');
      }
      return;
    }

    const { name, email, password } = this.form.value;
    this.isSubmitting = true;
    try {
      const user = await AuthController.signUp(name, email, password);
      this.authService.setCurrentUser(user);
      toast.success('Account created successfully!');
      this.router.navigate(['/dashboard']);
    } catch (error: any) {
      toast.error(error?.message || 'Sign up failed');
    } finally {
      this.isSubmitting = false;
    }
  }
}
