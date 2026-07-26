// add the task object to an array that holds all task and loads the saved tasks

let tasks = [];

const savedTasks = localStorage.getItem("tasks");
if (savedTasks) {
  tasks = JSON.parse(savedTasks);

}

// dynamically update the task list each time a new task is added or a satus is updated
let taskName = document.getElementById("task");
let addTaskBtn = document.getElementById("addBtn");
  // addTaskBtn.addEventListener("click", function() {
  //   newTask = taskName.value;
  //   addBtn(newTask)
  //   renderBtn();
  //   itemInput.value = ""; 
  // });
let category = document.getElementById("category");
let deadline = document.getElementById("deadline");
let status = document.getElementById("status");
let taskListElement = document.getElementById("taskList");
let filterStatus = document.getElementById
("filterStatus");

// function addBtn(task) {
//   taskList.push(task);
// }

// use an array to store each task as an object


// write functions to add, update, check, and filter 

function addBtn() {
  const newTask = {
    taskName: taskName.value,
    category: category.value,
    deadline: deadline.value,
    status: status.value,
  };

  tasks.push(newTask);
  saveTasks();
  renderTask();
}


  

function renderTask() {
  checkOverdue();
  taskListElement.innerHTML = "";

  const visibleTasks = filterTasks(filterStatus.value);

  visibleTasks.forEach((task) => {
    const index = tasks.indexOf(task);
    const li = document.createElement("li");

    const statusSelect = document.createElement("select");
   
    ["not_started", "in_progress", "completed", "overdue"].forEach(option => {
     const opt = document.createElement("option");
    opt.value = option;
    opt.textContent = option;
    if (task.status === option) opt.selected = true;
    statusSelect.appendChild(opt);
    });

    statusSelect.addEventListener("change", function() {
      updateStatus(index, statusSelect.value);
    });

    li.textContent = `${task.taskName} | ${task.category} | ${task.deadline} | ${task.status}`;
    li.appendChild(statusSelect);
    taskListElement.appendChild(li);
})
}
// function taskList() {

//   //console.log(task);
// }

function updateStatus(index, newStatus) {
  tasks[index].status = newStatus;
  saveTasks();
  renderTask();
}

function checkOverdue(currentDate) {
  const today = new Date();

  tasks.forEach(task => {
    if (task.status !== "completed" && new Date(task.deadline) < today) {
      task.status = "overdue";
    }
  });
}

function filterTasks(status) {
 
  if (status === "all") return tasks;
  return tasks.filter(task => task.status === status);
}

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Event listers after everything above is declared
addTaskBtn.addEventListener("click", function(event) {
    event.preventDefault();

    addBtn();

    taskName.value = "";
    category.value = "";
    deadline.value = "";
    status.value = "not_started";
  });

filterStatus.addEventListener("change", renderTask);

// console.log(task)

renderTask();

