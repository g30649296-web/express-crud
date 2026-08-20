// Get the form and the message paragraph from login.html

// When the form is submitted:
//   1. event.preventDefault()
//   2. read email and password
//   3. fetch("/api/auth/login", { method: "POST", ... })
//   4. if it worked, send the user to /todos.html
//      (we do NOT save anything ourselves - the browser keeps the cookie)
//   5. if it failed, show data.message in red
const form = document.getElementById("loginForm");
const message = document.getElementById("message");
form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  try {
    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await response.json();

    if (!response.ok) {
      message.textContent = data.message;
      message.className = "error";
    } else {
      message.textContent = data.message;
      message.className = "success";
      window.location.href = "/todos.html";
    }
  } catch (error) {
    message.textContent = "Could not reach the server";
    message.className = "error";
  }
});