let input = prompt("Enter a color: (Red, yellow or green ")

if (input === "red") {
    document.getElementById("red").style.backgroundColor = "red";
    document.getElementById("text").innerText = "STOP";
} else if (input === "yellow") {
    document.getElementById("yellow").style.backgroundColor = "yellow";
    document.getElementById("text").innerText = "WAIT";
} else if (input === "green") {
    document.getElementById("green").style.backgroundColor = "green";
    document.getElementById("text").innerText = "GO";
} else {
    document.getElementById("text").innerText = "Error! Enter the correct color.";
}