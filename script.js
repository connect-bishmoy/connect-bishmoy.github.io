// Wait for the page to fully load
document.addEventListener("DOMContentLoaded", () => {
    // Print a cool message in the browser console
    console.log("Bishmoy's Portfolio loaded successfully! 🚀");

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});