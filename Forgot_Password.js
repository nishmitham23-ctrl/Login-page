const ForgotPassword_Email = document.getElementById("ForgotPassword_Email");
const ForgotPassword_Button = document.getElementById("ForgotPassword_button");
const Updatepassword = document.getElementById("ForgotPassword_updatepassword");
const ForgotPassword_ErrorMessage = document.getElementById("ForgotPassword_ErrorMessage");
const ForgotPassword_Error = document.getElementById("ForgotPassword_Error");
const ForgotPassword_NewPassword = document.getElementById("ForgotPassword_NewPassword"); 
const ForgotPassword_ConfirmPassword = document.getElementById("ForgotPassword_Confirmpassword");
const passwordFieldsContainer = document.getElementById("password_fields_container");

ForgotPassword_Button.addEventListener("click", function() {  
    const email = ForgotPassword_Email.value;  
    ForgotPassword_ErrorMessage.textContent = ""; 

    /* Validating email */
    if (validation_user(email)) {
        handleLogin(email); 
    }
});

function validation_user(email) {
    let temp = ""; /* Reseting */
    // Defines a Regular Expression (Regex) pattern that matches standard email structures
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    
    // Tests the typed email against the regex pattern
    if (!emailRegex.test(email)) {
        temp = "Invalid email address";
        ForgotPassword_ErrorMessage.textContent = temp;
        return false;
    } else {
        return true;
    }
}

function handleLogin(email) {
    // Added || [] so .find() doesn't crash if local storage is empty
    const savedUsers = JSON.parse(localStorage.getItem('allUsers')) || []; 
    const matchedUser = savedUsers.find(user => user.Username === email); 

    if (matchedUser) {
        ForgotPassword_ErrorMessage.textContent = "";
        ForgotPassword_Error.textContent = "";
        sessionStorage.setItem('currentUser', JSON.stringify(matchedUser));
        
        // FIX: Simply remove 'd-none' from the parent container to reveal all fields
        passwordFieldsContainer.classList.remove("d-none");
        
        // Optional: Hide the "Reset Password" button so they don't click it again
        ForgotPassword_Button.classList.add("d-none");
    } else {
        ForgotPassword_Error.textContent = "Email not found.";
    }
}

Updatepassword.addEventListener("click", function(event) {
    event.preventDefault();
    const newPassword = ForgotPassword_NewPassword.value;
    const confirmPassword = ForgotPassword_ConfirmPassword.value;
    let temp = "";
    ForgotPassword_Error.textContent = "";

    if (newPassword !== confirmPassword) {
        ForgotPassword_Error.textContent = "Passwords do not match. Please try again.";
        return; 
    }
    
    const passwordRegex = /^[A-Za-z\d_.]{8,}$/;
    if (!passwordRegex.test(newPassword)) {
        temp = "Invalid password. Must be at least 8 characters using letters, numbers, dots, or underscores.";
        ForgotPassword_Error.textContent = temp;
        return;
    } 

    const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
    const savedUsers = JSON.parse(localStorage.getItem('allUsers')) || [];

    if (currentUser && savedUsers.length > 0) {
        const userIndex = savedUsers.findIndex(user => user.Username === currentUser.Username);
        
        if (userIndex !== -1) {
            savedUsers[userIndex].Password = newPassword; 
            localStorage.setItem('allUsers', JSON.stringify(savedUsers));
            
            // Print a visual success confirmation to the screen
            ForgotPassword_Error.innerHTML = '<span class="text-success">Password updated successfully! <a href="index.html">Go to Login</a></span>';
            
            // Hide input sections after 10 seconds to finish up clean
            setTimeout(resetFormFields, 10000);
        }
    } else {
        ForgotPassword_Error.textContent = "Session error. Please verify your email again.";
    }
});

function resetFormFields() {
    // FIX: Hide the parent container again
    passwordFieldsContainer.classList.add("d-none");
    
    // Bring the initial check button back
    ForgotPassword_Button.classList.remove("d-none");
    
    ForgotPassword_Email.value = "";
    ForgotPassword_NewPassword.value = "";
    ForgotPassword_ConfirmPassword.value = "";
    ForgotPassword_Error.textContent = "";
    sessionStorage.removeItem('currentUser');
}