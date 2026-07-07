// Active Navbar on Scroll
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".navlist a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.offsetHeight;

        if (pageYOffset >= sectionTop) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");

        if (link.getAttribute("href").includes(current)) {
            link.classList.add("active");
        }
    });

});

const text = "•Director • Founder of Sapphire Infotech Solutions";
const typingText = document.querySelector(".hero-content p");

let index = 0;

typingText.innerHTML = "";

function typeEffect() {

    if (index < text.length) {
        typingText.innerHTML += text.charAt(index);
        index++;
        setTimeout(typeEffect, 70);
    }

}

typeEffect();

document.addEventListener('DOMContentLoaded', () => {
  const sections = document.querySelectorAll('#home, #about, #myventures, #contact, .sapphire-section, #thalassic');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting) {
        // Page var aala ki show add kar
        entry.target.classList.add('show');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  sections.forEach(section => observer.observe(section));
}); 

document.addEventListener('DOMContentLoaded', () => {
  const sections = document.querySelectorAll('#home, #about, #myventures, #contact');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting) {
        entry.target.classList.add('show');
        
        // Section In .section-title show class 
        const title = entry.target.querySelector('.section-title');
        if(title) title.classList.add('show');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 }); // 30% showing animation start

  sections.forEach(section => observer.observe(section));
});

const menuBtn = document.querySelector('.menu-btn');
const navlist = document.querySelector('.navlist');
const overlay = document.querySelector('.nav-overlay');

function setMenuOpen(open) {
  navlist.classList.toggle('active', open);
  if (overlay) overlay.classList.toggle('active', open);
  document.body.classList.toggle('menu-open', open);
}

menuBtn.addEventListener('click', () => {
  setMenuOpen(!navlist.classList.contains('active'));
});

if (overlay) {
  overlay.addEventListener('click', () => setMenuOpen(false));
}

document.querySelectorAll('.navlist a').forEach(link => {
  link.addEventListener('click', () => setMenuOpen(false));
});



const themeToggle = document.getElementById("theme-toggle");
const themeIcon = themeToggle.querySelector("i");

// Load saved theme
if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-theme");
    themeIcon.classList.replace("fa-moon", "fa-sun");
}

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("dark-theme");

    if (document.body.classList.contains("dark-theme")) {
        themeIcon.classList.replace("fa-moon", "fa-sun");
        localStorage.setItem("theme","dark");
    } else {
        themeIcon.classList.replace("fa-sun", "fa-moon");
        localStorage.setItem("theme","light");
    }

});

