/// <reference lib="webworker" />

importScripts('https://www.gstatic.com/firebasejs/10.12.1/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.1/firebase-messaging-compat.js');

// Your Firebase config (same as in environment.ts)
firebase.initializeApp({
  apiKey: "AIzaSyDHIbxrdUC_VvXJGwn5625w2dl_WFT7FjQ",
  authDomain: "angularnoti-2a2ce.firebaseapp.com",
  projectId: "angularnoti-2a2ce",
  storageBucket: "angularnoti-2a2ce.firebasestorage.app",
  messagingSenderId: "491872171249",
  appId: "1:491872171249:web:e7e40d04758eb0302aa550",
  measurementId: "G-23KK2T5J2P",
  vapidKey: "BHv4zjnPv2omBhJTh1sAEJi56O6NzyUnrTIapmul74dEE4-izwyY3qvvar8IS2c4QxX3DnmAiiSzBZl_I9Sj5p8"
});

const messaging = firebase.messaging();
