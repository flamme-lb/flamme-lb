
const navToggle = document.getElementById("navToggle");
const navMobile = document.getElementById("navMobile");

if (navToggle && navMobile) {
    navToggle.addEventListener("click", () => {
        navMobile.classList.toggle("show");
    });

    // Close mobile menu when clicking a link
    navMobile.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navMobile.classList.remove("show");
        });
    });
}

// Fake "add to cart" buttons
const cartButtons = document.querySelectorAll("[data-product]");
cartButtons.forEach(button => {
    button.addEventListener("click", () => {
        const name = button.getAttribute("data-product");
        alert(`“${name}” was added to your cart (demo). 🕯️`);
    });
});

// Dynamic year in footer
const yearSpan = document.getElementById("year");
if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
}

// Demo contact form (prevents page reload)
const contactForm = document.querySelector(".contact-form");
if (contactForm) {
    contactForm.addEventListener("submit", e => {
        e.preventDefault();
        alert("Thank you for reaching out! This is a demo form — you can later connect it to email or a backend.");
        contactForm.reset();
    });
}
