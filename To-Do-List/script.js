const button = document.querySelector("#addBtn");
const input = document.querySelector("#myInput")
const list = document.querySelector("#myUL");
const noTasks = document.querySelector("#noTasks");

//function to grab and display input date
function inputData() {
    //check if user has input a value
    if (input.value.trim().length === 0) {
        //display an alert if no value is entered
        alert("No task entered");
        //remove any white space from input box
        input.value = "";
        //reselect the input box
        input.focus();
    } else {
        //create an <li> to display the task
        const li = document.createElement("li");
        //assign the input data to the <li>
        li.textContent = input.value;
        //add the task to the end of the list
        list.appendChild(li);

        //create delete button as a <span>
        const deleteButton = document.createElement("span");
        //display an X to act as the delete button
        deleteButton.innerText = "X";
        //add the delete button to the end of the list
        li.appendChild(deleteButton);

        //clear input
        input.value = "";
        //save to local storage
        saveData();
    }
}

//add task with add button
button.addEventListener("click", function(){
    inputData();
});

//add task with enter key
myInput.addEventListener('keydown', function(event) {
    //check if key pressed is enter
    if (event.key === 'Enter') {
        inputData();
    }   
});

//listen for a click inside the list
list.addEventListener("click", function(e){
    //check if the clicked element is an <li>
    if(e.target.tagName === "LI"){
        //toggle the "checked" class on the clicked item to mark task as completed/uncompleted
        e.target.classList.toggle("checked");
        //save the updated task state to local storage
        saveData();
    
    //check if the clicked element is a <span> (delete button)
    } else if(e.target.tagName === "SPAN"){
        //target parent <li> that contains this <span>
        const li = e.target.parentElement;
        //add the "removing" class to trigger css animation
        li.classList.add("removing");

        //delay removal to allow animation to finish
        setTimeout(() => {
            //remove the task from the DOM
            li.remove();
            //save the updated task list after deletion
            saveData();
        }, 300); //match animation time in css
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

//display all tasks saved to local storage
showTasks();