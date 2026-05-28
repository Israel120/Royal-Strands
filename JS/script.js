const openBtn = document.querySelector(".openTime");
const closeBtn = document.querySelector(".closeTime");

function updateTime(){

const counting = new Date();

let hours = counting.getHours();
let minutes = counting.getMinutes();
let seconds = counting.getSeconds();
const count = `${hours}:${minutes}:${seconds}`
openBtn.innerHTML = count;


}
setInterval(updateTime, 1000);


function workDays(){
    // current time now 
const timeNow = new Date();

const closeingTime = new Date(2026, 4, 30, 17, 0,0);

const different = closeingTime -timeNow;

if(different <= 0){

    closeBtn.innerHTML = "closed";
    return;


}
const days = Math.floor(different /(1000 * 60 * 60 * 24));
    
const hours = Math.floor(
    (different % (1000 * 60 * 60* 24)) /
(1000 * 60 * 60)
);
const minutes  = Math.floor((different % (1000* 60 * 60)) /
(1000 * 60)
);
const seconds = Math.floor((different % (1000 * 60))/ 1000);

closeBtn.innerHTML = `${days}d:${hours}h:${minutes}m:${seconds}s`


} 
setInterval(workDays, 1000);












// let countdown = "10";
// function decreaseTime(){
//     closeBtn.innerHTML = countdown;
//     countdown  --;

//     if(countdown < 0){
//         clearInterval(stopCountdown)
//         closeBtn.innerHTML = "closed";
//     }

// }

//  const stopCountdown = setInterval(decreaseTime, 1000);


