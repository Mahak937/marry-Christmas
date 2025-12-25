// make sure JS runs after page loads
document.addEventListener("DOMContentLoaded", function () {

    const wishes = [
        "🎁 Merry Christmas! May your life be full of joy and smiles.",
        "🎄 May your home be filled with warmth and happiness.",
        "⭐ May all your dreams shine bright this Christmas.",
        "🎅 Wishing you peace, love and success always."
    ];

    const buttons = document.querySelectorAll(".wish-btn");
    const wishText = document.getElementById("wishText");

    buttons.forEach(button => {
        button.addEventListener("click", function () {
            const id = this.getAttribute("data-id");
            wishText.textContent = wishes[id];
        });
    });

});
