// --- MOBILE MENU TOGGLE ---
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle) {
    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("show");
    });
}

// --- TYPING EFFECT ---
const textArray = [
    "Web Developer",
    "PHP & MySQL Developer",
    "Responsive Website Creator",
    "Python Developer",
    "Data Analyst"
];

let index = 0;
let charIndex = 0;
let isDeleting = false;
const typingElement = document.getElementById("typing");

function typeEffect() {
    if (!typingElement) return;

    const currentText = textArray[index];

    if (isDeleting) {
        typingElement.textContent = currentText.substring(0, charIndex--);
    } else {
        typingElement.textContent = currentText.substring(0, charIndex++);
    }

    let speed = isDeleting ? 60 : 110;

    if (!isDeleting && charIndex === currentText.length + 1) {
        isDeleting = true;
        speed = 1200;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        index = (index + 1) % textArray.length;
        speed = 300;
    }

    setTimeout(typeEffect, speed);
}

typeEffect();

// --- SCROLL ANIMATION (FADE-UP) TRIGGER ---
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15 
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target); 
        }
    });
}, observerOptions);

const fadeElements = document.querySelectorAll('.fade-up');
fadeElements.forEach((el) => observer.observe(el));


// --- 3D EYE TRACKING ANIMATION ---
document.addEventListener("mousemove", (e) => {
    const mouseX = e.clientX;
    const mouseY = e.clientY;
    
    // Sagle dole (eyes) select kara
    const eyes = document.querySelectorAll('.eye');

    eyes.forEach(eye => {
        const rect = eye.getBoundingClientRect();
        
        // Dolyacha center point kadha
        const eyeX = rect.left + (rect.width / 2);
        const eyeY = rect.top + (rect.height / 2);

        // Cursor ani dolyacha angle calculate kara
        const angle = Math.atan2(mouseY - eyeY, mouseX - eyeX);
        
        // Kalya bhaulila (pupil) kiti baher jaycha te limit kara
        const maxDistance = rect.width / 4;
        const distance = Math.min(maxDistance, Math.hypot(mouseX - eyeX, mouseY - eyeY) / 10);

        const pupil = eye.querySelector('.pupil');
        if(pupil) {
            const moveX = Math.cos(angle) * distance;
            const moveY = Math.sin(angle) * distance;
            
            // Pupil la move kara
            pupil.style.transform = `translate(${moveX}px, ${moveY}px)`;
        }
    });
});