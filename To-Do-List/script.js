const button = document.querySelector("#addBtn");
const input = document.querySelector("#myInput")
const list = document.querySelector("#myUL");
const noTasks = document.querySelector("#noTasks");
const clearButton = document.querySelector("#clearTasks");

//create tasks array
const tasks = [];

//create add task function
button.addEventListener("click", function(){

    const taskObject = {
        id: tasks.length,
        taskName: input.value,
        completed: false
    };

    //display tasks
    const li = document.createElement("li");
    li.textContent = taskObject.taskName;
    list.appendChild(li);

    //display delete button
    const deleteButton = document.createElement("span");
    deleteButton.innerText = "X";
    li.appendChild(deleteButton);

    //push to array
    tasks.push(taskObject);
    //clear input
    input.value = "";
    //save to local storage
    saveData();
    console.log(tasks);

    //remove no tasks div
    if (tasks.length != 0) {
        noTasks.remove();
    }
});

clearButton.addEventListener("click", function(){
    tasks.splice(0, tasks.length);
})

//check and display if there are no tasks
if (tasks.length == 0){
    noTasks.innerHTML = "No tasks";
} else if (tasks.length != 0) {
        noTasks.remove();
    }

list.addEventListener("click", function(e){
    if(e.target.tagName === "LI"){
        e.target.classList.toggle("checked");
        saveData();
    } else if(e.target.tagName === "SPAN"){
        e.target.parentElement.remove();
        saveData();
    }
}, false);

//function to save data to local storage
function saveData(){
    localStorage.setItem("data", list.innerHTML);
}

//function to retrieve data from local storage
function showTasks(){
    list.innerHTML = localStorage.getItem("data");
}

showTasks();