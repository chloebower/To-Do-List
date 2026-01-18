const button = document.querySelector("#addBtn");
const input = document.querySelector("#myInput")
const list = document.querySelector("#myUL");
const noTasks = document.querySelector("#noTasks");
const tasks = [];

button.addEventListener("click", function(){
    const li = document.createElement("li");
    li.textContent = input.value;
    list.appendChild(li);
    tasks.push(input.value);
    input.value = "";
    console.log(tasks);

    if (tasks.length != 0) {
        noTasks.remove();
    }
});

if (tasks.length == 0){
    noTasks.innerHTML = "No tasks";
} 