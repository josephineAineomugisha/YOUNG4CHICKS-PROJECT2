function signup() {
    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const age = document.getElementById("age").value.trim();
    const nin = document.getElementById("nin").value.trim();
    const password = document.getElementById("password").value.trim();
    const role = document.getElementById("role").value;
    const msg = document.getElementById("signup-msg");
  
    if (!name || !phone || !age || !nin || !password || !role) {
      msg.style.color = "red";
      msg.textContent = "Please fill in all fields.";
      return;
    }
  
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const exists = users.find(user => user.nin === nin);
  
    if (exists) {
      msg.style.color = "red";
      msg.textContent = "NIN already registered.";
      return;
    }
  
    users.push({ name, phone, age, nin, password, role });
    localStorage.setItem("users", JSON.stringify(users));
  
    msg.style.color = "green";
    msg.textContent = "Signup successful! Redirecting to login...";
  
    setTimeout(() => {
      window.location.href = "login.html";
    }, 1500);
  }
  