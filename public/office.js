//  This is For Office Only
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
        let officetaskData = JSON.parse(localStorage.getItem("officetasks")) ?? [];

        officetaskData.push({
            'officetask': text
        });

        console.log(officetaskData);

        localStorage.setItem("officetasks", JSON.stringify(officetaskData));
        displayData();
        
        // LocalStorage Ends Here
         inputTask.value = '';
     } else {
         alert("Please Enter Task..!");
     }

 });

//  Display officetasks 
 let displayData = () =>{
    let officetaskData = JSON.parse(localStorage.getItem("officetasks")) ?? [];
    let finalTask = '';
    
    officetaskData.forEach((el,i) => {
        finalTask += `<li class="my_list">
        <div class="my_div" id="textDiv">
            ${el.officetask}</div>
           <button class="btn btn-outline-secondary my_btn" onclick="editTask(${i})">Edit</button> 
            <button class="btn btn-outline-secondary my_btn" onclick="deleteTask(${i})">Delete</button>
    </li>`;
    });

    taskList.innerHTML = finalTask;
 }

 // Edit Task 
let editTask = (i) => {
    let officetaskData = JSON.parse(localStorage.getItem("officetasks")) ?? [];

    // Assuming you have an input field with the id "editInputTask" in your HTML
    const newText = prompt("Edit Task:", officetaskData[i].officetask);
    // let newText = my_div(officetaskData[i].task);

    if (newText !== null) {
        officetaskData[i].officetask = newText;
        localStorage.setItem("officetasks", JSON.stringify(officetaskData));
        displayData();
    }
}

 let deleteTask = (i) =>{
    let officetaskData = JSON.parse(localStorage.getItem("officetasks")) ?? [];
    officetaskData.splice(i,1);
    alert(`Task No. ${i} is Deleted.`);
    
    localStorage.setItem("officetasks", JSON.stringify(officetaskData));
    displayData();

 }

 displayData();