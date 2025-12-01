const express = require("express");
const app = express();

app.use(express.json());

// Base de données interne (en mémoire)
let tasks = [];
let nextId = 1;

// Route test
app.get("/", (req, res) => {
  res.send("API TP7 Running");
});

// 1. Lister toutes les tâches
app.get("/api/tasks", (req, res) => {
  res.json(tasks);
});

// 2. Ajouter une nouvelle tâche
app.post("/api/tasks", (req, res) => {
  const { title, completed } = req.body;

  if (!title) {
    return res.status(400).json({ error: "Le champ 'title' est obligatoire." });
  }

  const newTask = {
    id: nextId++,
    title,
    completed: completed || false
  };

  tasks.push(newTask);

  res.status(201).json(newTask);
});

// 3. Modifier une tâche
app.put("/api/tasks/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const task = tasks.find(t => t.id === id);

  if (!task) {
    return res.status(404).json({ error: "Tâche non trouvée." });
  }

  const { title, completed } = req.body;

  if (title !== undefined) task.title = title;
  if (completed !== undefined) task.completed = completed;

  res.json(task);
});

// 4. Supprimer une tâche
app.delete("/api/tasks/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = tasks.findIndex(t => t.id === id);

  if (index === -1) {
    return res.status(404).json({ error: "Tâche non trouvée." });
  }

  tasks.splice(index, 1);

  res.json({ message: "Tâche supprimée." });
});

// Lancement du serveur
app.listen(3000, () => {
  console.log("Serveur démarré sur http://localhost:3000");
});
