export default function loadAbout() {
    const content = document.getElementById("content");

    const h1 = document.createElement("h1");
    h1.textContent = "About";

    const h2Phone = document.createElement("h2");
    h2Phone.textContent = "Phone: 1-800-123-456";

    const h2Email = document.createElement("h2");
    h2Email.textContent = "Email: reallycoolrestaurant@realemail.com";

    content.append(h1, h2Phone, h2Email);
}