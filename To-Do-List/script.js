const button = document.querySelector("#addBtn");
const input = document.querySelector("#myInput")
const list = document.querySelector("#myUL");

button.addEventListener("click", function(){
    const li = document.createElement("li");
    li.textContent = input.value;
    list.appendChild(li);
    input.value = "";
});