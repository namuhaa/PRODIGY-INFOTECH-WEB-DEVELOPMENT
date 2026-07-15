// Welcome Message
window.onload = function () {
    console.log("Portfolio Website Loaded Successfully");
};

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function(e) {
        e.preventDefault();

        document.querySelector(this.getAttribute("href"))
            .scrollIntoView({
                behavior: "smooth"
            });
    });
});

// Contact Button Action
function showMessage() {
    alert("Thank you for visiting my portfolio!");
}