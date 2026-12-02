const menuButton = document.getElementById("menuButton");
const mobileNav = document.getElementById("mobileNav");
const bagButton = document.getElementById("bagButton");
const bagPanel = document.getElementById("bagPanel");
const closeBag = document.getElementById("closeBag");
const overlay = document.getElementById("overlay");
const bagCount = document.getElementById("bagCount");
const bagPanelCount = document.getElementById("bagPanelCount");
const bagItems = document.getElementById("bagItems");

let bag = [];

menuButton.addEventListener("click", () => {
  const isOpen = mobileNav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

mobileNav.addEventListener("click", () => {
  mobileNav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
});

function openBag() {
  bagPanel.classList.add("open");
  overlay.classList.add("open");
  bagPanel.setAttribute("aria-hidden", "false");
}

function closeBagPanel() {
  bagPanel.classList.remove("open");
  overlay.classList.remove("open");
  bagPanel.setAttribute("aria-hidden", "true");
}

bagButton.addEventListener("click", openBag);
closeBag.addEventListener("click", closeBagPanel);
overlay.addEventListener("click", closeBagPanel);

document.querySelectorAll(".add-button").forEach((button) => {
  button.addEventListener("click", () => {
    bag.push({
      name: button.dataset.name,
      price: button.dataset.price
    });
    bagCount.textContent = `(${bag.length})`;
    bagPanelCount.textContent = `(${bag.length})`;
    renderBag();
    openBag();
  });
});

function renderBag() {
  if (!bag.length) {
    bagItems.innerHTML = '<p class="empty-bag">Your bag is currently empty.</p>';
    return;
  }

  bagItems.innerHTML = bag.map((item) => `
    <div class="bag-item">
      <div>
        <p>${item.name}</p>
        <small>Quantity: 1</small>
      </div>
      <strong>$${item.price}</strong>
    </div>
  `).join("");
}

document.getElementById("newsletterForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const input = form.querySelector("input");
  input.value = "";
  input.placeholder = "Thank you for subscribing";
});
