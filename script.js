document.addEventListener("DOMContentLoaded", () => {
  const taskInput = document.getElementById("task-input");
  const dueDate = document.getElementById("due-date");
  const dueTime = document.getElementById("due-time");
  const priority = document.getElementById("priority");
  const addBtn = document.getElementById("add-btn");
  const filters = document.getElementById("filters");
  const taskList = document.getElementById("task-list");
  const taskCounter = document.getElementById("task-counter");

  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

  addBtn.addEventListener("click", addTask);

  function addTask() {
    const text = taskInput.value.trim();
    const date = dueDate.value;
    const time = dueTime ? dueTime.value : "";
    const priorityLevel = priority.value;

    if (text === "") {
      alert("Please enter a task");
      return;
    }

    const newTask = {
      id: Date.now(),
      text,
      date,
      time,
      priority: priorityLevel,
      completed: false,
    };

    tasks.push(newTask);
    saveAndRender();

    taskInput.value = "";
    dueDate.value = "";
    if (dueTime) dueTime.value = "";
    priority.value = "low";
  }

  function saveAndRender() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
    renderTasks();
  }

  function renderTasks(filter = "all") {
    taskList.innerHTML = "";

    let filteredTasks = tasks;
    if (filter === "active") filteredTasks = tasks.filter((t) => !t.completed);
    if (filter === "completed") filteredTasks = tasks.filter((t) => t.completed);

    filteredTasks.forEach((task) => {
      const li = document.createElement("li");
      li.className = "task-item";
      if (task.completed) li.classList.add("completed");

      li.innerHTML = `
        <input type="checkbox" class="task-check" ${
          task.completed ? "checked" : ""
        } data-id="${task.id}">
        <div class="task-info">
          <p class="task-text">${task.text}</p>
          <small class="task-meta">
            ${task.date ? `📅 ${task.date}` : ""}
            ${task.time ? `⏰ ${task.time}` : ""}
            ${task.duration ? `• ⏳ ${task.duration} min` : ""}
            ${task.priority ? `• ⚡ ${task.priority}` : ""}
          </small>
        </div>
        <div class="task-actions">
          <button class="edit-btn" data-id="${task.id}">✏️</button>
          <button class="delete-btn" data-id="${task.id}">🗑️</button>
        </div>
      `;

      taskList.appendChild(li);
    });
  }

  // ✅ Checkbox toggle
  taskList.addEventListener("change", (e) => {
    if (e.target.classList.contains("task-check")) {
      const id = Number(e.target.dataset.id);
      const task = tasks.find((t) => t.id === id);
      task.completed = e.target.checked;
      saveAndRender();
    }
  });

  // ✅ Filters
  filters.addEventListener("click", (e) => {
    if (!e.target.matches("button")) return;

    document
      .querySelectorAll("#filters button")
      .forEach((btn) => btn.classList.remove("active"));

    e.target.classList.add("active");

    const filterType = e.target.dataset.filter;
    renderTasks(filterType);
  });

  // ✅ Initial render
  renderTasks();
});
