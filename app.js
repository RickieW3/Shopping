const items = [
  { name: "Chips", price: 1.50, category: "Salty", img: "https://target.scene7.com/is/image/Target/GUEST_6cc1225c-3cb5-4183-822f-e8d1723a20c0" },
  { name: "Pretzels", price: 1.50, category: "Salty", img: "https://gdx-assets.costco.com/adobe/assets/urn:aaid:aem:5d5a9893-6f0b-4602-8707-48071ee22639/as/1060788-847__1.avif?width=727&height=727&fit=contain" },
  { name: "Popcorn", price: 1.50, category: "Salty", img: "https://i5.walmartimages.com/seo/Skinnypop-Original-Popcorn-4-4-0z_8e2d1a25-dbb1-4156-bae5-77adae11ccc0.0b115692f3195879fb274e384d149abd.jpeg" },
  { name: "Peanuts", price: 1.00, category: "Salty", img: "https://i5.walmartimages.com/seo/Planters-Honey-Roasted-Peanuts-1-75-Ounce-Tubes-Pack-of-108_7a2c6035-bd94-4b3d-acfd-0d2fbca054ba.266760bb6623c0da36cfc2ea23350732.jpeg" },
  { name: "Crackers", price: 1.75, category: "Salty", img: "https://target.scene7.com/is/image/Target/GUEST_875da80f-52a0-4aed-ba6d-79be2926412d" },
  { name: "Beef Jerky", price: 5.50, category: "Salty", img: "https://www.jacklinks.com/cdn/shop/files/AI_Search-10000051600_2_5oz_JL_BF_ORIG_JERK_ZS_00017082021281_front.jpg?v=1794572501" },
  { name: "Cheese Puffs", price: 2.50, category: "Salty", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSKZVns7wlGkjzZLHsEfln5_Wf5LVbH8U6ipHOONarvRQ&s=10" },
  { name: "Chocolate Bar", price: 1.75, category: "Sweet", img: "https://m.media-amazon.com/images/I/71ETpNiYqRL.jpg" },
  { name: "Gummy Bears", price: 2.00, category: "Sweet", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTS5fnRXMuJ0AaqqHZxd1FrNSNTuk-OzKUcWQZCEjLM_w&s=10" },
  { name: "Cookies", price: 3.50, category: "Sweet", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6tRsDfr8zDWfmRqFsB8Bv_dqX9gVndW0BPhv4Qya4sg&s=10" },
  { name: "Brownie", price: 2.50, category: "Sweet", img: "https://thenovicechefblog.com/wp-content/uploads/2025/01/Brownie-Recipe.jpg" },
  { name: "Donut", price: 1.50, category: "Sweet", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTlxP2itiAq7DwFjDIfKEcTR2sgoazqR_zzHykNINE1vA&s=10" },
  { name: "Lollipop", price: 0.50, category: "Sweet", img: "https://t3.ftcdn.net/jpg/00/49/99/88/360_F_49998857_hksx4pMbEA2RG7f1NuBcJ0gVzcxNmh2J.jpg" },
  { name: "Candy Corn", price: 2.25, category: "Sweet", img: "https://www.brachs.com/sites/default/files/2025-08/candycorn_11oz.png" },
  { name: "Water", price: 1.00, category: "Drink", img: "https://images.thdstatic.com/productImages/2c12c804-7728-4112-9a79-d3dbb0c33548/svn/dasani-water-049000026566-64_600.jpg" },
  { name: "Soda", price: 1.75, category: "Drink", img: "https://thumbs.dreamstime.com/b/set-soda-cans-collection-various-brands-drinks-white-background-43232576.jpg" },
  { name: "Orange Juice", price: 2.50, category: "Drink", img: "https://pressed.com/cdn/shop/files/Orange-Juice-PDP.webp?v=1784768687&width=2048" },
  { name: "Iced Tea", price: 2.00, category: "Drink", img: "https://i5.walmartimages.com/asr/55eb66d3-84a1-41d3-887f-3bcd64ad8f4b.42199f6b8e48c05e65c51bda9d6dec9b.jpeg" },
  { name: "Lemonade", price: 2.25, category: "Drink", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSdp-slppQ-Urb4CeOSFJIyecpxpBaflDr7Sgrbou7GzA&s" },
  { name: "Sports Drink", price: 2.75, category: "Drink", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSWu9coydCIJunHEMcqBykbjv1ImrXDwF2JuwBSdldY1Q&s=10" }
];

const cart = [];
const container = document.querySelector(".container");

function inject(item) {
  container.insertAdjacentHTML(
    "beforeend",
    `<div class="card" data-category="${item.category}">
      <h2>${item.name}</h2>
      <img src="${item.img}" alt="${item.name}">
      <p>$${item.price.toFixed(2)}</p>
      <button data-item="${item.name}">Add to Cart</button>
    </div>`
  );
}

items.forEach(inject);

container.addEventListener("click", function (event) {
  const itemName = event.target.getAttribute("data-item");

  if (itemName) {
    const item = items.find((product) => product.name === itemName);
    cart.push(item);
    renderCart();
  }
});

function renderCart() {
  const cartContainer = document.querySelector(".cart-items");
  let total = 0;
  cartContainer.innerHTML = "";

  cart.forEach((item, index) => {
    total += item.price;
    cartContainer.insertAdjacentHTML(
      "beforeend",
      `<p>${item.name} - $${item.price.toFixed(2)}
        <button data-remove="${index}">Remove</button>
      </p>`
    );
  });

  document.querySelector(".total").textContent = total.toFixed(2);
}

document.querySelector(".cart-items").addEventListener("click", function (event) {
  const index = event.target.getAttribute("data-remove");

  if (index !== null) {
    cart.splice(Number(index), 1);
    renderCart();
  }
});

function filterByCat(category) {
  document.querySelectorAll(".card").forEach((card) => {
    const cardCategory = card.getAttribute("data-category");

    if (category === "all" || category === cardCategory) {
      card.style.display = "";
    } else {
      card.style.display = "none";
    }
  });
}

filterByCat("all");