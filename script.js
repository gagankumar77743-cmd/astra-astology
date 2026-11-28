
// ======================================================
//                  ASTRA ASTROLOGY WEBSITE
//                       script.js
// ======================================================


// ------------------------------------------------------
// 1. AUTHENTICATION MODE
// ------------------------------------------------------

function setAuthMode(mode) {
    const loginForm = document.getElementById("loginForm");
    const signupForm = document.getElementById("signupForm");

    const authTitle = document.getElementById("authTitle");
    const authSubtitle = document.getElementById("authSubtitle");

    if (mode === "signup") {
        if (loginForm) loginForm.style.display = "none";
        if (signupForm) signupForm.style.display = "block";

        if (authTitle) authTitle.textContent = "Create Your ASTRA Account";
        if (authSubtitle) {
            authSubtitle.textContent = "Begin your journey with the stars.";
        }
    } else {
        if (loginForm) loginForm.style.display = "block";
        if (signupForm) signupForm.style.display = "none";

        if (authTitle) authTitle.textContent = "Welcome Back";
        if (authSubtitle) {
            authSubtitle.textContent = "Sign in to continue your journey.";
        }
    }
}


// ------------------------------------------------------
// 2. OPEN AND CLOSE AUTHENTICATION MODAL
// ------------------------------------------------------

function openAuth(mode = "login") {
    const modal = document.getElementById("authModal");

    if (modal) {
        modal.style.display = "flex";
        setAuthMode(mode);
    }
}

function closeAuth() {
    const modal = document.getElementById("authModal");

    if (modal) {
        modal.style.display = "none";
    }
}


// ------------------------------------------------------
// 3. AUTHENTICATION BUTTONS
// ------------------------------------------------------

document.addEventListener("DOMContentLoaded", function () {

    const loginButton = document.getElementById("loginBtn");
    const signupButton = document.getElementById("signupBtn");
    const closeButton = document.getElementById("closeAuth");

    if (loginButton) {
        loginButton.addEventListener("click", function () {
            openAuth("login");
        });
    }

    if (signupButton) {
        signupButton.addEventListener("click", function () {
            openAuth("signup");
        });
    }

    if (closeButton) {
        closeButton.addEventListener("click", closeAuth);
    }

    // Close modal when clicking outside it
    const modal = document.getElementById("authModal");

    if (modal) {
        modal.addEventListener("click", function (event) {
            if (event.target === modal) {
                closeAuth();
            }
        });
    }

    // Switch between login and signup
    const switchToSignup = document.getElementById("switchToSignup");
    const switchToLogin = document.getElementById("switchToLogin");

    if (switchToSignup) {
        switchToSignup.addEventListener("click", function (event) {
            event.preventDefault();
            setAuthMode("signup");
        });
    }

    if (switchToLogin) {
        switchToLogin.addEventListener("click", function (event) {
            event.preventDefault();
            setAuthMode("login");
        });
    }

});


// ------------------------------------------------------
// 4. SHOW / HIDE PASSWORD
// ------------------------------------------------------

function togglePasswordVisibility(inputId, buttonId) {
    const passwordInput = document.getElementById(inputId);
    const toggleButton = document.getElementById(buttonId);

    if (!passwordInput || !toggleButton) return;

    toggleButton.addEventListener("click", function () {

        if (passwordInput.type === "password") {
            passwordInput.type = "text";
            toggleButton.textContent = "Hide";
        } else {
            passwordInput.type = "password";
            toggleButton.textContent = "Show";
        }

    });
}

document.addEventListener("DOMContentLoaded", function () {

    togglePasswordVisibility("loginPassword", "toggleLoginPassword");
    togglePasswordVisibility("signupPassword", "toggleSignupPassword");
    togglePasswordVisibility("confirmPassword", "toggleConfirmPassword");

});


// ------------------------------------------------------
// 5. DEMO SIGNUP SYSTEM
// ------------------------------------------------------

document.addEventListener("DOMContentLoaded", function () {

    const signupForm = document.getElementById("signupForm");

    if (!signupForm) return;

    signupForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("signupName")?.value.trim();
        const email = document.getElementById("signupEmail")?.value.trim().toLowerCase();
        const password = document.getElementById("signupPassword")?.value;
        const confirmPassword = document.getElementById("confirmPassword")?.value;

        if (!name || !email || !password || !confirmPassword) {
            alert("Please fill in all the required fields.");
            return;
        }

        if (password.length < 6) {
            alert("Password must contain at least 6 characters.");
            return;
        }

        if (password !== confirmPassword) {
            alert("Passwords do not match!");
            return;
        }

        // Use the SAME storage key for signup and login.
        const users = JSON.parse(
            localStorage.getItem("astraDemoUsers") || "{}"
        );

        if (users[email]) {
            alert("An account with this email already exists.");
            return;
        }

        // DEMO ONLY: This stores passwords in plain text.
        // Do not use this system for real customer accounts.
        users[email] = {
            name: name,
            email: email,
            password: password
        };

        localStorage.setItem("astraDemoUsers", JSON.stringify(users));

        alert("Welcome to ASTRA, " + name + "! Your demo account has been created.");

        signupForm.reset();
        setAuthMode("login");

    });

});


// ------------------------------------------------------
// 6. DEMO LOGIN SYSTEM
// ------------------------------------------------------

