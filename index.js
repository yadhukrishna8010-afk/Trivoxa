const logbt = document.getElementById("logbt");
const login = document.getElementById("login");
const close = document.getElementById("close");
const form = document.querySelector("#login form");


/* OPEN LOGIN */

logbt.addEventListener("click", function () {
    login.classList.add("show");
});


/* CLOSE LOGIN */

close.addEventListener("click", function () {
    login.classList.remove("show");
});


/* CLOSE WHEN CLICKING OUTSIDE */

login.addEventListener("click", function (event) {

    if (event.target === login) {
        login.classList.remove("show");
    }

});


/* FORM SUBMIT */

form.addEventListener("submit", function (event) {

    event.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("pass").value;

    if (email === "" || password === "") {
        alert("Please enter email and password");
        return;
    }

    alert("Login successful!");

    login.classList.remove("show");

    form.reset();

});

const signbt=document.getElementById("signbt")
const signup=document.getElementById("signup")
const sclose=document.getElementById("sclose")
const siform=document.querySelector("#sigup form")

signbt.addEventListener("click", function(){
    signup.classList.add("show")
})

sclose.addEventListener("click", function(){
    signup.classList.remove("show")
})

signup.addEventListener("click", function (event) {

    if (event.target === signup) {

        signup.classList.remove("show");

    }

});

signupForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("semail").value;
    const password = document.getElementById("spass").value;
    const confirmPassword =
        document.getElementById("cpass").value;


    // Check empty fields

    if (
        name === "" ||
        email === "" ||
        password === "" ||
        confirmPassword === ""
    ) {

        alert("Please fill all fields");

        return;

    }


    // Check password

    if (password !== confirmPassword) {

        alert("Passwords do not match");

        return;

    }


    // Signup successful

    alert("Signup successful!");

    signup.classList.remove("show");

    signupForm.reset();

});
