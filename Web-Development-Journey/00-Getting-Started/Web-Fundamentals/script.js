
console.log("DevTools Practice Started!");

const button = document.getElementById("testButton");
const message = document.getElementById("message");

button.addEventListener("click", function () {
    message.textContent = "JavaScript is Working!";

    console.log("Button Clicked!");
});
