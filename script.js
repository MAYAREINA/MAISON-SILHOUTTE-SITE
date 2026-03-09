document.addEventListener("DOMContentLoaded", () => {
    const cards = document.querySelectorAll('.garment-card');
    cards.forEach((card, index) => {
        card.style.opacity = "0";
        card.style.transform = "translateY(15px)";
        card.style.transition = "all 0.4s ease-out";
        
        setTimeout(() => {
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
        }, 100 * (index % 5)); // Effet d'apparition en cascade
    });
});