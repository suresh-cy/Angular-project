import { Component, OnInit, inject } from '@angular/core';
import { Messaging } from '@angular/fire/messaging';
import { getToken } from 'firebase/messaging';
import { environment } from '../../environments/environment';

@Component({
  selector: 'app-countdown',
  templateUrl: './countdown.html',
  styleUrls: ['./countdown.css']
})
export class CountdownComponent implements OnInit {
  private messaging = inject(Messaging);
  counter = 10;
  interval: any;

  ngOnInit(): void {
    this.startCountdown();
  }

  startCountdown() {
    this.interval = setInterval(() => {
      this.counter--;
      if (this.counter === 0) {
        clearInterval(this.interval);
        this.sendNotification();
      }
    }, 1000);
  }



  async sendNotification() {
    try {
       const token = await getToken(this.messaging, {
      vapidKey: environment.firebaseConfig.vapidKey
    });
    
      const name = localStorage.getItem('userName') || 'User';
      const response = await fetch('http://localhost:3000/api/send-notification', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          token: token,
          title: 'Welcome to Luna!',
          body: `Hello, ${name}! Welcome to Luna!`
        })
      });

      const result = await response.text();
      console.log('📤 Notification Triggered:', result);
    } catch (err) {
      console.error('❌ Error sending notification:', err);
    }
  }


}

