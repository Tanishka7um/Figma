var form = document.getElementById("regForm");
var table = document.getElementById("table");
var msg = document.getElementById("msg");


var students = JSON.parse(localStorage.getItem("students")) || [];

function showStudents() {
  
  while (table.rows.length > 1) {
    table.deleteRow(1);
  }

  for (var i = 0; i < students.length; i++) {
    var row = table.insertRow();
    row.insertCell(0).innerText = students[i].name;
    row.insertCell(1).innerText = students[i].email;
    row.insertCell(2).innerText = students[i].phone;
    row.insertCell(3).innerText = students[i].event;
  }
}

form.addEventListener("submit", function (e) {
  e.preventDefault();

  var name = document.getElementById("name").value;
  var email = document.getElementById("email").value;
  var phone = document.getElementById("phone").value;
  var event = document.getElementById("event").value;

  if (phone.length != 10 || isNaN(phone)) {
    msg.style.color = "red";
    msg.innerText = "Enter a valid 10 digit phone number";
    return;
  }

  students.push({ name: name, email: email, phone: phone, event: event });
  localStorage.setItem("students", JSON.stringify(students));

  msg.style.color = "green";
  msg.innerText = "Registration successful!";
  form.reset();
  showStudents();
});

showStudents();