let eCommerceData = JSON.parse(localStorage.getItem("eCommerce")) || [];

const products = [
  {
    id: 1,
    name: "AirPods Pro (2nd Gen)",
    price: 279,
    desc: "Cancelamento de ruído e som de alta qualidade.",
    img: "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/MQD83_AV1?wid=1200&hei=1200&fmt=jpeg&qlt=95&.v=1660803972361",
  },
  {
    id: 2,
    name: "Apple Watch SE",
    price: 309,
    desc: "Monitorização de atividade e notificações inteligentes.",
    img: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcRytgdSI_Rn1V5n9Vx1oqAhM_NQ-s5Mh_pBPvqi3TpwGj3HXDbe4zyUiiaHHDBJPamdmzdBuRadSWYKgOvwNb23zJzgjsgd7Kli3vLNAn-eBcqdneXqU02Lsw",
  },
  {
    id: 3,
    name: "MacBook Air M2",
    price: 1299,
    desc: "Leve, rápido e com autonomia incrível.",
    img: "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/macbook-air-midnight-select-20220606?wid=1200&hei=1200&fmt=jpeg&qlt=95&.v=1653084303678",
  },
  {
    id: 4,
    name: "iPhone 15 Pro",
    price: 1249,
    desc: "O novo chip A17 Pro redefine o desempenho.",
    img: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcQXHDbzbAaEtpPyGSl2bzhNgJ10AEbpWsDI2cy1THUMantEmUN3dzRZeIDoR6fwL-tbqYW3PmXI7NWUhsgPO8Kct8wLo5r3CnqI3c0Pk1w8P0TSwuYYlrmm",
  },
  {
    id: 5,
    name: "iPad Air (M2)",
    price: 729,
    desc: "Potência e portabilidade com o chip M2.",
    img: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcRP9p8nFg7J-ok8LcKAnLC15PsJfGhfVQV455Dy6omwXWl2K_bIb8hd7pZNNQ4f3epJ_xhbrX5pdNz9wVU9lYuOL3JcrdV7q3UKpDFuPW4",
  },
  {
    id: 6,
    name: "Apple TV 4K",
    price: 179,
    desc: "Streaming 4K com Dolby Vision e Siri Remote.",
    img: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcR0nDK1goC4I9TA9j_5d5xiNJYm8DBIyhcNwpriFVV-dpVCxT7cNM2GDNVWbv7kL7VUg5N7tBfaVZ37L-xeUEnUzYUwn0N0J9rSGjiUCUldYfGVdgmcRAJh",
  },
  {
    id: 7,
    name: "Magic Keyboard",
    price: 109,
    desc: "Teclado sem fios com toque confortável e bateria duradoura.",
    img: "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/MK2A3?wid=1200&hei=1200&fmt=jpeg&qlt=95&.v=1625868545000",
  },
  {
    id: 8,
    name: "Magic Mouse",
    price: 89,
    desc: "Design elegante com superfície multi-touch.",
    img: "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/MMMQ3?wid=1200&hei=1200&fmt=jpeg&qlt=95&.v=1645138486301",
  },
  {
    id: 9,
    name: "HomePod Mini",
    price: 119,
    desc: "Som poderoso num design compacto com Siri integrada.",
    img: "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/homepod-mini-select-yellow-202110?wid=1200&hei=1200&fmt=jpeg&qlt=95&.v=1632925511000",
  },
  {
    id: 10,
    name: "Beats Studio Pro",
    price: 399,
    desc: "Cancelamento ativo de ruído e áudio espacial.",
    img: "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/MX442?wid=1200&hei=1200&fmt=jpeg&qlt=95&.v=1688061475291",
  },
  {
    id: 11,
    name: "Apple Pencil (2nd Gen)",
    price: 149,
    desc: "Precisão e resposta instantânea para desenhar e escrever.",
    img: "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/MU8F2?wid=1200&hei=1200&fmt=jpeg&qlt=95&.v=1540596407165",
  },
  {
    id: 12,
    name: "MagSafe Charger",
    price: 49,
    desc: "Carregamento rápido e seguro para iPhone e AirPods.",
    img: "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/MHXH3?wid=1200&hei=1200&fmt=jpeg&qlt=95&.v=1694014870473",
  },
];

const productsContainer = document.querySelector(".products");
const cartContainer = document.querySelector(".cart-card");
const searchInput = document.getElementById("search");
const sortSelect = document.getElementById("sort");
const alertBox = document.getElementById("alert");
const message = document.getElementById("message");

let currentSearchTerm = "";
let currentSortValue = "default";

function renderProducts(list) {
  productsContainer.innerHTML = "";

  if (list.length === 0) {
    productsContainer.innerHTML = "<p>Nenhum produto encontrado.</p>";
    return;
  }

  productsContainer.innerHTML = list
    .map(
      (product) => `
    <div class="product-card">
      <img src="${product.img}" alt="${product.name}">
      <div class="textMobile">
        <h2>${product.name}</h2>
        <p class="price">${product.price}€</p>
        <p class="desc">${product.desc}</p>
      </div>
      <button class="buy" data-id="${product.id}">Comprar</button>
    </div>`
    )
    .join("");

  document.querySelectorAll(".buy").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = parseInt(btn.dataset.id);
      const product = products.find((p) => p.id === id);
      addToCart(product);
    });
  });
}

