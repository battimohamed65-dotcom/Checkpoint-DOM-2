document.addEventListener("DOMContentLoaded", function () {
    const colorBox = document.getElementById("color-box");
    const button = document.getElementById("change-color-btn");

    button.addEventListener("click", function () {
        const randomColor = "#" + Math.floor(Math.random() * 16777215).toString(16);
        colorBox.style.backgroundColor = randomColor;
        console.log("Color changed to:", randomColor);
    });
});