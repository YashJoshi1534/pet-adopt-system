/* eslint-disable no-undef */

importScripts("https://www.gstatic.com/firebasejs/9.23.0/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/9.23.0/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyDn7NYSd0WUg1htZhDQl08I9dXql-IWQks",
  authDomain: "pet-management-2c302.firebaseapp.com",
  projectId: "pet-management-2c302",
  storageBucket: "pet-management-2c302.firebasestorage.app",
  messagingSenderId: "282566128444",
  appId: "1:282566128444:web:eb945539064be1e5b92439",
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  console.log("[SW] Background message:", payload);

  const title = payload?.data?.title || payload?.notification?.title || "Notification";
  const body = payload?.data?.body || payload?.notification?.body || "";

  self.registration.showNotification(title, {
    body,
    icon: "/vite.svg",
  });
});
