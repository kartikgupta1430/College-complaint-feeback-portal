// Define predefined username and password
const users = {
    "Jaid": "Jaid123",
    "sion": "sion123",
    "Bhakti": "Bhakti789",
    "Yash": "Yash123"
};

function login(event) {
    event.preventDefault();  // Prevent form submission

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    // Check if entered credentials match predefined credentials
    if (users[username] && users[username] === password) {
        // Store username in sessionStorage
        sessionStorage.setItem("username", username);

        // Redirect to welcome page
        window.location.href = "admin.html";  // Change this to your target page
    } else {    
        alert("Invalid username or password");
    }
}
