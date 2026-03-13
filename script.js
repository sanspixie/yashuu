function answer(type){

localStorage.setItem("dayType",type);

window.location.href="page2.html";

}

window.onload=function(){

let message=document.getElementById("message");

let day=localStorage.getItem("dayType");

if(day=="amazing"){
message.innerText="Yay! I'm so happy your day was amazing 💖";
}

else if(day=="okay"){
message.innerText="An okay day is still good. I'm proud of you 🌸";
}

else if(day=="bad"){
message.innerText="Aww I'm sending you extra hugs today 🥺💗";
}

}

function hug(){
document.getElementById("hugText").innerText="Sending the biggest virtual hug 🤗💞";
}