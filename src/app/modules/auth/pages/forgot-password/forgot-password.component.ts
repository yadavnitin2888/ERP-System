import { Component, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { toast } from 'ngx-sonner';
import { ButtonComponent } from '../../../../shared/components/button/button.component';

@Component({
  selector: 'app-forgot-password',
  templateUrl: './forgot-password.component.html',
  styleUrls: ['./forgot-password.component.scss'],
  standalone: true,
  imports: [FormsModule, RouterLink, ButtonComponent],
})
export class ForgotPasswordComponent implements OnInit {
  email = '';

  constructor(private readonly router: Router) {}

  ngOnInit(): void {}

  onSubmit(): void {
    if (!this.email.trim()) {
      toast.error('Please enter your email address');
      return;
    }
    toast.info('Password reset is not configured yet. Please contact an administrator.');
    this.router.navigate(['/sign-in']);
  }
}
