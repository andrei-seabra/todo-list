const taskList = document.querySelector("#tasks");

const taskNameInput = document.querySelector("#taskName");
const addBtn = document.querySelector("#addBtn");

addBtn.addEventListener("click", function() {
    if (!taskNameInput.value) return;

    const taskItem = document.createElement("li");
    taskItem.classList.add("taskItem");
    taskList.appendChild(taskItem);

    taskItem.textContent = taskNameInput.value;

    const delBtn = document.createElement("button");
    delBtn.classList.add("delBtn");
    taskItem.appendChild(delBtn);

    delBtn.addEventListener("click", function() {
        taskItem.remove()
    })

    const btnIcon = document.createElement("i");
    btnIcon.classList.add("fa-trash-can");
    btnIcon.classList.add("fa-regular");
    delBtn.appendChild(btnIcon);

    taskNameInput.value = "";
})