console.log("script.js is running");
const menuToggle=document.querySelector(".menu-toggle");
const nav=document.querySelector("nav");
menuToggle.addEventListener("click",function(){
    nav.classList.toggle("open");
});

