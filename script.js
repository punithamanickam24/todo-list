function addtask() {
    var input=document.getElementById("todoinput")
    var task=input.value;
    if(task===""){
        alert("please enter a task");
        return;
    }
    //create a new html element
    var taskdiv=document.createElement("div");
    var tasktext=document.createElement("text");
    var checkbox=document.createElement("input");
    tasktext.textContent=task;
    checkbox.type="checkbox";
    //checkbox event
    checkbox.onchange=function () {
        if(checkbox.checked===true){
            tasktext.style.textDecoration="line-through";
        }
        else{ 
            tasktext.style.textDecoration="none";
        }
        
    };
    //create a cancel button
    var cancelbtn=document.createElement("button");
    cancelbtn.textContent="X";
     //cancel button event
    cancelbtn.onclick=function  () {
        taskdiv.remove();
        
    };
    //add elements inside div
    taskdiv.appendChild(checkbox);
    taskdiv.appendChild(tasktext);
    taskdiv.appendChild(cancelbtn);
    document.getElementById("tasklist").appendChild(taskdiv);
    input.value="";
}