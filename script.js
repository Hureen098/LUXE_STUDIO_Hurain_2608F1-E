const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", () => {
  const open = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
});

mainNav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Filter the collection by category.
const filterButtons = document.querySelectorAll(".filter");
const productCards = document.querySelectorAll(".product-card");
filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    filterButtons.forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    const selected = button.dataset.filter;
    productCards.forEach(card => {
      card.hidden = selected !== "all" && card.dataset.category !== selected;
    });
  });
});

// Open and close product detail previews.
const modal = document.getElementById("productModal");
const closeModal = () => { modal.hidden = true; };
document.querySelectorAll(".quick-view").forEach(button => {
  button.addEventListener("click", () => {
    document.getElementById("modalTitle").textContent = button.dataset.name;
    document.getElementById("modalPrice").textContent = button.dataset.price;
    modal.hidden = false;
    document.getElementById("modalDone").focus();
  });
});
document.getElementById("modalClose").addEventListener("click", closeModal);
document.getElementById("modalDone").addEventListener("click", closeModal);
modal.addEventListener("click", event => { if (event.target === modal) closeModal(); });
document.addEventListener("keydown", event => { if (event.key === "Escape") closeModal(); });

// Front-end demo only: no email is sent or stored.
document.getElementById("newsletterForm").addEventListener("submit", event => {
  event.preventDefault();
  const email = document.getElementById("email");
  document.getElementById("newsletterMessage").textContent =
    `YOU'RE ON THE LIST — THANK YOU, ${email.value.toUpperCase()}!`;
  email.value = "";
});
