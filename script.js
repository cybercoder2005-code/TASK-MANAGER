const taskInput = document.querySelector(".task-input");
const addTaskBtn = document.querySelector(".task-add");
const taskList = document.querySelector(".task-list");

let tasks = JSON.parse(localStorage.getItem("taskStorage")) || [];

function storeTasks(){
    localStorage.setItem("taskStorage", JSON.stringify(tasks));
}

function drawTasks(){
    taskList.innerHTML = "";

    tasks.forEach((item, i)=>{

        const li = document.createElement("li");
        li.className = "task-item";

        const check = document.createElement("input");
        check.type = "checkbox";
        check.checked = item.done;

        const text = document.createElement("span");
        text.textContent = item.name;

        if(item.done){
            text.classList.add("finished");
        }

        const removeBtn = document.createElement("button");
        removeBtn.textContent = "Remove";

        check.addEventListener("change", ()=>{
            item.done = check.checked;
            storeTasks();
            drawTasks();
        });

        text.addEventListener("dblclick", ()=>{
            const updated = prompt("Update task", item.name);
            if(updated){
                item.name = updated.trim();
                storeTasks();
                drawTasks();
            }
        });

        removeBtn.addEventListener("click", ()=>{
            tasks.splice(i,1);
            storeTasks();
            drawTasks();
        });

        li.append(check,text,removeBtn);
        taskList.appendChild(li);

    });
}

function insertTask(){

    const value = taskInput.value.trim();

    if(value === "") return;

    tasks.push({
        name:value,
        done:false
    });

    taskInput.value="";
    storeTasks();
    drawTasks();
}

addTaskBtn.addEventListener("click", insertTask);

taskInput.addEventListener("keypress",(e)=>{
    if(e.key==="Enter"){
        insertTask();
    }
});

drawTasks();