// Mobile menu
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");
const navItems = document.querySelectorAll(".nav-links a");

hamburger.addEventListener("click", () => { navLinks.classList.toggle("open"); });
navItems.forEach(link => link.addEventListener("click", () => navLinks.classList.remove("open")));

// Active link
const sections = document.querySelectorAll("section");
window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach(section => { if(pageYOffset >= section.offsetTop-80) current=section.getAttribute("id"); });
  navItems.forEach(a=>{ a.classList.remove("active"); if(a.getAttribute("href")==="#"+current) a.classList.add("active"); });
});

// Scroll reveal
const reveals = document.querySelectorAll(".reveal");
function revealOnScroll(){ reveals.forEach(section=>{ if(section.getBoundingClientRect().top<window.innerHeight-120) section.classList.add("active"); }); }
window.addEventListener("scroll", revealOnScroll);
revealOnScroll();

// Contact form
document.getElementById("contactForm").addEventListener("submit", function(e){
  e.preventDefault();
  fetch("https://yourbackend.000webhostapp.com/api/contact.php",{
    method:"POST",
    headers:{"Content-Type":"application/json"},
    body:JSON.stringify({
      name:name.value,
      email:email.value,
      message:message.value
    })
  }).then(res=>res.json()).then(data=>document.getElementById("response").innerText=data.message);
});

// Back to top
document.getElementById("backToTop").addEventListener("click", ()=>window.scrollTo({top:0,behavior:"smooth"}));