document.addEventListener("DOMContentLoaded", function () {

    const loginForm = document.getElementById("loginForm");

    if (!loginForm) return;

    loginForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const email = document.getElementById("loginEmail")?.value.trim().toLowerCase();
        const password = document.getElementById("loginPassword")?.value;

        if (!email || !password) {
            alert("Please enter your email and password.");
            return;
        }

        // IMPORTANT: This is the same key used by signup.
        const users = JSON.parse(
            localStorage.getItem("astraDemoUsers") || "{}"
        );

        const user = users[email];

        if (!user || user.password !== password) {
            alert("Incorrect email or password. Please try again.");
            return;
        }

        alert("Welcome back, " + user.name + "!");

        closeAuth();
        loginForm.reset();

        // Update login button if available
        const loginButton = document.getElementById("loginBtn");

        if (loginButton) {
            loginButton.textContent = user.name;
        }

        // Save current demo login
        sessionStorage.setItem("astraCurrentUser", JSON.stringify({
            name: user.name,
            email: user.email
        }));

    });

});


// ------------------------------------------------------
// 7. FORGOT PASSWORD
// ------------------------------------------------------

document.addEventListener("DOMContentLoaded", function () {

    const forgotPassword = document.getElementById("forgotPassword");

    if (!forgotPassword) return;

    forgotPassword.addEventListener("click", function (event) {

        event.preventDefault();

        const email = document.getElementById("loginEmail")?.value.trim();

        if (!email) {
            alert("Please enter your email address first.");
            return;
        }

        alert(
            "This demo login does not support password recovery.\n\n" +
            "For a real account system, password recovery must be configured."
        );

    });

});


// ------------------------------------------------------
// 8. MOBILE NAVIGATION
// ------------------------------------------------------

document.addEventListener("DOMContentLoaded", function () {

    const menuButton = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (!menuButton || !navLinks) return;

    menuButton.addEventListener("click", function () {
        navLinks.classList.toggle("active");
    });

    // Close menu after clicking a navigation link
    navLinks.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
            navLinks.classList.remove("active");
        });
    });

});


// ------------------------------------------------------
// 9. ASTRA CONTACT FORM - EMAIL SUBMISSION
// ------------------------------------------------------

document.addEventListener("DOMContentLoaded", function () {

    const contactForm = document.getElementById("contactForm");

    if (!contactForm) return;

    contactForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        const submitButton = contactForm.querySelector(
            'button[type="submit"], input[type="submit"]'
        );

        const originalButtonText = submitButton
            ? (submitButton.textContent || submitButton.value)
            : "";

        const formData = new FormData(contactForm);

        const name = formData.get("name")?.toString().trim();
        const email = formData.get("email")?.toString().trim();
        const interest = formData.get("interest")?.toString().trim();
        const message = formData.get("message")?.toString().trim();

        if (!name || !email || !message) {
            alert("Please fill in your name, email and message.");
            return;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            alert("Please enter a valid email address.");
            return;
        }

        if (submitButton) {
            submitButton.disabled = true;

            if (submitButton.tagName === "INPUT") {
                submitButton.value = "Sending...";
            } else {
                submitButton.textContent = "Sending...";
            }
        }

        try {

            const response = await fetch(
                "https://formsubmit.co/ajax/rameshvastu77@gmail.com",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json",
                        "Accept": "application/json"
                    },

                    body: JSON.stringify({

                        name: name,
                        email: email,
                        interest: interest || "Not specified",
                        message: message,

                        _subject: "New ASTRA Website Enquiry",
                        _template: "table",
                        _captcha: "true"

                    })
                }
            );

            const result = await response.json();

            if (!response.ok || result.success !== true && result.success !== "true") {
                throw new Error(
                    result.message || "The email service could not accept the enquiry."
                );
            }

            alert(
                "Thank you, " + name + "!\n\n" +
                "Your enquiry has been submitted successfully. ASTRA will get back to you."
            );

            contactForm.reset();

        } catch (error) {

            console.error("ASTRA contact form error:", error);

            alert(
                "Sorry, your enquiry could not be sent right now.\n\n" +
                "Please try again or email us directly at:\n" +
                "rameshvastu77@gmail.com"
            );

        } finally {

            if (submitButton) {
                submitButton.disabled = false;

                if (submitButton.tagName === "INPUT") {
                    submitButton.value = originalButtonText;
                } else {
                    submitButton.textContent = originalButtonText;
                }
            }

        }

    });

});

// ASTRA Gmail Contact Form
const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        const submitButton = document.getElementById("contactSubmit");
        const status = document.getElementById("contactStatus");

        submitButton.disabled = true;
        submitButton.textContent = "Sending...";
        status.textContent = "";

        try {
            const formData = new FormData(contactForm);

            const response = await fetch(
                "https://formsubmit.co/ajax/rameshvastu77@gmail.com",
                {
                    method: "POST",
                    headers: {
                        "Accept": "application/json"
                    },
                    body: formData
                }
            );

            const result = await response.json();

            if (response.ok && result.success) {
                status.textContent = "Your enquiry has been sent successfully!";
                contactForm.reset();
            } else {
                status.textContent =
                    result.message || "Unable to send. Please try again.";
            }

        } catch (error) {
            status.textContent =
                "Something went wrong. Please check your internet connection.";
            console.error(error);
        }

        submitButton.disabled = false;
        submitButton.textContent = "Send Enquiry";
    });
}
// ------------------------------------------------------
// 10. AUTOMATIC COPYRIGHT YEAR
// ------------------------------------------------------

document.addEventListener("DOMContentLoaded", function () {

    const yearElement = document.getElementById("year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

});


// ======================================================
//                  END OF ASTRA SCRIPT
// ======================================================
