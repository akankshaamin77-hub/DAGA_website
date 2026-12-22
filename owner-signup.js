
const ownerSignupForm = document.getElementById("ownerSignupForm");

ownerSignupForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const message = document.getElementById("ownerSignupMessage");

    const ownerName = document.getElementById("ownerName").value.trim();
    const businessName = document.getElementById("businessName").value.trim();
    const email = document.getElementById("ownerEmail").value.trim();
    const phone = document.getElementById("ownerPhone").value.trim();
    const category = document.getElementById("businessCategory").value;
    const location = document.getElementById("businessLocation").value.trim();
    const description = document.getElementById("businessDescription").value.trim();
    const password = document.getElementById("ownerPassword").value;
    const confirmPassword = document.getElementById("confirmOwnerPassword").value;

    if (password.length < 8) {
        message.textContent = "Password must contain at least 8 characters.";
        message.style.color = "red";
        return;
    }

    if (password !== confirmPassword) {
        message.textContent = "Passwords do not match!";
        message.style.color = "red";
        return;
    }

    message.textContent = "Registering your business...";
    message.style.color = "blue";

    try {
        const response = await fetch(
            `${window.DAGA_API_BASE}/api/business/register`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    name: ownerName,
                    business_name: businessName,
                    email: email,
                    phone: phone,
                    category: category,
                    location: location,
                    description: description,
                    password: password
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Registration failed.");
        }

        message.textContent = data.message;
        message.style.color = "green";
        ownerSignupForm.reset();

    } catch (error) {
        console.error("Business registration error:", error);
        message.textContent = error.message || "Unable to register. Please try again.";
        message.style.color = "red";
    }
});
