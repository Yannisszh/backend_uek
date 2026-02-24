const express = req("express")
const port = 3000;
const app = express();

const task = [
    {id:"1", name: "Task1", erstell_datum:(Date.now) },
    {id:"2", name: "Task2", erstell_datum:(Date.now) },
    {id:"3", name: "Task3", erstell_datum:(Date.now) },
    {id:"4", name: "Task4", erstell_datum:(Date.now) },
    {id:"5", name: "Task5", erstell_datum:(Date.now) },
]

app.get("/tasks",(req,res) => {
    res.send(task)
});

app.post("/tasks",(req,res) => {
    res.send("Create a new Task")
});

app.get("/tasks{id}", (req,res) => {
    res.send("These are your Tasks")
});

app.put("/tasks{id}", (req,res) =>{
    res.send("Here you can change your Tasks")
})

app.delete("/tasks{id}", (req,res) => {
    res.send("Here you can delete your Tasks")
})

// Login //

app.post("/login", (req,res) => {
    res.send("Login here")
})

app.get("/verify", (req,res) => {
    res.send("You have to verify")
})

app.delete("/delete", (req,res) => {
    res.send("Logout here")
})