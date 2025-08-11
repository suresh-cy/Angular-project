import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

import { getAuth, signInWithPopup, GoogleAuthProvider } from 'firebase/auth';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent {
  private router = inject(Router);

  async loginWithGoogle() {
    try {
      const auth = getAuth();
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);
      const user = result.user;
      const name = user.displayName || "Guest";

      console.log('✅ Logged in:', name);
      localStorage.setItem('isLoggedIn', 'true');
      localStorage.setItem('userName', name);


      Swal.fire({
        title: 'Login Successful!',
        icon: 'success',
        timer: 3000,
        showConfirmButton: false
      });

      // Optional: redirect
      this.router.navigate(['/count']);

    } catch (err) {
      console.error('❌ Login error:', err);
      localStorage.setItem('isLoggedIn', 'false');

      Swal.fire({
        title: 'Login Failed',
        text: 'Please try again later',
        icon: 'error'
      });
    }
  }
}

