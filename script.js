
// Select elements
const input = document.getElementById("todo-input");
const addBtn = document.getElementById("add-task-btn");
const todoList = document.getElementById("todo-list");

// Function to add a new task
function addTask() {
  const taskText = input.value.trim();

  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }

  // Create <li> (task item)
  const li = document.createElement("li");

  // Create task text
  const span = document.createElement("span");
  span.textContent = taskText;

  // Click on text = mark complete
  span.addEventListener("click", () => {
    li.classList.toggle("completed");
  });

  // Create delete button 
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "✖";
  deleteBtn.addEventListener("click", () => {
    li.remove();
  });

  // Add text + delete button inside <li>
  li.appendChild(span);
  li.appendChild(deleteBtn);

  // Add <li> to the list
  todoList.appendChild(li);

  // Clear input box
  input.value = "";
}

// Add task with button click
addBtn.addEventListener("click", addTask);

// Add task with Enter key
input.addEventListener("keypress", (event) => {
  if (event.key === "Enter") {
    addTask();
  }
});
