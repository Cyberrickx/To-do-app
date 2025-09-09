// Constants
const userInput = document.getElementById("text");
const addBtn = document.getElementById("add");
const taskCont = document.getElementById("tasks");


// Get Task
function getNewTask() {
  let text = userInput.value;
  return text;
}

function addNewtask() {
  // Add New Task
  let newTask = getNewTask();
  taskCont.innerHTML +=
    "<div class='task'><p>" +
    newTask +
    "</p><button class='remove'>x</button></div>";

  // Clear
  userInput.value = "";
}


// Event Listeners
taskCont.addEventListener("click", function (e) {
  console.log(e);
  if (e.target.classList.contains("remove")) {
    e.target.parentElement.remove();
  }
});

addBtn.addEventListener("click", function () {
  addNewtask();
});

userInput.addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    addNewtask();
  }
});
