//Task1
const chatInput = document.getElementById("chat-input");
const chatMessages = document.getElementById("chat-messages");

chatInput.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {

        if (chatInput.value.trim() !== "") {
            const li = document.createElement("li");
            li.textContent = chatInput.value;

            chatMessages.appendChild(li);

            chatInput.value = "";
        }

    }
});

//TASK-2
//PART A

const alertBtn = document.getElementById("alert-btn");
const alertMsg = document.getElementById("alert-msg");

alertBtn.addEventListener("click", function () {

    alertMsg.style.display = "block";

    setTimeout(function () {
        alertMsg.style.display = "none";
    }, 3000);

});
//PART B
const startBtn = document.getElementById("start-btn");
const stopBtn = document.getElementById("stop-btn");
const counterDisplay = document.getElementById("counter-display");

let count = 0;
let timerId;

startBtn.addEventListener("click", function () {

    clearInterval(timerId);

    timerId = setInterval(function () {

        count++;
        counterDisplay.textContent = count;

    }, 1000);

});

stopBtn.addEventListener("click", function () {

    clearInterval(timerId);

});

//TASK-3
const nameInput = document.getElementById("name-input");
const saveBtn = document.getElementById("save-btn");
const greetingName = document.getElementById("greeting-name");

// On page load

const savedName = localStorage.getItem("savedName");

if (savedName) {
    greetingName.textContent = savedName;
}

// Save name

saveBtn.addEventListener("click", function () {

    const name = nameInput.value;

    localStorage.setItem("savedName", name);

    greetingName.textContent = name;

});

//PART-4
const delegationList = document.getElementById("delegation-list");

delegationList.addEventListener("click", function (e) {

    if (e.target.tagName === "LI") {

        e.target.classList.toggle("completed");

    }

});