function handleSearch() {
  currentSearchTerm = searchInput.value.toLowerCase();
  updateProductsDisplay();
}

function handleSort() {
  currentSortValue = sortSelect.value;
  updateProductsDisplay();
}

function updateProductsDisplay() {
  let filtered = products.filter((p) =>
    p.name.toLowerCase().includes(currentSearchTerm)
  );

  switch (currentSortValue) {
    case "price-asc":
      filtered.sort((a, b) => a.price - b.price);
      break;

    case "price-desc":
      filtered.sort((a, b) => b.price - a.price);
      break;

    case "name-asc":
      filtered.sort((a, b) => a.name.localeCompare(b.name));
      break;

    case "name-desc":
      filtered.sort((a, b) => b.name.localeCompare(a.name));
      break;
  }

  renderProducts(filtered);
}

function renderCart() {
  const user = eCommerceData.find((item) => item.user.loggedIn);
  const cart = user?.cart || [];

  cartContainer.innerHTML = "";

  if (cart.length === 0) {
    cartContainer.innerHTML = "<p>Carrinho vazio.</p>";
    return;
  }

  cart.forEach((product) => {
    const card = document.createElement("div");
    card.classList.add("product-card", "horizontal");
    card.innerHTML = `
      <img class="small" src="${product.img}" alt="${product.name}">
      <div class="text">
        <h2>${product.name}</h2>
        <p class="price">${product.price}€</p>
      </div>
      <button class="remove" data-id="${product.id}">Remover</button>
    `;
    cartContainer.appendChild(card);
  });

  const total = cart.reduce((sum, p) => sum + p.price, 0);

  const totalPelement = document.createElement("p");
  totalPelement.classList.add("total");
  const span = document.createElement("span");
  span.textContent = `${total}€`;
  totalPelement.innerHTML = `Total </p>`;

  totalPelement.appendChild(span);

  cartContainer.appendChild(totalPelement);

  const checkoutBtn = document.createElement("button");
  checkoutBtn.classList.add("checkout");
  checkoutBtn.textContent = "Checkout";

  cartContainer.appendChild(checkoutBtn);

  document.querySelectorAll(".remove").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = parseInt(btn.dataset.id);
      removeFromCart(id);
    });
  });

  document.querySelector(".checkout").addEventListener("click", () => {
    alertBox.classList.remove("showAlert");
    alertBox.classList.remove("success");
    alertBox.classList.remove("animate");
    message.classList.remove("success");

    setTimeout(() => {
      message.textContent = `Checkout concluído! Total: ${total}€`;
      alertBox.classList.add("showAlert");
      alertBox.classList.add("animate");
      alertBox.classList.add("success");
      message.classList.add("success");
    }, 100);

    setTimeout(() => {
      alertBox.classList.remove("showAlert");
    }, 1100);

    eCommerceData = eCommerceData.map((item) => {
      if (item.user.loggedIn) item.cart = [];
      return item;
    });
    localStorage.setItem("eCommerce", JSON.stringify(eCommerceData));
    renderCart();
  });
}

function addToCart(product) {
  eCommerceData = eCommerceData.map((item) => {
    if (item.user.loggedIn) {
      item.cart.push(product);
      localStorage.setItem("eCommerce", JSON.stringify(eCommerceData));
      renderCart();
    }
    return item;
  });
}

function removeFromCart(id) {
  eCommerceData = eCommerceData.map((item) => {
    if (item.user.loggedIn) {
      item.cart = item.cart.filter((p) => p.id !== id);
    }
    return item;
  });

  localStorage.setItem("eCommerce", JSON.stringify(eCommerceData));
  renderCart();
}

function logOut() {
  eCommerceData = eCommerceData.map((item) => {
    if (item.user.loggedIn) {
      item.user.loggedIn = false;
      item.user.keepSession = false;
    }

    return item;
  });

  localStorage.setItem("eCommerce", JSON.stringify(eCommerceData));
  window.location.replace("index.html");
}

function onLoad() {
  alertBox.classList.remove("showAlert");
  alertBox.classList.remove("success");
  alertBox.classList.remove("animate");
  message.classList.remove("success");

  const user = eCommerceData.find((item) => item.user.loggedIn);

  if (!user) {
    window.location.replace("index.html");
    return;
  }

  renderProducts(products);
  renderCart();

  message.textContent = "Login com sucesso!";
  alertBox.classList.add("showAlert");
  alertBox.classList.add("animate");
  alertBox.classList.add("success");
  message.classList.add("success");

  setTimeout(() => {
    alertBox.classList.remove("showAlert");
  }, 1100);
}
