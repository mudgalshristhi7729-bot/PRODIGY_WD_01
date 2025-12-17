const navbar = document.getElementById("navbar");
const links = document.querySelectorAll(".menu a");
const sections = document.querySelectorAll("section");
const hamburger = document.getElementById("hamburger");
const menu = document.getElementById("menu");

// Change navbar style on scroll
window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 80);
    highlightActive();
});

// Highlight active link while scrolling
function highlightActive(){
    let scrollPos = window.scrollY + 200;
    
    sections.forEach(sec => {
        if(scrollPos >= sec.offsetTop && scrollPos < sec.offsetTop + sec.offsetHeight){
            links.forEach(a => a.classList.remove("active"));
            document.querySelector(`.menu a[href="#${sec.id}"]`).classList.add("active");
        }
    });
}

// Mobile Hamburger Menu Toggle
hamburger.onclick = () => {
    menu.classList.toggle("show");
}


