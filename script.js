document.addEventListener("DOMContentLoaded", () => {
  const taskInput = document.getElementById("task-input");

  const dueDate = document.getElementById("due-date");

  const dueTime = document.getElementById("due-time");

  const priority = document.getElementById("priority");

  const addBtn = document.getElementById("add-btn");

  const filters = document.getElementById("filters");

  const taskList = document.getElementById("task-list");

  const taskCounter = document.getElementById("task-counter");

  const themeToggle = document.getElementById('theme-toggle');

  
  //add event listern to the add button

  addBtn.addEventListener("click", function() {
    //we read what the user typed in the box
    const taskText =taskInput.value.trim();

    if(taskText === ""){
      alert("Please enter a task");
      return;
    }

    //Create a new list item to add the task
    const li = document.createElement("li");

    //this adds the classlist .task-item found in css
    li.classList.add("task-item")

    //this will create a div to style the list item
    const taskInfo = document.createElement("div");

    //this will add the classlist .task-info found in css
    taskInfo.classList.add("task-info");

    //creating a checkbox

    const checkbox = document.createElement.apply("input");

    checkbox.type = "checkbox";
    checkbox.classList.add("task-checkbox");

    //this will create another div to style the div of the li text
    const taskTexDiv = document.createElement("div");

    //this will add the classlist .task-text found in css
    taskTexDiv.classList.add("task-text");

    //this will render the text div on the broswer
    taskTexDiv.textContent = taskText;

    //this will append the taskinfo div to the tasktext div

    taskInfo.appendChild(taskTexDiv)

    //creating a delete button

    const taskActions = document.createElement("div");

    taskActions.classList.add("task-actions")

    const deleteBtn = document.createElement("button")

    deleteBtn.classList.add("delete-btn")

    deleteBtn.textContent = "🗑️"


    deleteBtn.addEventListener("click", function() {
      taskList.removeChild(li);
    });

    taskActions.appendChild(deleteBtn);
    li.appendChild(taskInfo);
    li.appendChild(taskActions);
    taskList.appendChild(li);



    

    //this will clear the input field
    taskInput.value = "";
  })
});
