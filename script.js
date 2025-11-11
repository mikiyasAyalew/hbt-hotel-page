"use strict";

let touchModals = document.querySelectorAll(".showModals");
let modal = document.querySelector(".overLaied");
let overlay = document.querySelector(".overlay");
let closeModal = function () {
  modal.classList.add("hidden");
  overlay.classList.add("hidden");
}
let openModal = function () {
  modal.classList.remove("hidden");
  overlay.classList.remove("hidden");
}
for(let i=0;i<touchModals.length;i++){
  touchModals[i].addEventListener("click",openModal);
}
overlay.addEventListener("click",closeModal);
modal.addEventListener("click",closeModal);
document.addEventListener("keydown",function(e){
  if(e.key==="Escape" && !modal.classList.contains("hidden")){
    closeModal();
  }
});
document.querySelector("form").addEventListener("submit", function(e) {
  e.preventDefault(); // stops the page reload
  alert("Form submitted!");
});
let contactBtn = document.getElementById("contactBtn");
let contact = document.getElementById("contact");
contactBtn.addEventListener("mouseenter", function() {
  contact.style.display = "block";
});
contactBtn.addEventListener("mouseleave", function() {
  contact.style.display = "none";
});
const wanawSection = document.querySelector(".wanaw");
const sidePic = document.querySelector(".sidePic");

window.addEventListener("scroll", function() {
  const sectionTop = wanawSection.getBoundingClientRect().top;
  const screenHeight = window.innerHeight;
  
  if (sectionTop < screenHeight - 100) { // when almost in view
    wanawSection.classList.add("visible");
  }
});

// const closeModal = function () {
//   modal.classList.remove("hidden");
// }
// touchModals.addEventListener("click", function () {
//   modal.classList.remove("hidden");
// });
// for (let i=0; i< touchModals.length; i++){
//     touchModals[i].addEventListener("click", closeModal);
// }

// for (let i = 0; i < touchModals.length; i++) {
//   touchModals[i].addEventListener("click", function () {
//     modal.classList.toggle("hidden");
//     console.log("Button clicked!");
//   });
// }

// overlay.addEventListener("click", function () {
//   overlay.classList.add("hidden");
// });
