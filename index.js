const Email=document.getElementById("Email");
const Password=document.getElementById("Password");
const LoginBtn=document.getElementById("LoginBtn");
const ErrorLabel=document.getElementById("ErrorMessage");
const error = document.getElementById("Error");/*Inside bracket name and id in html should be same*/
const togglePasswordBtn = document.getElementById("togglePassword");
const toggleIcon = document.getElementById("toggleIcon");

var temp="";/*Temporary variable to store error messages*/


// Event listener to toggle password visibility
togglePasswordBtn.addEventListener("click", function () {
    // Check the current state of the input type attribute
    if (Password.type === "password") {
        Password.type = "text";               // Show characters
        toggleIcon.classList.remove("bi-eye-slash");
        toggleIcon.classList.add("bi-eye");   // Change to open eye icon
    } else {
        Password.type = "password";           // Hide characters (mask with bullets)
        toggleIcon.classList.remove("bi-eye");
        toggleIcon.classList.add("bi-eye-slash"); // Change back to slashed eye icon
    }
});


LoginBtn.addEventListener("click", function(event){/*Added event listener to the login button*/
event.preventDefault()
const email=Email.value;  /*From html read user name*/
const password=Password.value;/*From html read user password*/

ErrorLabel.textContent = "";/*that is reseting*/
error.textContent = "";/*that is reseting*/

/*Validating email and password*/
if(validation_user_pass(email,password))/*for this line i need below line from function validation description to return*/
{
   
  handleLogin(email, password);  /*check email and password with database*/ /*and for this function handlelogin to error*/
}
});

/*function description or function defintion*/
function validation_user_pass(email,password){
    temp="";/*Reseting*/
 
/*Setting variable as at begining nothing is valid*/
var email_flag=false;
var password_flag=false;

// Defines a Regular Expression (Regex) pattern that matches standard email structures
const emailRegex=/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
// Tests the typed email against the regex pattern; the exclamation mark (!) checks if it FAILS the test
   if(!emailRegex.test(email)){
    temp=temp+ "Invalid email address ";  
    email_flag=false;
} 
else{
    email_flag=true;
}

// Defines a Regular Expression pattern requiring a password
const passwordRegex=/^[A-Za-z\d_.]{8,}$/;
// Tests the typed password against the regex pattern; checks if it FAILS the test
if(!passwordRegex.test(password)){
      temp=temp+"Invalid password";
      password_flag=false;
    } 
    else {
        password_flag=true;
    } 
//to show what the error is
ErrorLabel.textContent = temp;

// Checks if both the email format AND the password format are verified as correct (both flags are true)
   if (email_flag && password_flag){
    return true;

}
else{
    return false;
}

}
/*function description or function defintion*/
function handleLogin(email, password) {
    const savedUsers = JSON.parse(localStorage.getItem('allUsers'));
   const matchedUser = savedUsers.find(user => user.Username === email && user.Password === password);
/*Read and convert to JSON*/
/*find is a loop,find and savedUsers is looping to check whether it is matching in any cases*/

/* if matches it goes to dashboard or else tells an error*/
if (matchedUser) {
    error.textContent = "";
        ErrorLabel.textContent = "";    
    sessionStorage.setItem('currentUser', JSON.stringify(matchedUser));
    window.location.href = "Dashboard.html";
}
else{
    error.textContent = "Wrong Email or Password. Please try again.";
}
}

