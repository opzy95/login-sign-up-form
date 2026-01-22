const emailRegex =
/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

const passwordRegex =
/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%#?&])[A-Za-z\d@$!%#?&]{8,}$/;

// LOGIN
loginForm.addEventListener("submit", e => {
  e.preventDefault();

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  if (!emailRegex.test(email)) {
    alert("Invalid email format!");
    return;
  }

  if (!passwordRegex.test(password)) {
    alert("Password must be at least 8 chars with upper, lower, number & symbol");
    return;
  }

  console.log("Login successful!");
});

// SIGNUP
signupForm.addEventListener("submit", e => {
  e.preventDefault();

  const email = document.getElementById("signup-email").value.trim();
  const password = document.getElementById("signup-password").value.trim();
  const confirmPassword =
    document.getElementById("confirm-password").value.trim();

  if (!emailRegex.test(email)) {
    alert("Invalid email format!");
    return;
  }

  if (!passwordRegex.test(password)) {
    alert("Password must be at least 8 chars with upper, lower, number & symbol");
    return;
  }

  if (password !== confirmPassword) {
    alert("Passwords do not match!");
    return;
  }

  console.log("Signup successful!");
});



