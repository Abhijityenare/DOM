let form = document.querySelector("#signupForm")
let email = document.querySelector('#email')
let password = document.querySelector('#password')
form.addEventListener("submit",function(dets){
    dets.preventDefault()
    document.querySelector("#emailError").textContent = "";
    document.querySelector("#passwordError").textContent = "";
    document.querySelector('#successMessage').textContent = ""
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

    let emailAns = emailRegex.test(email.value)
    let passwordAns = passwordRegex.test(password.value)
    let isValid = true
    if (!emailAns) {
        document.querySelector("#emailError").textContent = "incorrect email"
        document.querySelector('#emailError').style.display = "initial"
        isValid = false
    }
    if(!passwordAns){
        document.querySelector("#passwordError").textContent = "incorrect password"
        document.querySelector("#passwordError").style.display = "initial"
        isValid = false
    }

    if (isValid) {
        document.querySelector('#successMessage').textContent = "Everything is correct"
    }
    
    
})