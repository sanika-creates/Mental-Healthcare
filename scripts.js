// scripts.js

// Login form validation and submission
document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('login-form');
    
    if (loginForm) {
        loginForm.addEventListener('submit', function(event) {
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            
            if (!name || !email || !password) {
                alert('Please fill out all fields.');
                event.preventDefault(); // Prevent form submission
            } else {
                alert('Login successful!');
                // You can add further code here to handle the form submission
            }
        });
    }
});

// scripts.js

// Feedback form submission
document.addEventListener('DOMContentLoaded', function() {
    const feedbackForm = document.getElementById('feedback-form');
    
    if (feedbackForm) {
        feedbackForm.addEventListener('submit', function(event) {
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;
            
            if (!name || !email || !message) {
                alert('Please fill out all fields.');
                event.preventDefault(); // Prevent form submission
            } else {
                alert('Thank you for your feedback!');
                // You can add further code here to handle the form submission
            }
        });
    }
});

