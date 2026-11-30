// MENU DATA
const dishes = [
  ["rice", "img/1.webp", "Malabar Chicken Biryani", "Fragrant Kaima rice layered with spiced chicken, fried onions and ghee.", "₹380"],
  ["fish", "img/5.webp", "Karimeen Pollichathu", "Pearl spot marinated in masala, wrapped in banana leaf and roasted.", "₹520"],
  ["fish", "img/7.webp", "Kerala Fish Curry", "Red kodampuli curry simmered in a traditional mann chatti.", "₹340"],
  ["chicken", "img/6.webp", "Chicken Fry (Thattukada)", "Golden, crisp and tossed with curry leaf and pepper.", "₹320"],
  ["bread", "img/3.webp", "Appam", "Lacy-edged fermented rice hoppers with a soft centre.", "₹60"],
  ["bread", "img/2.webp", "Malabar Parotta", "Flaky layered flatbread, perfect with any curry.", "₹50"],
  ["rice", "img/4.webp", "Kappa & Meen", "Boiled tapioca served with spicy fish curry.", "₹290"],
];

// REVIEWS DATA
const reviews = [
  {
    rating: "★★★★★",
    text: "The Malabar Biryani took me right back to Kozhikode. Absolutely authentic and the ambiance is stunning.",
    author: "Rahul M.",
  },
  {
    rating: "★★★★★",
    text: "Best Kerala fish curry I've had in the city. The Coastal Veranda is perfect for evening family dinners.",
    author: "Sarah K.",
  },
  {
    rating: "★★★★☆",
    text: "Great service and amazing Appams. It gets a bit crowded on weekends, so definitely arrive early!",
    author: "Arjun V.",
  },
];

// RENDER MENU
const menuBox = document.getElementById("dishes");
function renderMenu(category) {
  menuBox.innerHTML = dishes
    .filter((d) => category === "all" || d[0] === category)
    .map(
      (d, i) => `
      <article class="card">
        <div class="ph ${["", "b", "c"][i % 3]}">
          <img src="${d[1]}" alt="${d[2]}" loading="lazy" />
        </div>
        <div class="body">
          <h3>${d[2]}</h3>
          <p>${d[3]}</p>
          <div class="price">
            <span>Chef’s pick</span>
            <span>${d[4]}</span>
          </div>
        </div>
      </article>
    `
    )
    .join("");
}
renderMenu("all");

// MENU TAB LOGIC
document.querySelectorAll(".tab").forEach((t) => {
  t.onclick = () => {
    document.querySelectorAll(".tab").forEach((x) => x.classList.remove("on"));
    t.classList.add("on");
    renderMenu(t.dataset.f);
  };
});

// RENDER REVIEWS
const reviewsBox = document.getElementById("reviews-grid");
reviewsBox.innerHTML = reviews
  .map(
    (rev) => `
  <div class="review-card">
    <div>
      <div class="stars" aria-label="${rev.rating}">${rev.rating}</div>
      <blockquote>"${rev.text}"</blockquote>
    </div>
    <div class="review-author">${rev.author}</div>
  </div>
`
  )
  .join("");

// MOBILE MENU LOGIC
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const navLinks = document.getElementById("navLinks");

mobileMenuBtn.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("show");
  mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
  mobileMenuBtn.textContent = isOpen ? "✕" : "☰";
});

document.querySelectorAll(".links a, .nav-btn").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("show");
    mobileMenuBtn.setAttribute("aria-expanded", "false");
    mobileMenuBtn.textContent = "☰";
  });
});