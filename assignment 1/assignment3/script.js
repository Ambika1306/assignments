//task-1
let form= document.getElementById("user-form")
let displayname=document.getElementById("display-name");
form.addEventListener("submit",function(e){
e.preventDefault();
let val=document.getElementById("username-input").value
displayname.textContent=val;
})

//TASK-2
let button=document.querySelectorAll(".delete-btn")
button.forEach(function(button){
    button.addEventListener("click",function(e){
        let listItem=e.target.parentElement;
        listItem.remove();
    })
})

//task-3
let div=document.getElementById("container-box");
console.log(div.children.length);
let btn=document.getElementById("color-parent-btn");
btn.addEventListener("click",function(e){
    let parent=e.target.parentElement;
    parent.style.backgroundColor="lightblue"
})