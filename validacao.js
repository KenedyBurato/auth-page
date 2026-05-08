import { registerForm, loginForm } from "./UI.js"

const users = JSON.parse(localStorage.getItem("users")) || []

const registerEmailInput = document.getElementById("register-email")
const registerPasswordInput = document.getElementById("register-password")
const confirmPasswordInput = document.getElementById("register-confirm-password")
const registerMessage = document.getElementById("register-message")
const loginEmail = document.getElementById("login-email")
const loginPassword = document.getElementById("login-password")
const loginMessage = document.getElementById("login-message")

registerForm.addEventListener("submit", function (event) {
    event.preventDefault()

    const emailInputValue = registerEmailInput.value
    const passwordInputValue = registerPasswordInput.value
    const confirmPasswordInputValue = confirmPasswordInput.value

    if (passwordInputValue != confirmPasswordInputValue) {
        registerMessage.textContent = "Passwords do not match"
        return
    }

    const existingUsers = users.find(function (u) {
        return u.email === emailInputValue
    });

    if (existingUsers) {
        registerMessage.textContent = "This email is already registered"
        return

    } else {
        users.push({ email: emailInputValue, password: passwordInputValue })
        localStorage.setItem("users", JSON.stringify(users))
        registerMessage.textContent = "Account created successfully!"
        registerMessage.classList.add("green")
    }



});

loginForm.addEventListener("submit", function (event) {
    event.preventDefault()

    const loginEmailInputValue = loginEmail.value
    const loginPasswordInputValue = loginPassword.value

    const existingUsers = users.find(function (u) {
        return u.email === loginEmailInputValue && u.password === loginPasswordInputValue
    });

    if (existingUsers) {
        loginMessage.textContent = "Login successfully!"
        loginMessage.classList.add("green")
    } else {
        loginMessage.textContent = "Invalid email or password"

    }
})
