const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");
const forgotForm = document.getElementById("forgotForm");

function showRegister(){
    loginForm.classList.remove("active");
    forgotForm.classList.remove("active");
    registerForm.classList.add("active");
}

function showLogin(){
    registerForm.classList.remove("active");
    forgotForm.classList.remove("active");
    loginForm.classList.add("active");
}

function showForgot(){
    loginForm.classList.remove("active");
    registerForm.classList.remove("active");
    forgotForm.classList.add("active");
}