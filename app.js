function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  auth.signInWithEmailAndPassword(email, password)
    .then(() => {
      // Redirect to dashboard
      window.location.href = "dashboard.html";
    })
    .catch(error => {
      document.getElementById("error-message").innerText = error.message;
    });
}
