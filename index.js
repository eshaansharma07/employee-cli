if (process.env.PORT) {
  const express = require("express");
  const app = express();

  app.get("/", (req, res) => {
    res.send("Employee CLI App is running successfully 🚀");
  });

  app.listen(process.env.PORT, () => {
    console.log("Server running");
  });

  return;
}

if (process.env.RENDER) {
  console.log("Employee CLI App is running successfully 🚀");
  console.log("This is a CLI-based Node.js project deployed for demo.");
  process.exit(0);
}

const prompt = require("prompt-sync")();
const fs = require("fs");

let employees = [];

// Load data from JSON
function loadEmployees() {
  if (fs.existsSync("employees.json")) {
    const data = fs.readFileSync("employees.json");
    employees = JSON.parse(data);
  }
}

// Save data to JSON
function saveEmployees() {
  fs.writeFileSync("employees.json", JSON.stringify(employees, null, 2));
}

// CREATE
function addEmployee() {
  const id = prompt("Enter ID: ");
  const name = prompt("Enter Name: ");
  const role = prompt("Enter Role: ");

  if (!id || !name || !role) {
    console.log("Invalid input!");
    return;
  }

  employees.push({ id, name, role });
  saveEmployees();
  console.log("Employee added successfully!");
}

// READ
function viewEmployees() {
  console.log("\nEmployee List:");
  employees.forEach(emp => {
    console.log(`ID: ${emp.id}, Name: ${emp.name}, Role: ${emp.role}`);
  });
}

// UPDATE
function updateEmployee() {
  const id = prompt("Enter ID to update: ");

  const emp = employees.find(e => e.id === id);

  if (!emp) {
    console.log("Employee not found!");
    return;
  }

  emp.name = prompt("Enter new name: ");
  emp.role = prompt("Enter new role: ");

  saveEmployees();
  console.log("Employee updated!");
}

// DELETE
function deleteEmployee() {
  const id = prompt("Enter ID to delete: ");
  employees = employees.filter(e => e.id !== id);
  saveEmployees();
  console.log("Employee deleted!");
}

// CLI Menu
function menu() {
  loadEmployees();

  while (true) {
    console.log("\n1. Add Employee");
    console.log("2. View Employees");
    console.log("3. Update Employee");
    console.log("4. Delete Employee");
    console.log("5. Exit");

    const choice = prompt("Choose option: ");

    switch (choice) {
      case "1":
        addEmployee();
        break;
      case "2":
        viewEmployees();
        break;
      case "3":
        updateEmployee();
        break;
      case "4":
        deleteEmployee();
        break;
      case "5":
        return;
      default:
        console.log("Invalid choice!");
    }
  }
}

menu();
