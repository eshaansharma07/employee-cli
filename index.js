const express = require("express");
const fs = require("fs");
const app = express();

app.use(express.json());
app.use(express.static("public"));

// GET all employees
app.get("/employees", (req, res) => {
    const data = JSON.parse(fs.readFileSync("employees.json"));
    res.json(data);
});

// ADD employee
app.post("/addEmployee", (req, res) => {
    const { name, role, salary } = req.body;

    let employees = JSON.parse(fs.readFileSync("employees.json"));

    employees.push({
        id: Date.now(),
        name,
        role,
        salary
    });

    fs.writeFileSync("employees.json", JSON.stringify(employees, null, 2));

    res.json({ message: "Employee Added" });
});

// DELETE employee
app.delete("/employee/:id", (req, res) => {

    let employees = JSON.parse(fs.readFileSync("employees.json"));

    employees = employees.filter(emp => emp.id != req.params.id);

    fs.writeFileSync("employees.json", JSON.stringify(employees, null, 2));

    res.json({ message: "Deleted" });
});

app.listen(3000, () => {
    console.log("Server running");
});
