# Ex08 Event Registration Web Application
## Date:09.12.26

## AIM:
To design, develop and deploy a web application for event registration using Figma UI tool.

## UI DESIGN TOOL:
Figma

## DESIGN STEPS:

### Step 1:
Use frames to represent screens or sections.

### Step 2:
Add column grids for consistent spacing and alignment.

### Step 3:
Insert shapes, text, buttons, and icons.

### Step 4:
Use Auto Layout for flexible, responsive design.

### Step 5:
Define color, text, and effect styles globally for consistency.

### Step 6:
Name layers logically and group related elements.

### Step 6:
Link frames to show navigation or interactions.

### Step 7:
Select the specific frame while generating code using Anima plugin.

## CODE:
```
script.html
<html>
<head>
  <title>Event Registration</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>

  <h1>Celenza</h1>

  <div class="box">
    <h2>Register Here</h2>
    <form id="regForm">
      <label>Name</label>
      <input type="text" id="name" required>

      <label>Email</label>
      <input type="email" id="email" required>

      <label>Phone</label>
      <input type="text" id="phone" maxlength="10" required>

      <label>Event</label>
      <select id="event">
        <option>Coding Contest</option>
        <option>Web Design</option>
        <option>Quiz</option>
        <option>Robo Race</option>
      </select>

      <button type="submit">Register</button>
    </form>
    <p id="msg"></p>
  </div>

  <div class="box">
    <h2>Registered Students</h2>
    <table id="table">
      <tr>
        <th>Name</th>
        <th>Email</th>
        <th>Phone</th>
        <th>Event</th>
      </tr>
    </table>
  </div>

  <script src="script.js"></script>
</body>
</html>

script.css
body {
  font-family: Arial, sans-serif;
  background-color: white;
  margin: 0;
  padding: 20px;
}

h1 {
  text-align: center;
  color: black;
}

.box {
  background: white;
  width: 400px;
  margin: 20px auto;
  padding: 20px;
  border: 1px solid whitesmoke;
}

label {
  display: block;
  margin-top: 10px;
}

input, select {
  width: 100%;
  padding: 6px;
  margin-top: 4px;
}

button {
  margin-top: 15px;
  padding: 8px 20px;
  background-color: blue;
  color: white;
  border: none;
  cursor: pointer;
}

button:hover {
  background-color: lightblue;
}

table {
  width: 100%;
  border-collapse: collapse;
}

th, td {
  border: 1px solid grey;
  padding: 6px;
  text-align: left;
}

#msg {
  color: greenyellow;
}

script.js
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
```

## OUTPUT:

![alt text](image.png)

## RESULT:
The program to design, develop and deploy a web application for event registration using Figma UI tool is completed successfully.
