import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router, RouterLink } from '@angular/router';
import { Messaging, onMessage } from '@angular/fire/messaging';
import { getToken } from 'firebase/messaging';
import { environment } from '../environments/environment';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterModule, RouterLink],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent implements OnInit {
  private router = inject(Router);
  private messaging = inject(Messaging);

  get isLoggedIn(): boolean {
    return localStorage.getItem("isLoggedIn") === "true";
  }

  ngOnInit(): void {
    this.requestPermission();
    this.listenToMessages();
    console.log('Logged in:', this.isLoggedIn);
  }

  logout() {
    localStorage.setItem('isLoggedIn', 'false');
    this.router.navigate(['/login']);
  }

  async requestPermission() {
    try {
      const permission = await Notification.requestPermission();
      if (permission === 'granted') {
        const token = await getToken(this.messaging, {
          vapidKey: environment.firebaseConfig.vapidKey
        });

        if (this.isLoggedIn) {
          
        } else {
          Swal.fire({
            title: 'Notification',
            text: 'User not logged in.',
            icon: 'info',
            timer: 4000,
            showConfirmButton: true
          });
        }
      } else {
        console.warn('❌ Notification permission denied');
      }
    } catch (error) {
      console.error('❌ Error getting token:', error);
    }
  }



  listenToMessages() {
    onMessage(this.messaging, (payload) => {
      console.log('📥 Foreground message received:', payload);

      Swal.fire({
        title: payload.notification?.title || 'Notification',
        text: payload.notification?.body || '',
        icon: 'info',
        timer: 4000,
        showConfirmButton: true
      });
    });
  }
}