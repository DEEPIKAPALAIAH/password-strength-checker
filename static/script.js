
const password = document.getElementById("password");
const toggle = document.getElementById("togglePassword");
const strength = document.getElementById("strength");
const bar = document.getElementById("strengthBar");
const suggestions = document.getElementById("suggestions");

const checks = {
    length: value => value.length >= 8,
    uppercase: value => /[A-Z]/.test(value),
    lowercase: value => /[a-z]/.test(value),
    number: value => /[0-9]/.test(value),
    special: value => /[^A-Za-z0-9]/.test(value)
};

const messages = {
    length: "Use at least 8 characters",
    uppercase: "Add an uppercase letter",
    lowercase: "Add a lowercase letter",
    number: "Add a number",
    special: "Add a special character"
};

password.addEventListener("input", () => {
    const value = password.value;
    let score = 0;
    const missing = [];

    for (const key in checks) {
        const passed = checks[key](value);
        const element = document.getElementById(key);

        element.classList.toggle("valid", passed);
        element.textContent = (passed ? "✓ " : "○ ") +
            element.textContent.replace(/^[✓○]\s*/, "");

        if (passed) {
            score++;
        } else {
            missing.push(messages[key]);
        }
    }

    let level = "Not checked";
    let color = "#a78bfa";

    if (value.length > 0) {
        if (score <= 2) {
            level = "Weak";
            color = "#f87171";
        } else if (score <= 4) {
            level = "Medium";
            color = "#fbbf24";
        } else {
            level = "Strong";
            color = "#4ade80";
        }
    }

    strength.textContent = level;
    strength.style.color = color;
    bar.style.width = (score * 20) + "%";
    bar.style.background = color;

    suggestions.innerHTML = value.length === 0
        ? "Start typing to analyze your password."
        : missing.length
            ? "<strong>Suggestions:</strong><br>" + missing.join("<br>")
            : "Excellent! All security checks passed.";
});

toggle.addEventListener("click", () => {
    const hidden = password.type === "password";
    password.type = hidden ? "text" : "password";
    toggle.textContent = hidden ? "Hide" : "Show";
});

