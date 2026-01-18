const button = document.querySelector("#addBtn");
const input = document.querySelector("#myInput")
const list = document.querySelector("#myUL");
const noTasks = document.querySelector("#noTasks");
const clearButton = document.querySelector("#clearTasks");
//create tasks array
const tasks = [];

function deleteTask() {
    console.log("del");
}

function completeTask() {
    console.log("complete");
    const div = this.parentElement;
    tasks.completed = true;
    console.log(tasks);
}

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
    const deleteButton = document.createElement("button");
    deleteButton.innerText = "X";
    deleteButton.addEventListener("click", deleteTask);
    li.appendChild(deleteButton);

    //display complete button
    const completeButton = document.createElement("button");
    completeButton.innerText = "✓";
    completeButton.addEventListener("click", completeTask);
    li.appendChild(completeButton);

    //push to array
    tasks.push(taskObject);
    //clear input
    input.value = "";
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

