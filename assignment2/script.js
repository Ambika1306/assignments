//task-1
let button=document.getElementById("theme-btn");
let body=document.body;
button.addEventListener("click",function(){
    body.classList.toggle("dark-mode")
});

let box=document.getElementById("hover-box");
box.addEventListener("mouseenter",function(){
    box.classList.add("highlight");
    box.style.backgroundColor="red"
})
box.addEventListener("mouseleave",function(){
    box.classList.remove("highlight")
    box.style.backgroundColor="transparent"
});


//task-2
let btn=document.getElementById("swap-btn");
let img=document.getElementById("profile-pic");
btn.addEventListener("click",function(){
    img.src="https://static.vecteezy.com/system/resources/thumbnails/020/765/399/small/default-profile-account-unknown-icon-black-silhouette-free-vector.jpg"
    img.alt="New Image"
})


let disable=document.getElementById("disable-btn");
disable.addEventListener("click",function(){
    disable.disabled="true"
})
//task-3
let itemlist=document.getElementById("item-list");
let addbtn=document.getElementById("add-item-btn");
addbtn.addEventListener("click",function(){
    let newlist=document.createElement("li")
    newlist.textContent ="New Dynamically Added Item"
    itemlist.appendChild(newlist);
})