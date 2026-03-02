let color = prompt("Введите цвет(red, blue, green и тд.)")
if (color === "red" || color === "blue" || color === "green" || color === "black" || color === "yellow") {
    document.body.style.backgroundColor = color;
    document.getElementById("title").innerText = "Background color was changed on: " + color;
} else {
    document.getElementById("title").innerText = "Error! Please enter correct color."
}