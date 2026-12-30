
const form = document.querySelector("form");

form.addEventListener("submit", function (event) {

    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const password = document.getElementById("password").value;

    // Name validation
    if (name.length < 3) {
        alert("Name must contain at least 3 characters.");
        event.preventDefault();
        return;
    }

    // Phone validation
    if (!/^[0-9]{10}$/.test(phone)) {
        alert("Please enter a valid 10-digit phone number.");
        event.preventDefault();
        return;
    }

    // Password validation
    if (password.length < 8) {
        alert("Password must contain at least 8 characters.");
        event.preventDefault();
        return;
    }

    alert("Form submitted successfully!");
});
