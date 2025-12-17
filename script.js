// Simple JavaScript function
function showAlert() {
    alert("Thank you for your order! We'll prepare your coffee with ❤️.");
}

// Optional: Change background color of table rows on hover
document.addEventListener("DOMContentLoaded", function() {
    const rows = document.querySelectorAll("table tr");
    rows.forEach(row => {
        row.addEventListener("mouseenter", function() {
            this.style.backgroundColor = "#e6d5b8";
        });
        row.addEventListener("mouseleave", function() {
            this.style.backgroundColor = "";
        });
    });
});