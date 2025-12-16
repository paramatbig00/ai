import { initializeApp } from "firebase/app";
import { getAnalytics, isSupported } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";

// TODO: Replace with your actual config from Firebase Console settings
const firebaseConfig = {
    apiKey: "AIzaSyDywxMDr2IZbCqI6wDRfioNAYY08HCr2nI",
    authDomain: "ai-detech.firebaseapp.com",
    projectId: "ai-detech",
    storageBucket: "ai-detech.firebasestorage.app",
    messagingSenderId: "1050043133040",
    appId: "1:1050043133040:web:48a3e009f3f5c69f7898b5",
    measurementId: "G-B8L2BGLZ2V"
};

const app = initializeApp(firebaseConfig);

// Initialize Analytics only if supported (client-side)
let analytics;
if (typeof window !== "undefined") {
    isSupported().then((supported: boolean) => {
        if (supported) {
            analytics = getAnalytics(app);
        }
    });
}

export const db = getFirestore(app);
