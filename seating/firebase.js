import { initializeApp } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyAPF0L-Ke4lk2-DckcMGFfGEc5uVKQE5ZE",
    authDomain: "dynamic-seating-arrangement.firebaseapp.com",
    projectId: "dynamic-seating-arrangement",
    storageBucket: "dynamic-seating-arrangement.firebasestorage.app",
    messagingSenderId: "762865617733",
    appId: "1:762865617733:web:ae04354d79f4a22e4f0c2c"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db };