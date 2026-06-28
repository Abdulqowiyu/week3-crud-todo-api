const express = require("express");
require("dotenv").config();

const app = express();

app.use(express.json());

// Custom middleware
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url} - ${new Date()}`);
  next();
});

let todos = [
  {
    id: 1,
    task: "Learn Node.js",
    completed: false,
  },
  {
    id: 2,
    task: "Build API",
    completed: true,
  },
];

// GET all todos
app.get("/todos", (req, res) => {
  res.json(todos);
});

// GET single todo
app.get("/todos/:id", (req, res) => {
  const id = parseInt(req.params.id);

  const todo = todos.find((t) => t.id === id);

  if (!todo) {
    return res.status(404).json({
      message: "Todo not found",
    });
  }

  res.json(todo);
});

// GET active todos
app.get("/todos/active", (req, res) => {
  const activeTodos = todos.filter(
    (todo) => todo.completed === false
  );

  res.json(activeTodos);
});

// CREATE todo
app.post("/todos", (req, res) => {
  const { task, completed } = req.body;

  if (!task) {
    return res.status(400).json({
      message: "Task field is required",
    });
  }

  const newTodo = {
    id: todos.length + 1,
    task,
    completed: completed || false,
  };

  todos.push(newTodo);

  res.status(201).json({
    message: "Todo created",
    todo: newTodo,
  });
});

// UPDATE todo
app.put("/todos/:id", (req, res) => {
  const id = parseInt(req.params.id);

  const todo = todos.find((t) => t.id === id);

  if (!todo) {
    return res.status(404).json({
      message: "Todo not found",
    });
  }

  const { task, completed } = req.body;

  if (task !== undefined) {
    todo.task = task;
  }

  if (completed !== undefined) {
    todo.completed = completed;
  }

  res.json({
    message: "Todo updated",
    todo,
  });
});

// DELETE todo
app.delete("/todos/:id", (req, res) => {
  const id = parseInt(req.params.id);

  const index = todos.findIndex((t) => t.id === id);

  if (index === -1) {
    return res.status(404).json({
      message: "Todo not found",
    });
  }

  todos.splice(index, 1);

  res.json({
    message: "Todo deleted",
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});