// ===== GET USERS =====
function getUsers(){
 return JSON.parse(localStorage.getItem("students")) || [];
}

// ===== SAVE USERS =====
function saveUsers(users){
 localStorage.setItem("students", JSON.stringify(users));
}

// ===== REGISTER =====
function register(e){
 e.preventDefault();

 const name = document.getElementById("name").value;
 const username = document.getElementById("username").value;
 const mobile = document.getElementById("mobile").value;
 const password = document.getElementById("password").value;

 let users = getUsers();

 if(users.find(u => u.username === username)){
   alert("Username already exists");
   return;
 }

 const newUser = {
   id: Date.now(),
   name,
   username,
   mobile,
   password
 };

 users.push(newUser);
 saveUsers(users);

 alert("Registration Successful!");
 window.location.href = "login.html";
}

// ===== LOGIN =====
function login(e){
 e.preventDefault();

 const username = document.getElementById("username").value;
 const password = document.getElementById("password").value;

 let users = getUsers();

 const user = users.find(u => u.username === username && u.password === password);

 if(!user){
   alert("Invalid credentials");
   return;
 }

 localStorage.setItem("loggedInUser", JSON.stringify(user));
 alert("Login Successful!");
 window.location.href = "student.html";
}

// ===== LOGOUT =====
function logout(){
 localStorage.removeItem("loggedInUser");
 window.location.href = "login.html";
}

// ===== CHECK LOGIN ON DASHBOARD =====
window.onload = function(){
 const welcome = document.getElementById("welcome");

 if(welcome){
   const user = JSON.parse(localStorage.getItem("loggedInUser"));

   if(!user){
     window.location.href = "login.html";
     return;
   }

   welcome.innerText = "Welcome " + user.name;
 }
}