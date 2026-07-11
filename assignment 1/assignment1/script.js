//task-1
let heading = document.getElementById("main-heading");
console.log(heading.textContent);
let paragraph = document.getElementById("sub-text");
console.log(paragraph.textContent);
let colors = document.querySelectorAll("#count")
console.log(colors.length);
//task-2
let para=document.getElementById("message");
para.innerHTML="HELLO FROM DOM";
let info=document.getElementById("info");
info.innerHTML="This Information Will Be Updaetd By Dom Manupulation";
//task-3
let box =document.getElementById("color-box");
box.style.color="red";
let highlight =document.getElementById("highlight");
highlight.style.backgroundColor="pink";
let text=document.getElementById("text-size");
text.style.fontSize="30px";


