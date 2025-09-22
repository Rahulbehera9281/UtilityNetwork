const loginForm = document.getElementById("loginForm");
const otpModal = document.getElementById("otpModal");
const errorMsg = document.getElementById("errorMsg");
const otpForm = document.getElementById("otpForm");
const otpError = document.getElementById("otpError");

// Demo credentials
const demoUser = "admin";
const demoPass = "9281";
const demoOTP = "123456";

loginForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    if (username === demoUser && password === demoPass) {
        errorMsg.style.display = "none";
        otpModal.style.display = "flex"; // Show OTP modal
    } else {
        errorMsg.style.display = "block";
    }
});

otpForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const otp = document.getElementById("otp").value;

    if (otp === demoOTP) {
        otpError.style.display = "none";
        alert("✅ Login Successful! Redirecting...");
        otpModal.style.display = "none";
        // Redirect to dashboard page
        window.location.href = "dashboard.html";
    } else {
        otpError.style.display = "block";
    }
});
