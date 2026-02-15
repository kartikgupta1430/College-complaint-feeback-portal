let complaints = JSON.parse(localStorage.getItem("complaints")) || [];

function save(){
 localStorage.setItem("complaints", JSON.stringify(complaints));
}

function addComplaint(){
 const obj = {
  id: Date.now(),
  name: document.getElementById("name").value,
  mobile: document.getElementById("mobile").value,
  enroll: document.getElementById("enroll").value,
  faculty: document.getElementById("faculty").value,
  type: document.getElementById("type").value,
  complaintCategory: document.getElementById("Complaint Category").value,
  complaint: document.getElementById("complaint").value,
  feedback:"",
  status:"Pending"
 };

 complaints.push(obj);
 save();
 display();
}

function deleteComplaint(id){
 complaints = complaints.filter(c=>c.id!==id);
 save();
 display();
}

function okFeedback(id){
 deleteComplaint(id);
}

function display(){
 const list = document.getElementById("list");
 list.innerHTML="";

 complaints.forEach(c=>{
  const div = document.createElement("div");
  div.className = "card " + (c.status==="Resolved"?"resolved":"");

  div.innerHTML=`
  <b>${c.name}</b> (${c.enroll})<br>
  Department: ${c.faculty}<br>
  Semester: ${c.type}<br>
  Complaint Category: ${c.complaintCategory}<br>
  Complaint: ${c.complaint}<br>
  Status: ${c.status}<br>
  ${c.feedback? "Feedback: "+c.feedback+"<br>":""}
  <button onclick="deleteComplaint(${c.id})">Delete</button>
  ${c.status==="Resolved" ? `<button onclick="okFeedback(${c.id})">OK</button>`:""}
  `;

  list.appendChild(div);
 });

 updateStats();
}

function updateStats(){
 total.innerText = complaints.length;
 resolved.innerText = complaints.filter(c=>c.status==="Resolved").length;
 pending.innerText = complaints.filter(c=>c.status==="Pending").length;
}

display();