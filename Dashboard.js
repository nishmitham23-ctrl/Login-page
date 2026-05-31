const welcomeMessage = document.getElementById("welcomeMessage");
const booktable = document.getElementById("booktable");
const form = document.getElementById("addBookForm");
const submit = document.getElementById("submit_button");
const myModal = document.getElementById("addBookModal");
const starElements = document.querySelectorAll('#starRatingControl i');
const ratingInput = document.getElementById('rating');

const currentUserData = JSON.parse(sessionStorage.getItem('currentUser'));

// Authentication Check with SweetAlert
if (currentUserData) {
    const firstName = currentUserData.FirstName || '';
    const lastName = currentUserData.LastName || '';
    welcomeMessage.textContent = `Welcome to Televital, ${firstName} ${lastName}!`.trim();
    
    // Only fetch and display books if the user is verified
    displayBooks();
} else {
    // SweetAlert replaces standard alert
    Swal.fire({
        icon: 'error',
        title: 'Access Denied',
        text: 'Please log in to view the dashboard.',
        confirmButtonColor: '#0d6efd'
    }).then(() => {
        // Redirect happens AFTER user clicks 'OK'
        window.location.href = "index.html";
    });
}

function displayBooks() {
    // Added fallback `{}` in case localStorage is completely empty
    const storedBooks = JSON.parse(localStorage.getItem('bookobj')) || {};

    if (storedBooks[currentUserData.Username]) {
        const matcheduser = storedBooks[currentUserData.Username];
        
        const tableHTML = matcheduser.map(book => `
            <tr>
                <td>${book.SlNo}</td>
                <td class="fw-bold">${book.BookName}</td>
                <td>${book.Author}</td>
                <td>$${book.Cost}</td>
                <td><span class="badge bg-secondary">${book.Type}</span></td>
                <td>${generateStars(book.Rating)}</td> 
            </tr>
        `).join('');

        booktable.innerHTML = tableHTML;
    } else {
        booktable.innerHTML = `<tr><td colspan="6" class="text-center text-muted">No books available. Add one above!</td></tr>`;
    }
}

// Star Rating Logic
starElements.forEach(star => {
    star.addEventListener('click', function() {
        const value = this.getAttribute('data-value');
        ratingInput.value = value;
        updateFormStars(value);
    });
});

function updateFormStars(ratingValue) {
    starElements.forEach(star => {
        if (star.getAttribute('data-value') <= ratingValue) {
            star.classList.remove('bi-star', 'star-empty');
            star.classList.add('bi-star-fill', 'star-filled');
        } else {
            star.classList.remove('bi-star-fill', 'star-filled');
            star.classList.add('bi-star', 'star-empty');
        }
    });
}

function generateStars(ratingValue) {
    let starsHTML = "";
    const numericRating = parseInt(ratingValue) || 0;
    
    for (let i = 1; i <= 5; i++) {
        if (i <= numericRating) {
            starsHTML += '<i class="bi bi-star-fill star-filled"></i>';
        } else {
            starsHTML += '<i class="bi bi-star star-empty"></i>';
        }
    }
    return starsHTML;
}

// Submit Handling
submit.addEventListener("click", function (event) {
    event.preventDefault();
    
    const newBook = {
        SlNo: document.getElementById("slNo").value.trim(),
        BookName: document.getElementById("bookName").value.trim(),
        Author: document.getElementById("author").value.trim(),
        Cost: document.getElementById("cost").value.trim(),
        Type: document.getElementById("type").value,
        Rating: document.getElementById("rating").value
    };

    const storedBooks = JSON.parse(localStorage.getItem('bookobj')) || {};
    
    if (!storedBooks[currentUserData.Username]) {
        storedBooks[currentUserData.Username] = [];
    }
    
    storedBooks[currentUserData.Username].push(newBook);
    localStorage.setItem('bookobj', JSON.stringify(storedBooks));
    
    displayBooks();
    document.getElementById("addBookForm").reset();
    updateFormStars(0);

    // SweetAlert Success Notification
    Swal.fire({
        icon: 'success',
        title: 'Book Added!',
        text: `${newBook.BookName} was added to your list.`,
        timer: 2000,
        showConfirmButton: false
    });
});