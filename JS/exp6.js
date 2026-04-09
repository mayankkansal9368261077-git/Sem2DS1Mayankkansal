let heading=document.getElementById("head");
let paragraph=document.getElementById("para");
let input=document.getElementById("input");
let size=16;

document.getElementById("headbtn").addEventListener("click",function(){
    if(input.value !="")
        document.heading.innerHTML=input.value;
});

document.getElementById("colorbtn").onclick=function(){
        document.body.style.backgroundColor="red";
};

document.getElementById("sizebtn").addEventListener("click",function(){
    paragraph.style.fontSize=size+" px";
        size+=4;
});

