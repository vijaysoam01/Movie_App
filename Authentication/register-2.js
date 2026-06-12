document
  .getElementById("register-form")
  .addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    // ✅ validation
    if (!name || !email || !password) {
      alert("All fields are required");
      return;
    }

    try {
      // ✅ get all users
      let userresponse = await fetch("http://localhost:3000/users");
      let data = await userresponse.json();

      // ✅ check existing user by email
      let existinguser = data.find((user) => user.email === email);

      if (existinguser) {
        alert("User already registered");
        return;
      }

      // ✅ send new user
      let response = await fetch("http://localhost:3000/users", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, password }),
      });

      if (response.ok) {
        alert("User Registered Successfully");
        window.location.href = "login-1.html";
      } else {
        alert("Registration Failed");
      }
    } catch (err) {
      console.log(err);
      alert("Server error");
    }
  });
