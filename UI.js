
export const registerForm = document.getElementById("registerForm")
export const loginForm = document.getElementById("loginForm")

registerForm.addEventListener("click", function (event) {

    registerForm.classList.add("active")
    registerForm.classList.remove("inactive")

    loginForm.classList.add("inactive")
    loginForm.classList.remove("active")
    
});

loginForm.addEventListener("click", function (event) {

    loginForm.classList.add("active")
    loginForm.classList.remove("inactive")

    registerForm.classList.add("inactive")
    registerForm.classList.remove("active")
    

});

