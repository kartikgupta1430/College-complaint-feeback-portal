let complaints = JSON.parse(localStorage.getItem("complaints")) || [];

function save(){
 localStorage.setItem("complaints", JSON.stringify(complaints));
}

function resolveComplaint(id){
 const c = complaints.find(x=>x.id===id);
 const fb = document.getElementById("fb"+id).value;

 c.feedback = fb;
 c.status = "Resolved";

 save();
 displayAdmin();
}

function displayAdmin(){
 const list = document.getElementById("adminList");
 list.innerHTML="";

 complaints.forEach(c=>{
  const div = document.createElement("div");
  div.className="card "+(c.status==="Resolved"?"resolved":"");

  div.innerHTML=`
  <b>${c.name}</b> (${c.enroll})<br>
  Department: ${c.faculty}<br>
  Semester: ${c.type}<br>
  Complaint Category: ${c.complaintCategory}<br>
  Complaint: ${c.complaint}<br>
  Status: ${c.status}<br>
  <input id="fb${c.id}" placeholder="Feedback">
  <button onclick="resolveComplaint(${c.id})">Resolve</button>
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

displayAdmin();