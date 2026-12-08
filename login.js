
const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", async function(event) {
        event.preventDefault();

        const email = document.getElementById("email").value.trim().toLowerCase();
        const password = document.getElementById("password").value;

        try {
            const response = await fetch(window.DAGA_API_BASE + "/api/tourist/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    email: email,
                    password: password
                })
            });

            const data = await response.json();

            if (response.ok) {
                localStorage.setItem(
                    "dagaLoggedInUser",
                    JSON.stringify(data)
                );

                alert("Login successful!");
                window.location.href = "home.html";

            } else {
                alert(data.message || "Invalid email or password.");
            }

        } catch (error) {
            console.error("Login error:", error);
            alert("Unable to reach the DAGA server. Please try again in a moment.");
        }
    });
}
