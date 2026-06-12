// Wait until the full HTML document is loaded before running JS
document.addEventListener("DOMContentLoaded", () => {
  // Select the login form and listen for submit event
  document
    .getElementById("login-form")
    .addEventListener("submit", async (e) => {
      // Prevent page refresh (default form behavior)
      e.preventDefault();

      // Get values entered by user in input fields
      const email = document.getElementById("email").value;
      const password = document.getElementById("password").value;

      // Debug: check if form is correctly selected
      console.log(document.getElementById("login-form"));

      try {
        // Fetch all users from backend (JSON server)
        let res = await fetch("http://localhost:3000/users");

        // Convert response into JSON (array of users)
        let users = await res.json();

        // Find a user whose email AND password match input
        let user = users.find(
          (u) => u.email === email && u.password === password,
        );

        // If matching user found
        if (user) {
          // Save user data in browser localStorage
          localStorage.setItem("user", JSON.stringify(user));

          // Redirect to homepage after login
          window.location.href = "../index-1.html";
        } else {
          // If no match → invalid login
          alert("Invalid credentials");
        }
      } catch (err) {
        // Catch errors like server not running / fetch failed
        console.log(err);
      }
    });
});
