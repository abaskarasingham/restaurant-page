import "./styles.css";
import loadHome from "./page-load.js";

console.log("Welcome to The Restaurant Page!");

const content = document.getElementById("content");

function switchTab(loaderFunction) {
    content.textContent = "";
    loaderFunction();
}

document.querySelector(".homeBtn").addEventListener("click", function(e) {
    switchTab(loadHome);
});

loadHome();