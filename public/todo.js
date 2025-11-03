//  This is for Home Only
 // Get Current Date
 const dt = document.getElementById("dt");
 const d = new Date();
 const day = d.getDate();
 const month = d.getMonth()+1;
 const year = d.getFullYear();
 dt.textContent = (`Today Is : ${day}/${month}/${year}`); 

 const inputTask = document.getElementById("inputTask");
 const addTask = document.getElementById("addTask");
 const taskList = document.querySelector('#taskDiv ul');

 // Add Task 
 addTask.addEventListener("click", function(){
     const text = inputTask.value;

     if(text.trim() !== ''){
        //  Task Input in LocalStorage
        let taskData = JSON.parse(localStorage.getItem("tasks")) ?? [];

        taskData.push({
            'task': text
        });

        console.log(taskData);

        localStorage.setItem("tasks", JSON.stringify(taskData));
        displayData();
        
        // LocalStorage Ends Here
         inputTask.value = '';
     } else {
         alert("Please Enter Task..!");
     }

 });

//  Display Tasks 
 let displayData = () =>{
    let taskData = JSON.parse(localStorage.getItem("tasks")) ?? [];
    let finalTask = '';
    
    taskData.forEach((el,i) => {
        finalTask += `<li class="my_list">
        <div class="my_div" id="textDiv">
            ${el.task}</div>
           <button class="btn btn-outline-secondary my_btn" onclick="editTask(${i})">Edit</button> 
            <button class="btn btn-outline-secondary my_btn" onclick="deleteTask(${i})">Delete</button>
    </li>`;
    });

    taskList.innerHTML = finalTask;
 }

 // Edit Task 
let editTask = (i) => {
    let taskData = JSON.parse(localStorage.getItem("tasks")) ?? [];

    // Assuming you have an input field with the id "editInputTask" in your HTML
    const newText = prompt("Edit Task:", taskData[i].task);
    // let newText = my_div(taskData[i].task);

    if (newText !== null) {
        taskData[i].task = newText;
        localStorage.setItem("tasks", JSON.stringify(taskData));
        displayData();
    }
}

 let deleteTask = (i) =>{
    let taskData = JSON.parse(localStorage.getItem("tasks")) ?? [];
    taskData.splice(i,1);
    alert(`Task No. ${i} is Deleted.`);
    
    localStorage.setItem("tasks", JSON.stringify(taskData));
    displayData();

 }

 displayData();