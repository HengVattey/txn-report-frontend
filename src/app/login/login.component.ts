import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../authentication/auth.service';
import { FormsModule } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-login',
  standalone: true, 
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  username = '';
  password = '';
  errorMessage: string | null = null;
  isLoading:boolean = false;

  
  constructor(private authService: AuthService, private router: Router) {}



  onSubmit(): void {
    this.isLoading = true;
    this.errorMessage = null; 
    this.authService.login(this.username, this.password).subscribe({
      next: (success) => {
        this.isLoading = false;
        
        if (success) { 
          this.router.navigate(['/home']);
      
        } else
        {
          this.errorMessage = 'Invalid username or password. Please try again.';
        }
      },
      error: (err: HttpErrorResponse) => {
        this.isLoading = false;
        console.error('Login request failed', err);
        this.errorMessage = 'An unexpected error occurred. Please check your connection and try again.';
      }
    });
  }
}
