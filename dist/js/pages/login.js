// js/login.js
import { saveTokens } from "./auth.js";

document.getElementById("loginForm").addEventListener("submit", async function (e) {
  e.preventDefault();

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  try {
    const response = await fetch("http://44.210.211.161:8000/api/login/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username: email, password: password })
    });

    if (response.ok) {
      const data = await response.json();
      saveTokens(data.access, data.refresh);
      window.location.href = "dashboard.html"; // Redirect to dashboard
    } else {
      console.error("Login failed:", response.status);
      alert("Invalid credentials");
    }
  } catch (error) {
    console.error("Error during login:", error);
  }
});
