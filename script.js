
function addTask() {
    let task = document.getElementById("taskInput").value;

    if(task === "") {
        alert("Please enter a task!");
        return;
    }

    let li = document.createElement("li");
    li.textContent = task + " ";

    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.onclick = function() {
        li.remove();
    };

    li.appendChild(deleteBtn);

    document.getElementById("taskList").appendChild(li);

    document.getElementById("taskInput").value = "";
}

function showMotivation() {

    let messages = [
        "Study now, shine later!",
        "You are building your future today!",
        "Consistency is your superpower!",
        "Small steps daily = Big success!"
    ];

    let random = Math.floor(Math.random() * messages.length);

    document.getElementById("motivationText").textContent = messages[random];
}
        if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("sw.js");
}