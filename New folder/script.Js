const loginBtn = document.getElementById("loginBtn");
const signupBtn = document.getElementById("signupBtn");
const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");

loginBtn.addEventListener("click", () => {
    loginForm.classList.add("active-form");
    signupForm.classList.remove("active-form");

    loginBtn.classList.add("active");
    signupBtn.classList.remove("active");
});

signupBtn.addEventListener("click", () => {
    signupForm.classList.add("active-form");
    loginForm.classList.remove("active-form");

    signupBtn.classList.add("active");
    loginBtn.classList.remove("active");
});
