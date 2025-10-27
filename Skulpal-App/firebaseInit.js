// firebaseInit.js
import AsyncStorage from "@react-native-async-storage/async-storage"; // required for persistence
import { getAnalytics, isSupported } from "firebase/analytics";
import { getApps, initializeApp } from "firebase/app";
import { getReactNativePersistence, initializeAuth } from "firebase/auth"; // updated
import firebaseConfig from "./config/firebaseConfig";

// Initialize Firebase only if no app exists
const app = !getApps().length ? initializeApp(firebaseConfig) : getApps()[0];

// Optional: Analytics (only if supported)
let analytics;
(async () => {
  if (await isSupported()) {
    analytics = getAnalytics(app);
    console.log("Firebase Analytics initialized");
  }
})();

// Initialize Auth with AsyncStorage persistence
const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});

export { analytics, app, auth };

