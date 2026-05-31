const signupForm = document.getElementById("signupForm");
const Signup_firstName=document.getElementById("Signup_firstName");
const Signup_lastName=document.getElementById("Signup_lastName");
const Signup_email=document.getElementById("Signup_email");
const Signup_password=document.getElementById("Signup_password");
const Signup_confirmPassword=document.getElementById("Signup_confirmPassword");
const Signup_gender=document.getElementById("Signup_gender");
const Signup_dob=document.getElementById("Signup_dob");
const Signup_button=document.getElementById("Signup_button");

// Listen for the form submission
signupForm.addEventListener("submit", function(event) {
    // Prevent the default browser page reload
    event.preventDefault();

    // Trim whitespace to prevent users from just typing spaces
    const firstName = Signup_firstName.value.trim();
    const lastName = Signup_lastName.value.trim();
    const email = Signup_email.value;
    const password = Signup_password.value;
    const confirmPassword = Signup_confirmPassword.value;
    const gender = Signup_gender.value;
    const dob = Signup_dob.value;

    // --- VALIDATION RULES ---

    // 1. First Name and Last Name Validation (No special characters or numbers)
    const nameRegex = /^[A-Za-z\s\-]{2,}$/;
    if (!nameRegex.test(firstName)) {
        Swal.fire({
            icon:'error',
            title:'Invalid First Name',
            text:'First name must be at least 2 characters long and contain only letters.'
        }).then(()=>{
            Signup_firstName.focus();
        });
        return;   
        }

    const nameRegex1 = /^[A-Za-z\s\-]{1,}$/;
    if (!nameRegex1.test(lastName)) {
        // Note: Your regex says {1,} (at least 1 char), but text says 2. You may want to update the regex to {2,} later!
        Swal.fire({
            icon: 'error',
            title: 'Invalid Last Name',
            text: 'Last name must be at least 2 characters long and contain only letters.'
        }).then(() => {
            Signup_lastName.focus();
        });
        return;
    }

    // 2. Email Validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        Swal.fire({
            icon: 'warning',
            title: 'Invalid Email',
            text: 'Please enter a valid email address.'
        }).then(() => {
            Signup_email.focus();
        });
        return;
    }

    // 3. Password Strength Validation
    const passwordRegex = /^[A-Za-z\d_.]{8,}$/;
    if (!passwordRegex.test(password)) {
        Swal.fire({
            icon: 'warning',
            title: 'Weak Password',
            text: 'Password must be at least 8 characters.'
        }).then(() => {
            Signup_password.focus();
        });
        return;
    }

    // 4. Confirm Password Match
    if (password !== confirmPassword) {
        Swal.fire({
            icon: 'error',
            title: 'Password Mismatch',
            text: 'Passwords do not match. Please re-enter.'
        }).then(() => {
            Signup_confirmPassword.focus();
        });
        return;
    }

    // 5. Gender Selection Validation
    if (!gender) {
        Swal.fire({
            icon: 'warning',
            title: 'Required Field',
            text: 'Please select your gender.'
        }).then(() => {
            Signup_gender.focus();
        });
        return;
    }

    // 6. Date of Birth Validation (Cannot select a future date)
    if (!dob) {
        Swal.fire({
            icon: 'warning',
            title: 'Required Field',
            text: 'Please select your date of birth.'
        }).then(() => {
            Signup_dob.focus();
        });
        return;
    }
    
    const selectedDate = new Date(dob);
    const today = new Date();
    // Zero out times for an accurate calendar date comparison
    today.setHours(0,0,0,0); 

    if (selectedDate > today) {
        Swal.fire({
            icon: 'error',
            title: 'Invalid Date',
            text: 'Date of Birth cannot be in the future.'
        }).then(() => {
            Signup_dob.focus();
        });
        return;
    }

    // --- SUCCESS ---
    // 1. Get the existing users array from localStorage, OR default to an empty array [] if it's the first user
    const existingUsers = JSON.parse(localStorage.getItem('allUsers')) || [];

    // 2. Check if email already exists FIRST
    const emailExists = existingUsers.find(user => user.Username === email);

    if (emailExists) {
        Swal.fire({
            icon: 'error',
            title: 'Email Taken',
            text: 'This email already exists. Please log in or use a different email.'
        }).then(() => {
            Signup_email.focus();
        });
        return; 
    }

    // 3. If email is unique, build the userData object
    const userData = {
        Username: email,
        Password: password, // In a production app, never send plain text passwords
        FirstName: firstName,
        LastName: lastName,
        DOB: dob,
        Gender: gender
    };

    console.log("Validation passed! Submitting data:", userData);

    // 4. Add the new user data into the array
    existingUsers.push(userData);

    // 5. Save the updated array back to localStorage
    localStorage.setItem('allUsers', JSON.stringify(existingUsers));
    console.log("All saved users:", existingUsers);

    // 6. Show final Success message
    Swal.fire({
        icon: 'success',
        title: 'Welcome!',
        text: `Success! Account created for ${firstName}.`,
        confirmButtonText: 'Awesome!'
    }).then((result) => {
        if (result.isConfirmed) {
        window.location.href = 'index.html';
        }
    });    
        
   // 4. Read it back just to verify (optional, for debugging)
    console.log("All saved users:", savedUsers);
   
    // Clear the form fields
    signupForm.reset();
});
