// ================= RAILWAY DEPLOYMENT MODE =================
if (process.env.PORT) {
  const express = require("express");
  const app = express();

  const PORT = process.env.PORT || 3000;

  app.get("/", (req, res) => {
    res.send(`
      <html>
      <head>
        <title>Employee CLI Management System</title>
        <style>
          body {
            font-family: Arial;
            text-align: center;
            background: #0f172a;
            color: white;
            padding-top: 100px;
          }
          h1 {
            color: #38bdf8;
          }
          .box {
            background: #1e293b;
            padding: 30px;
            border-radius: 10px;
            width: 60%;
            margin: auto;
            box-shadow: 0 0 10px rgba(0,0,0,0.5);
          }
          .tag {
            color: #22c55e;
            font-weight: bold;
          }
        </style>
      </head>
      <body>
        <div class="box">
          <h1>🚀 Employee Management CLI System</h1>
          <p>A Node.js based Command Line Application for managing employee records efficiently.</p>
          <p class="tag">Live Cloud Deployment Successful ✅</p>
          <hr>
          <p><strong>Features:</strong></p>
          <p>✔ Add Employee</p>
          <p>✔ View Employee Records</p>
          <p>✔ Delete Employee</p>
          <p>✔ JSON-based Local Storage</p>
          <p>✔ Cloud Hosted using Railway</p>
          <hr>
          <p><strong>Tech Stack:</strong></p>
          <p>Node.js | Express.js | File System (fs) | GitHub | Railway</p>
          <br>
          <p>Developed by <strong>Eshaan Sharma</strong></p>
        </div>
      </body>
      </html>
    `);
  });

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });

  return;
}

// ================= CLI MODE =================
const prompt = require("prompt-sync")();
const fs = require("fs");

let employees = [];

// Load employees from JSON
function loadEmployees() {
  if (fs.existsSync("employees.json")) {
    const data = fs.readFileSync("employees.json");
    employees = JSON.parse(data);
  }
}

// Save employees to JSON
function saveEmployees() {
  fs.writeFileSync("employees.json", JSON.stringify(employees, null, 2));
}

// Add employee
function addEmployee() {
  const name = prompt("Enter employee name: ");
  const id = prompt("Enter employee ID: ");
  const department = prompt("Enter department: ");

  employees.push({ name, id, department });
  saveEmployees();

  console.log("Employee added successfully!");
}

// View employees
function viewEmployees() {
  console.log("\nEmployee List:");
  console.log(employees);
}

// Delete employee
function deleteEmployee() {
  const id = prompt("Enter employee ID to delete: ");
  employees = employees.filter(emp => emp.id !== id);
  saveEmployees();
  console.log("Employee deleted successfully!");
}

// Menu
function menu() {
  loadEmployees();

  while (true) {
    console.log("\n1. Add Employee");
    console.log("2. View Employees");
    console.log("3. Delete Employee");
    console.log("4. Exit");

    const choice = prompt("Enter your choice: ");

    if (choice == 1) addEmployee();
    else if (choice == 2) viewEmployees();
    else if (choice == 3) deleteEmployee();
    else if (choice == 4) break;
    else console.log("Invalid choice");
  }
}

menu();
