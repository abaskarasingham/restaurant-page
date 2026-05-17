export default function loadHome() {
    const content = document.getElementById("content");

    const h1 = document.createElement("h1");
    h1.textContent = "Really Cool Restaurant Page!"

    const p = document.createElement("p");
    p.textContent = "This restaurant is the absolute greatest in the whole wide world and is worthy of a visit for its great service to its patrons.";

    content.append(h1, p);
}