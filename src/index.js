import "./styles.css";
import loadHome from "./page-load.js";
import loadMenu from "./menu.js";
import loadAbout from "./about.js";

console.log("Welcome to The Restaurant Page!");

const content = document.getElementById("content");

function switchTab(loaderFunction) {
    content.textContent = "";
    loaderFunction();
}

document.querySelector(".homeBtn").addEventListener("click", function(e) {
    switchTab(loadHome);
});

document.querySelector(".menuBtn").addEventListener("click", function(e) {
    switchTab(loadMenu);
});

document.querySelector(".aboutBtn").addEventListener("click", function(e) {
    switchTab(loadAbout);
});

loadHome();