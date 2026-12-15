import { auth } from "../firebase.js";

import {
    signInWithEmailAndPassword,
    signOut
} from "https://www.gstatic.com/firebasejs/12.1.0/firebase-auth.js";

const loginSection = document.getElementById("loginSection");
const dashboard = document.getElementById("dashboard");

const email = document.getElementById("email");
const password = document.getElementById("password");

const loginBtn = document.getElementById("loginBtn");
const logoutBtn = document.getElementById("logoutBtn");

loginBtn.addEventListener("click", async () => {

    const userEmail = email.value.trim();
    const userPassword = password.value.trim();

    if (userEmail === "" || userPassword === "") {

        alert("Please enter email and password.");

        return;
    }

    try {

        await signInWithEmailAndPassword(
            auth,
            userEmail,
            userPassword
        );

        alert("Login Successful!");

        loginSection.style.display = "none";
        dashboard.style.display = "block";

    }
    catch (error) {

        alert(error.message);

    }

});

logoutBtn.addEventListener("click", async () => {

    await signOut(auth);

    dashboard.style.display = "none";
    loginSection.style.display = "flex";

    email.value = "";
    password.value = "";

});