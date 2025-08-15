document.getElementById("personRegistration").addEventListener("submit", function(e) {
    e.preventDefault();

    // Form values
    let username = document.getElementById("username").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value.trim();
    let address = document.getElementById("address").value.trim();
    let skills = document.getElementById("skills").value;

    // Error elements
    let usernameError = document.getElementById("usernameError");
    let emailError = document.getElementById("emailError");
    let passwordError = document.getElementById("passwordError");
    let addressError = document.getElementById("addressError");
    let skillsError = document.getElementById("skillsError");
    let successMessage = document.getElementById("successMessage");

    // Reset errors
    usernameError.textContent = "";
    emailError.textContent = "";
    passwordError.textContent = "";
    addressError.textContent = "";
    skillsError.textContent = "";
    successMessage.style.display = "none";

    let isValid = true;

    // Username validation
    if (username.length < 3) {
        usernameError.textContent = "Username must be at least 3 characters.";
        isValid = false;
    }

    // Email validation
    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!emailPattern.test(email)) {
        emailError.textContent = "Enter a valid email.";
        isValid = false;
    }

    // Password validation
    if (password.length < 6) {
        passwordError.textContent = "Password must be at least 6 characters.";
        isValid = false;
    }

    // Address validation
    if (address.length < 5) {
        addressError.textContent = "Please enter a valid address.";
        isValid = false;
    }

    // Skills validation
    if (skills === "") {
        skillsError.textContent = "Please select a skill.";
        isValid = false;
    }

    // If all good
    if (isValid) {
        successMessage.style.display = "block";
        document.getElementById("personRegistration").reset();
    }
});
