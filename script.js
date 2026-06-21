const menuItems = [
  {
    id: "burger",
    name: "Burger",
    price: 99,
    image: "assets/burger-photo.png",
    description: "Crispy patty, cheese, lettuce, and signature sauce."
  },
  {
    id: "vada-pav",
    name: "Vada Pav",
    price: 49,
    image: "assets/vada-pav-photo.png",
    description: "Mumbai style potato vada with garlic chutney."
  },
  {
    id: "fries",
    name: "French Fries",
    price: 79,
    image: "assets/fries-photo.png",
    description: "Golden fried potato sticks with classic seasoning."
  },
  {
    id: "frankie",
    name: "Frankie",
    price: 89,
    image: "assets/frankie-photo.png",
    description: "Soft wrap loaded with masala filling and fresh crunch."
  }
];

const storage = {
  get(key, fallback) {
    try {
      return JSON.parse(localStorage.getItem(key)) ?? fallback;
    } catch {
      return fallback;
    }
  },
  set(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }
};

document.querySelector(".nav-toggle")?.addEventListener("click", (event) => {
  const nav = document.querySelector(".site-nav");
  const isOpen = nav.classList.toggle("open");
  event.currentTarget.setAttribute("aria-expanded", String(isOpen));
});

const loginForm = document.querySelector("#loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(loginForm);
    const user = {
      name: String(formData.get("name")).trim(),
      phone: String(formData.get("phone")).trim()
    };
    storage.set("crispyUser", user);
    document.querySelector("#loginMessage").textContent = `Welcome, ${user.name}. Your login is saved.`;
    loginForm.reset();
  });
}

const menuGrid = document.querySelector("#menuGrid");
if (menuGrid) {
  menuGrid.innerHTML = menuItems.map((item) => `
    <article class="menu-card">
      <div class="menu-photo">
        <img src="${item.image}" alt="${item.name}">
        <span class="menu-badge">Fresh</span>
      </div>
      <div class="menu-card-body">
        <h3>${item.name}</h3>
        <p>${item.description}</p>
      </div>
      <div class="menu-meta">
        <span class="price">&#8377;${item.price}</span>
        <button class="btn primary" type="button" data-order="${item.name}" data-price="${item.price}" data-image="${item.image}">Add Order</button>
      </div>
    </article>
  `).join("");

  menuGrid.addEventListener("click", (event) => {
    const button = event.target.closest("[data-order]");
    if (!button) return;
    const history = storage.get("crispyHistory", []);
    history.unshift({
      item: button.dataset.order,
      price: Number(button.dataset.price),
      image: button.dataset.image,
      time: new Date().toLocaleString()
    });
    storage.set("crispyHistory", history.slice(0, 12));
    button.textContent = "Added";
    setTimeout(() => {
      button.textContent = "Add Order";
    }, 1100);
  });
}

const historyList = document.querySelector("#historyList");
if (historyList) {
  const renderHistory = () => {
    const history = storage.get("crispyHistory", []);
    historyList.innerHTML = history.length
      ? history.map((order) => `
        <article class="history-item">
          <img src="${order.image || "assets/burger-photo.png"}" alt="${order.item}">
          <div>
            <strong>${order.item}</strong>
            <span>${order.time}</span>
          </div>
          <strong>&#8377;${order.price}</strong>
        </article>
      `).join("")
      : `<div class="empty-state">No order history yet. Add items from the Menu page.</div>`;
  };

  renderHistory();
  document.querySelector("#clearHistory")?.addEventListener("click", () => {
    storage.set("crispyHistory", []);
    renderHistory();
  });
}

const logoutButton = document.querySelector("#logoutButton");
if (logoutButton) {
  const user = storage.get("crispyUser", null);
  if (user?.name) {
    document.querySelector("#logoutMessage").textContent = `${user.name}, you are currently logged in.`;
  }
  logoutButton.addEventListener("click", () => {
    localStorage.removeItem("crispyUser");
    document.querySelector("#logoutMessage").textContent = "You have logged out successfully.";
  });
}
