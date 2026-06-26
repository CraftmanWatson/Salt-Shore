const navScreen = document.querySelector(".nav-screen");
const navBtn = document.querySelector(".nav-btn");
const navLinks = document.querySelectorAll(".nav-link");

// toggle menu mobile (yang udah kamu fix kemarin, tetep dipake)
navBtn.addEventListener("click", function() {
    navScreen.classList.toggle("active");
    navBtn.classList.toggle("cross");
});

// klik nav link -> scroll halus ke section yang sesuai
navLinks.forEach(function(link) {
    link.addEventListener("click", function() {
        const targetId = this.dataset.target;
        const targetSection = document.getElementById(targetId);

        targetSection.scrollIntoView({ behavior: "smooth" });

        // tutup menu mobile otomatis setelah pilih, biar gak nutupin section-nya
        navScreen.classList.remove("active");
        navBtn.classList.remove("cross");
    });
});

// form newsletter belum ada backend, jadi kasih feedback visual aja dulu
const newsletterForm = document.querySelector(".newsletter-form");

if (newsletterForm) {
    newsletterForm.addEventListener("submit", function(e) {
        e.preventDefault(); // stop form reload halaman
        newsletterForm.innerHTML = "<p class='newsletter-success'>Thanks — check your inbox for your code 🌊</p>";
    });
}