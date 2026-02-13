/* =========================
   DARK MODE TOGGLE
========================= */
const toggleBtn = document.getElementById("theme-toggle");

if (toggleBtn) {
  toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    // change icon
    if (document.body.classList.contains("dark-mode")) {
      toggleBtn.textContent = "☀️";
      localStorage.setItem("theme", "dark");
    } else {
      toggleBtn.textContent = "🌙";
      localStorage.setItem("theme", "light");
    }
  });
}

/* load saved theme */
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark-mode");
  if (toggleBtn) toggleBtn.textContent = "☀️";
}


/* =========================
   PASSWORD STRENGTH CHECKER
========================= */
function checkPassword() {
  const password = document.getElementById("passwordInput").value;
  const result = document.getElementById("passwordResult");

  const hasUpper = /[A-Z]/.test(password);
  const hasLower = /[a-z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  const hasSpecial = /[!@#$%^&*]/.test(password);

  if (password.length < 8) {
    result.textContent = "❌ Weak password (minimum 8 characters)";
    result.style.color = "red";
  }
  else if (hasUpper && hasLower && hasNumber && hasSpecial) {
    result.textContent = "✅ Strong password";
    result.style.color = "green";
  }
  else {
    result.textContent = "⚠ Medium password (add upper, lower, number, special character)";
    result.style.color = "orange";
  }
}



/* =========================
   USERNAME VALIDATION DEMO
========================= */
function validateUsername() {
  const username = document.getElementById("usernameInput").value.trim();
  const result = document.getElementById("usernameResult");

  // letters, numbers, underscore, 3–15 chars
  const validPattern = /^[a-zA-Z0-9_]{3,15}$/;

  if (validPattern.test(username)) {
    result.textContent = "✅ Valid username";
    result.style.color = "green";
  } else {
    result.textContent = "❌ Invalid username (3–15 letters, numbers, or _ only)";
    result.style.color = "red";
  }
}
function insecureLogin() {
  const username = document.getElementById("loginUsername").value;
  const password = document.getElementById("loginPassword").value;
  const result = document.getElementById("loginResult");

  // Simulated insecure check (VERY BAD practice)
  if (username.includes("admin") || password === "1234") {
    result.textContent = "⚠ Login successful (Insecure system easily bypassed!)";
    result.style.color = "orange";
  } else {
    result.textContent = "Login failed";
    result.style.color = "red";
  }
}
function insecureLogin() {
  const username = document.getElementById("loginUsername").value;
  const password = document.getElementById("loginPassword").value;
  const result = document.getElementById("secureLoginResult");

  if (username.includes("admin") || password === "1234") {
    result.textContent = "⚠ Login successful (Insecure system easily bypassed!)";
    result.style.color = "orange";
  } else {
    result.textContent = "Login failed";
    result.style.color = "red";
  }
}

function secureLogin() {
  const username = document.getElementById("loginUsername").value.trim();
  const password = document.getElementById("loginPassword").value;
  const result = document.getElementById("secureLoginResult");

  if (username === "admin" && password === "Secure123") {
    result.textContent = "✅ Secure login successful";
    result.style.color = "green";
  } else {
    result.textContent = "❌ Invalid credentials (secure system protected)";
    result.style.color = "red";
  }
}
