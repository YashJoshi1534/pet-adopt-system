import { initializeApp, type FirebaseApp } from "firebase/app";
import { getMessaging, type Messaging } from "firebase/messaging";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_REACT_BASE_NOTIFICATION_APIKEY,
  authDomain: import.meta.env.VITE_REACT_BASE_NOTIFICATION_AUTHDOMAIN,
  projectId: import.meta.env.VITE_REACT_BASE_NOTIFICATION_PROJECTID,
  storageBucket: import.meta.env.VITE_REACT_BASE_NOTIFICATION_STORAGEBUCKET,
  messagingSenderId: import.meta.env.VITE_REACT_BASE_NOTIFICATION_MESSAGINGSENDERID,
  appId: import.meta.env.VITE_REACT_BASE_NOTIFICATION_APPID,
};

export const app: FirebaseApp = initializeApp(firebaseConfig);

// Messaging must be browser-only
export let messaging: Messaging | null = null;

if (typeof window !== "undefined" && "serviceWorker" in navigator) {
  messaging = getMessaging(app);
}
