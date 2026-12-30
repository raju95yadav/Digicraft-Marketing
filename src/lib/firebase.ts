import { getApp, getApps, initializeApp } from "firebase/app";
import { getAnalytics, isSupported, type Analytics } from "firebase/analytics";

export const firebaseConfig = {
    apiKey: "AIzaSyADoXxCRQv2VS-GiZ00FW_lqfbhmK25yXk",
    authDomain: "digicraft-origin.firebaseapp.com",
    projectId: "digicraft-origin",
    storageBucket: "digicraft-origin.firebasestorage.app",
    messagingSenderId: "781071244336",
    appId: "1:781071244336:web:e38fc1c58b07b190d361f5",
    measurementId: "G-VV4FT5SNG8",
};

// Initialize Firebase safely across Next.js SSR and Fast Refresh
export const app =
    getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);

let analyticsInstance: Analytics | null = null;

export async function initFirebaseAnalytics(): Promise<Analytics | null> {
    if (typeof window === "undefined") return null;
    if (analyticsInstance) return analyticsInstance;

    try {
        const supported = await isSupported();
        if (supported) {
            analyticsInstance = getAnalytics(app);
            return analyticsInstance;
        }
    } catch {
        // Analytics unsupported or blocked by client
    }

    return null;
}
