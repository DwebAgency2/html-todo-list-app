document.addEventListener("DOMContentLoaded", () => {
  const taskInput = document.getElementById("task-input");

  const dueDateInput = document.getElementById("due-date");

  const dueTimeInput = document.getElementById("due-time");

  const prioritySelect = document.getElementById("priority");

  const addBtn = document.getElementById("add-btn");

  const filterButtons = document.querySelectorAll("#filters button");

  const taskList = document.getElementById("task-list");

  const taskCounter = document.getElementById("task-counter");

  const themeToggle = document.getElementById("theme-toggle");

  function createTaskElement(
    taskText,
    metaText,
    completed = false,
    priority = "low"
  ) {
    const li = document.createElement("li");
    li.classList.add("task-item", priority);
    if (completed) li.classList.add("completed");

    const checkBox = document.createElement("input");
    checkBox.type = "checkbox";
    checkBox.classList.add("task-check");
    checkBox.checked = completed;

    const taskInfo = document.createElement("div");
    taskInfo.classList.add("task-info");

    const taskTextEl = document.createElement("p");
    taskTextEl.classList.add("task-text");
    taskTextEl.textContent = taskText;

    const taskMeta = document.createElement("p");
    taskMeta.classList.add("task-meta");
    taskMeta.textContent = metaText; // use the string you passed from Add button

    const actions = document.createElement("div");
    actions.classList.add("task-actions");

    const editBtn = document.createElement("button");
    editBtn.classList.add("edit-btn");
    editBtn.textContent = "✏️";

    const deleteBtn = document.createElement("button");
    deleteBtn.classList.add("delete-btn");
    deleteBtn.textContent = "🗑️";

    actions.appendChild(editBtn);
    actions.appendChild(deleteBtn);

    taskInfo.appendChild(taskTextEl);
    taskInfo.appendChild(taskMeta);

    li.appendChild(checkBox);
    li.appendChild(taskInfo);
    li.appendChild(actions);
    taskList.appendChild(li);

    // 🧩 Event listeners
    checkBox.addEventListener("change", () => {
      li.classList.toggle("completed");
      saveTasks();
      updateTaskCounter();
    });

    deleteBtn.addEventListener("click", () => {
      li.remove();
      saveTasks();
      updateTaskCounter();
    });

    editBtn.addEventListener("click", () => {
      // Prevent multiple edit forms
      if (li.querySelector(".edit-form")) return;

      // Hide current text and meta
      taskTextEl.style.display = "none";
      taskMeta.style.display = "none";

      // Create form container
      const form = document.createElement("div");
      form.classList.add("edit-form");
      form.style.display = "flex";
      form.style.flexDirection = "column";
      form.style.gap = "6px";
      form.style.marginTop = "6px";

      // Text input
      const textInput = document.createElement("input");
      textInput.type = "text";
      textInput.value = taskTextEl.textContent;
      textInput.style.padding = "6px";

      textInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") saveBtn.click();
      });
      dateInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") saveBtn.click();
      });
      timeInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") saveBtn.click();
      });
      prioritySelect.addEventListener("keydown", (e) => {
        if (e.key === "Enter") saveBtn.click();
      });

      textInput.focus();
      textInput.select();

      // Due date input
      const dateInput = document.createElement("input");
      dateInput.type = "date";
      dateInput.value =
        taskMeta.textContent.match(/Due: (\S+)/)?.[1] === "No"
          ? ""
          : taskMeta.textContent.match(/Due: (\S+)/)?.[1];

      // Due time input
      const timeInput = document.createElement("input");
      timeInput.type = "time";
      timeInput.value = taskMeta.textContent.match(/at (\S+)/)?.[1] || "";

      // Priority select
      const prioritySelect = document.createElement("select");
      ["low", "medium", "high"].forEach((p) => {
        const option = document.createElement("option");
        option.value = p;
        option.textContent = p.charAt(0).toUpperCase() + p.slice(1);
        if (li.classList.contains(p)) option.selected = true;
        prioritySelect.appendChild(option);
      });

      // Save button
      const saveBtn = document.createElement("button");
      saveBtn.textContent = "Save";
      saveBtn.style.padding = "6px";
      saveBtn.style.cursor = "pointer";
      saveBtn.style.backgroundColor = "#2563EB";
      saveBtn.style.color = "#fff";
      saveBtn.style.border = "none";
      saveBtn.style.borderRadius = "6px";

      form.append(textInput, dateInput, timeInput, prioritySelect, saveBtn);
      li.appendChild(form);

      saveBtn.addEventListener("click", () => {
        // Update task text
        taskTextEl.textContent =
          textInput.value.trim() || taskTextEl.textContent;

        // Remove old priority and add new
        li.classList.remove("low", "medium", "high");
        li.classList.add(prioritySelect.value);

        // Update meta text
        const newDate = dateInput.value || "No date";
        const newTime = timeInput.value ? `at ${timeInput.value}` : "";
        taskMeta.textContent = `Due: ${newDate} ${newTime} • Priority: ${prioritySelect.value}`;

        // Remove form and show text again
        form.remove();
        taskTextEl.style.display = "block";
        taskMeta.style.display = "block";

        saveTasks();
      });
    });
  }

  //add event listern to the add button

  addBtn.addEventListener("click", function () {
    //we read what the user typed in the box
    const taskText = taskInput.value.trim();

    const dueDate = dueDateInput.value;

    const dueTime = dueTimeInput.value;

    const priority = prioritySelect.value;

    if (taskText === "") {
      alert("Please enter a task");
      return;
    }

    const metaText = `Due: ${dueDate || "No date"} ${
      dueTime ? `at ${dueTime}` : ""
    } • Priority: ${priority}`;
    createTaskElement(taskText, metaText, false, priority);

    saveTasks();
    updateTaskCounter();

    //this will clear the input field
    taskInput.value = "";
    dueDateInput.value = "";
    dueTimeInput.value = "";
    prioritySelect.value = "low";
  });

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      filterButtons.forEach((btn) => btn.classList.remove("active"));

      button.classList.add("active");

      const filterType = button.getAttribute("data-filter");

      filterTasks(filterType);
    });
  });

  function filterTasks(type) {
    const task = document.querySelectorAll(".task-item");

    task.forEach((task) => {
      const isCompleted = task.classList.contains("completed");

      // show/hide tasks based on the active filter
      if (type === "all") {
        task.style.display = "flex";
      } else if (type === "active" && isCompleted) {
        task.style.display = "none";
      } else if (type === "completed" && !isCompleted) {
        task.style.display = "none";
      } else {
        task.style.display = "flex";
      }
    });
  }

  function updateTaskCounter() {
    const tasks = document.querySelectorAll(".task-item");
    const activeTasks = document.querySelectorAll(".task-item:not(.completed)");
    taskCounter.textContent = `You have ${activeTasks.length} task${
      activeTasks.length !== 1 ? "s" : ""
    } left`;
  }

  function saveTasks() {
    const tasks = [];
    document.querySelectorAll(".task-item").forEach((task) => {
      const text = task.querySelector(".task-text").textContent;
      const meta = task.querySelector(".task-meta").textContent;
      const completed = task.classList.contains("completed");
      const priority = task.classList.contains("low")
        ? "low"
        : task.classList.contains("medium")
        ? "medium"
        : "high";

      tasks.push({ text, meta, completed, priority });
    });

    localStorage.setItem("tasks", JSON.stringify(tasks));
  }

  function loadTasks() {
    const saved = JSON.parse(localStorage.getItem("tasks")) || [];
    saved.forEach((task) =>
      createTaskElement(task.text, task.meta, task.completed, task.priority)
    );
    updateTaskCounter();
  }

  loadTasks();

  // 🌗 Theme Toggle Logic
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-theme");

    const isDark = document.body.classList.contains("dark-theme");
    themeToggle.textContent = isDark ? "🌞" : "🌙";

    // Save user preference
    localStorage.setItem("theme", isDark ? "dark" : "light");
  });

  // 🧩 Load Theme Preference on Startup
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "dark") {
    document.body.classList.add("dark-theme");
    themeToggle.textContent = "🌞";
  } else {
    document.body.classList.remove("dark-theme");
    themeToggle.textContent = "🌙";
  }
});
