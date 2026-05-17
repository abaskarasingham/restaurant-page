export default function loadMenu() {
    const content = document.getElementById("content");

    const h1 = document.createElement("h1");
    h1.textContent = "Menu";

    const h2 = document.createElement("h2");
    h2.textContent = "Main Dishes";
    h2.style.color = "green";

    const h3d1 = document.createElement("h3");
    h3d1.textContent = "Dish 1: $18.00";
    h3d1.style.color = "red";

    const h3d2 = document.createElement("h3");
    h3d2.textContent = "Dish 2: $21.00";
    h3d2.style.color = "red";

    const h3d3 = document.createElement("h3");
    h3d3.textContent = "Dish 3: $30.00";
    h3d3.style.color = "red";

    const h2Drinks = document.createElement("h2");
    h2Drinks.textContent = "Drinks";
    h2Drinks.style.color = "green";

    const h3b1 = document.createElement("h3");
    h3b1.textContent = "Drink 1: $2.49";
    h3b1.style.color = "red";

    const h3b2 = document.createElement("h3");
    h3b2.textContent = "Drink 2: $4.99";
    h3b2.style.color = "red";

    const h3b3 = document.createElement("h3");
    h3b3.textContent = "Drink 3: $9.66";
    h3b3.style.color = "red";

    const h2Salads = document.createElement("h2");
    h2Salads.textContent = "Salads";
    h2Salads.style.color = "green";

    const h3s1 = document.createElement("h3");
    h3s1.textContent = "Salad 1: $15.00";
    h3s1.style.color = "red";

    const h3s2 = document.createElement("h3");
    h3s2.textContent = "Salad 2: $16.00";
    h3s2.style.color = "red";

    const h3s3 = document.createElement("h3");
    h3s3.textContent = "Salad 3: $18.00";
    h3s3.style.color = "red";

    content.append(h1, h2, h3d1, h3d2, h3d3, h2Drinks, h3b1, h3b2, h3b3, h2Salads, h3s1, h3s2, h3s3);
}