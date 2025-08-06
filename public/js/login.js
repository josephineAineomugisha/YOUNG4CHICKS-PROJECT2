function login() {
  const role = document.getElementById("role").value;
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();
  const msg = document.getElementById("login-msg");

  // Input validation
  if (!role || !username || !password) {
    displayMessage(msg, "Please fill in all fields.", "red");
    return;
  }

  // Validate role
  const validRoles = ["manager", "rep", "farmer"];
  if (!validRoles.includes(role)) {
    displayMessage(msg, "Invalid role selected.", "red");
    return;
  }

  // Basic input length validation
  if (username.length < 3 || password.length < 6) {
    displayMessage(msg, "Username must be at least 3 characters and password at least 6 characters.", "red");
    return;
  }

  try {
    // Retrieve users from localStorage
    let users = [];
    try {
      users = JSON.parse(localStorage.getItem("users")) || [];
    } catch (e) {
      displayMessage(msg, "Error accessing user data.", "red");
      return;
    }

    // Find matching user
    const match = users.find(user =>
      user.nin === username &&
      user.password === password && // In production, use hashed password comparison
      user.role === role
    );

    if (match) {
      displayMessage(msg, `Welcome ${role}! Redirecting...`, "green");

      // Redirect based on role
      const redirectMap = {
        manager: "manager-dashboard.html",
        rep: "rep-dashboard.html",
        farmer: "farmer-dashboard.html"
      };

      setTimeout(() => {
        try {
          window.location.href = redirectMap[role];
        } catch (e) {
          displayMessage(msg, "Error redirecting to dashboard.", "red");
        }
      }, 1500);
    } else {
      displayMessage(msg, "Invalid credentials.", "red");
    }
  } catch (error) {
    displayMessage(msg, "An unexpected error occurred.", "red");
    console.error("Login error:", error);
  }
}

// Helper function to display messages
function displayMessage(element, message, color) {
  element.style.color = color;
  element.textContent = message;
}