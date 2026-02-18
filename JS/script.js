function onlyCharcter()
{
    let name = document.getElementById("Name");
    let task = document.getElementById("Task");
    name.value = name.value.replace(/[^a-zA-Z ]/g,'');
    task.value = task.value.replace(/[^a-zA-Z ]/g,'');
}
//checbox and radio button inabled or disabled
function isCheck(name)
{
    let item = document.getElementsByName(name);
    for(let i =0;i<item.length;i++)
    {
        if(item[i].checked)
        {
            return true;
        }
    }
        return false;
}

//button inable
function btnInabled()
{
    let name = document.getElementById("Name").value;
    let task = document.getElementById("Task").value;
    let description = document.getElementById("Description").value;
    let assi_date = document.getElementById("Assi_date").value;
    let priority = document.getElementById("Priority").value;
    let Deadline = isCheck("deadline");
    let status = isCheck("Status");

    if(name!="" && task!="" && description!="" && assi_date!=""
        && priority!="" && Deadline && status
    )
    {
        document.getElementById("add").disabled = false;
        document.getElementById("add").style.boxShadow = "0px 0px 5px 2px black";
    }
    else
    {
        document.getElementById("add").disabled = true;
        document.getElementById("add").style.boxShadow = "0px 0px 0px 0px";
        document.getElementById("add").innerText = "Add Task";
    }
}

function btnContantHide()
{
    document.getElementById("Name").value = "";
    document.getElementById("Task").value = "";
    document.getElementById("Description").value = "";
    document.getElementById("Assi_date").value = "";
    document.getElementById("Priority").value = "";
    document.querySelectorAll('[name = "deadline"]').forEach(item =>{
        item.checked = false;
    });
    document.querySelectorAll('[name = "Status"]').forEach(item => {
        item.checked = false;
    });
}

// radio button and checkbox value gate 

function getValue(name)
{
    let item = document.getElementsByName(name);
    for(let i =0;i<item.length;i++)
    {
        if(item[i].checked)
        {
            return item[i].value;
        }
    }
        return "";
}

 function showContant()
 {
    document.getElementById("table").style.display = "block";

    let name = document.getElementById("Name").value;
    let task = document.getElementById("Task").value;
    let description = document.getElementById("Description").value;
    let assi_date = document.getElementById("Assi_date").value;
    let priority = document.getElementById("Priority").value;
    let Deadline = getValue("deadline");
    let status = getValue("Status");
    let table = document.getElementById("tableBody");
    let row = table.insertRow(-1);
    row.insertCell(0).innerHTML = name;
    row.insertCell(1).innerHTML = task;
    row.insertCell(2).innerHTML = description;
    row.insertCell(3).innerHTML = assi_date;
    row.insertCell(4).innerHTML = priority;
    row.insertCell(5).innerHTML = Deadline;
    row.insertCell(6).innerHTML = status;
    let row7 = row.insertCell(7);
    row7.innerHTML =`<button onclick = "editRow(this)">Edit</button>`; 
    row7.style.backgroundColor = "red";
    row7.style.color = "white";
    let row8 = row.insertCell(8);
    row8.innerHTML = `<button onclick = "deleteRow(this)">Delete</button>`;
    row8.style.backgroundColor = "green";
    row8.style.color = "white";
    row.insertCell(9).innerHTML = `<input type="checkBox" name="check" onclick = "colorChange(this)"/>`;

    document.getElementById("add").disabled = true;
    document.getElementById("add").style.boxShadow = "0px 0px 0px 0px";
    document.getElementById("add").innerText = "Add Task";
 }

 //Edit the Row
 function editRow(btn)
 {
    let row = btn.parentNode.parentNode;

    document.getElementById("Name").value = row.cells[0].innerHTML;
    document.getElementById("Task").value = row.cells[1].innerHTML;
    document.getElementById("Description").value = row.cells[2].innerHTML;
    document.getElementById("Assi_date").value = row.cells[3].innerHTML;
    document.getElementById("Priority").value = row.cells[4].innerHTML;

//for radio button
    let deadlineValue = row.cells[5].innerHTML;
    let deadlineRadio = document.getElementsByName("deadline");
    for(let i = 0;i < deadlineRadio.length;i++)
    {
        deadlineRadio[i].checked = (deadlineRadio[i].value == deadlineValue);
    }

//for checkboxes
    let statusValue = row.cells[6].innerHTML;
    let statusCheck = document.getElementsByName("Status");
    for(let i = 0;i < statusCheck.length;i++)
    {
        statusCheck[i].checked = (statusCheck[i].value == statusValue);
    }

    document.getElementById("add").disabled = false;
    document.getElementById("add").style.boxShadow = "0px 0px 5px 2px black";
     //button inner text change
    document.getElementById("add").innerText = "Update Task";

    row.remove();
 }

 //delete the Row
 function deleteRow(btn)
 {
    let row = btn.parentNode.parentNode;
    row.remove();
 }

//change the rows color
function colorChange(check)
{
    let checkbtn = check.closest("tr");
    if(check.checked)
    {
        checkbtn.style.backgroundColor = "pink";
    }
    else
    {
        checkbtn.style.backgroundColor = "rgb(216, 214, 214)";
    }
}

