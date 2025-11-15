const desserts = [
  {
    id: "waffle",
    category: "Waffle",
    name: "Waffle with Berries",
    price: 6.5,
    image: {
      mobile: "../assets/images/image-waffle-mobile.jpg",
      tablet: "../assets/images/image-waffle-tablet.jpg",
      desktop: "../assets/images/image-waffle-desktop.jpg",
    },
  },
  {
    id: "creme-brulee",
    category: "Crème Brûlée",
    name: "Vanilla Bean Crème Brûlée",
    price: 7.0,
    image: {
      mobile: "../assets/images/image-creme-brulee-mobile.jpg",
      tablet: "../assets/images/image-creme-brulee-tablet.jpg",
      desktop: "../assets/images/image-creme-brulee-desktop.jpg",
    },
  },
  {
    id: "macaron",
    category: "Macaron",
    name: "Macaron Mix of Five",
    price: 8.0,
    image: {
      mobile: "../assets/images/image-macaron-mobile.jpg",
      tablet: "../assets/images/image-macaron-tablet.jpg",
      desktop: "../assets/images/image-macaron-desktop.jpg",
    },
  },
  {
    id: "tiramisu",
    category: "Tiramisu",
    name: "Classic Tiramisu",
    price: 5.5,
    image: {
      mobile: "../assets/images/image-tiramisu-mobile.jpg",
      tablet: "../assets/images/image-tiramisu-tablet.jpg",
      desktop: "../assets/images/image-tiramisu-desktop.jpg",
    },
  },
  {
    id: "baklava",
    category: "Baklava",
    name: "Pistachio Baklava",
    price: 4.0,
    image: {
      mobile: "../assets/images/image-baklava-mobile.jpg",
      tablet: "../assets/images/image-baklava-tablet.jpg",
      desktop: "../assets/images/image-baklava-desktop.jpg",
    },
  },
  {
    id: "meringue",
    category: "Pie",
    name: "Lemon Meringue Pie",
    price: 5.0,
    image: {
      mobile: "../assets/images/image-meringue-mobile.jpg",
      tablet: "../assets/images/image-meringue-tablet.jpg",
      desktop: "../assets/images/image-meringue-desktop.jpg",
    },
  },
  {
    id: "cake",
    category: "Cake",
    name: "Red Velvet Cake",
    price: 4.5,
    image: {
      mobile: "../assets/images/image-cake-mobile.jpg",
      tablet: "../assets/images/image-cake-tablet.jpg",
      desktop: "../assets/images/image-cake-desktop.jpg",
    },
  },
  {
    id: "brownie",
    category: "Brownie",
    name: "Salted Caramel Brownie",
    price: 4.5,
    image: {
      mobile: "../assets/images/image-brownie-mobile.jpg",
      tablet: "../assets/images/image-brownie-tablet.jpg",
      desktop: "../assets/images/image-brownie-desktop.jpg",
    },
  },
  {
    id: "panna-cotta",
    category: "Panna Cotta",
    name: "Vanilla Panna Cotta",
    price: 6.5,
    image: {
      mobile: "../assets/images/image-panna-cotta-mobile.jpg",
      tablet: "../assets/images/image-panna-cotta-tablet.jpg",
      desktop: "../assets/images/image-panna-cotta-desktop.jpg",
    },
  },
];

let cart = [];

function findDessertByElement(element) {
  const dessertElement = element.closest(".gateau");
  const classList = Array.from(dessertElement.classList);

  const classToId = {
    walfe: "waffle",
    vanilla: "creme-brulee",
    macaron: "macaron",
    tiramisu: "tiramisu",
    baklava: "baklava",
    meringue: "meringue",
    cake: "cake",
    velvet: "brownie",
  };

  for (let className of classList) {
    if (classToId[className]) {
      return desserts.find((d) => d.id === classToId[className]);
    }
  }

  if (classList.includes("velvet")) {
    const allVelvet = document.querySelectorAll(".velvet");
    if (dessertElement === allVelvet[allVelvet.length - 1]) {
      return desserts.find((d) => d.id === "panna-cotta");
    }
  }

  return null;
}

function addToCart(dessert) {
  const existingItem = cart.find((item) => item.id === dessert.id);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({
      ...dessert,
      quantity: 1,
    });
  }

  updateCartDisplay();
  updateButtonState(dessert.id);
}

function removeFromCart(dessertId) {
  cart = cart.filter((item) => item.id !== dessertId);
  updateCartDisplay();
  updateButtonState(dessertId);
}

function updateQuantity(dessertId, newQuantity) {
  if (newQuantity <= 0) {
    removeFromCart(dessertId);
    return;
  }

  const item = cart.find((item) => item.id === dessertId);
  if (item) {
    item.quantity = newQuantity;
    updateCartDisplay();
    updateButtonState(dessertId);
  }
}

function updateButtonState(dessertId) {
  const dessert = desserts.find((d) => d.id === dessertId);
  const cartItem = cart.find((item) => item.id === dessertId);

  // Trouver l'élément dessert correspondant
  const dessertElements = document.querySelectorAll(".gateau");
  let targetElement = null;

  dessertElements.forEach((element) => {
    const foundDessert = findDessertByElement(element);
    if (foundDessert && foundDessert.id == dessertId) {
      targetElement = element;
    }
  });

  if (!targetElement) return;

  const button = targetElement.querySelector(".add");
  const img = targetElement.querySelector("img");

  if (cartItem && cartItem.quantity > 0) {
    button.innerHTML = `
            <button class="quantity-btn minus" style= "border: none; background:hsl(14, 86%, 42%); color: white;width:18px; font-size:19px;margin-left:10px" >-</button>
            <span class="quantity">${cartItem.quantity}</span>
            <button class="quantity-btn plus" style= "border: none;background:hsl(14, 86%, 42%); color: white;width:20px; font-size:19px ;margin-right:15px; padding-rigth:12px">+</button >
        `;
    button.style.backgroundColor = "hsl(14, 86%, 42%)";
    button.style.color = "white";
    button.style.justifyContent = "space-between";
    button.style.padding = "0.4rem 0.8rem";

    img.style.border = "2px solid hsl(2, 93.40%, 41.40%)";

    const minusBtn = button.querySelector(".minus");
    const plusBtn = button.querySelector(".plus");

    minusBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      updateQuantity(dessertId, cartItem.quantity - 1);
    });

    plusBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      updateQuantity(dessertId, cartItem.quantity + 1);
    });
  } else {
    button.innerHTML = `
            <img src="../assets/images/icon-add-to-cart.svg" class="cart" alt="">
            Add to Cart
        `;
    button.style.backgroundColor = "#fff";
    button.style.color = "red";
    button.style.justifyContent = "center";
    button.style.padding = "0.3rem";
    img.style.border = "none";
  }
}

function updateCartDisplay() {
  const cartContainer = document.querySelector(".commande");
  const cartTitle = cartContainer.querySelector("h2");

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartTitle.textContent = `Your Cart (${totalItems})`;

  if (cart.length === 0) {
    cartContainer.innerHTML = `
            <h2 style="color:red">Your Cart (0)</h2>
            <img src="../assets/images/illustration-empty-cart.svg" alt="empty" class="empty">
            <p>Your added items will appear here</p>
        `;
  } else {
    const total = cart.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    let cartHTML = `<h2 style="color:red">Your Cart (${totalItems})</h2>`;

    cart.forEach((item) => {
      cartHTML += `
                <div class="cart-item" style="display: flex; justify-content: space-between; align-items: center; padding: 0.5rem 0; border-bottom: 1px solid #eee;">
                    <div>
                        <p style="margin: 0; font-weight: 600; color: #333;">${
                          item.name
                        }</p>
                        <div style="display: flex; gap: 1rem; margin-top: 0.2rem;">
                            <span style="color: hsl(14, 86%, 42%); font-weight: 500;">${
                              item.quantity
                            }x</span>
                            <span style="color: #666;">@ $${item.price.toFixed(
                              2
                            )}</span>
                            <span style="color: #666; font-weight: 500;">$${(
                              item.price * item.quantity
                            ).toFixed(2)}</span>
                        </div>
                    </div>
                    <button class="remove-item" data-id="${
                      item.id
                    }" style="background: none; border: 1px solid #ccc; border-radius: 55%; width: 10px; height: 10px; cursor: pointer; display: flex; align-items: center; justify-content: center;">×</button>
                </div>
            `;
    });

    cartHTML += `
            <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 1rem; padding-top: 1rem;margin-top:-1px;">
                <span >Order Total</span>
                <span style="font-size: 0.96rem; font-weight: 500;">$${total.toFixed(
                  2
                )}</span>
            </div>
            <div style="display: flex; align-items: center; justify-content: center; gap: 0.5rem; margin: 1rem 0; padding: 0.5rem; background: #f8f8f8; border-radius: 0.5rem;">
                <span style="color: green;"><img src="../assets/images/icon-carbon-neutral.svg" alt=""></span>
                <span style="font-size: 0.6rem;">This is a <strong>carbon-neutral</strong> delivery</span>
            </div>
            <button class="confirm-order" style="width: 100%; padding: 0.8rem; background: hsl(14, 86%, 42%); color: white; border: none; border-radius: 2rem; font-size: 1rem; font-weight: 600; cursor: pointer; margin-bottom:10px">Confirm Order</button>
        `;

    cartContainer.innerHTML = cartHTML;

    // Ajouter les événements de suppression
    cartContainer.querySelectorAll(".remove-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        removeFromCart(btn.dataset.id);
      });
    });

    // Ajouter l'événement de confirmation
    const confirmBtn = cartContainer.querySelector(".confirm-order");
    if (confirmBtn) {
      confirmBtn.addEventListener("click", showOrderConfirmation);
    }
  }
}

// Fonction pour afficher la confirmation de commande
function showOrderConfirmation() {
  const modal = document.createElement("div");
  modal.className = "modal-overlay";
  modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 1000;
    `;

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  let modalContent = `
        <div style="background: white; border-radius: 0.5rem; padding: 2rem; max-width: 350px; width: 80%; max-height: 85vh; overflow-y: auto;">
            <div style="display: flex; align-items: center; margin-bottom: 1rem; font-family: helvetica; box-shadow: 0px 0px 30px 10px white">
                <div style="width: 40px; height: 40px;font-family: helvetica; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin-right: 1rem;">
                    <span style=" font-size: 1.5rem;">  <img src="../assets/images/icon-order-confirmed.svg" alt="">
                    </span>
                </div>
                <div>
                    <h2 style="margin: 0; font-size: 1.5rem; padding: 0.5rem;">Order Confirmed</h2>
                    <p style="margin: 0; color: #666;">We hope you enjoy your food!</p>
                </div>
            </div>
            
            <div style="background:rgba(240, 232, 232, 0.62); border-radius: 0.3rem; padding: 1rem; margin: 1rem 0;">
    `;

  cart.forEach((item) => {
    modalContent += `
            <div style="display: flex; justify-content: space-between; align-items: center; padding: 0.5rem 0; border-bottom: 1px solid #ddd;font-family: helvetica;">
                <div style="display: flex; align-items: center; gap: 1rem;">
                    <img src="${item.image.mobile}" alt="${
      item.name
    }" style="width: 50px; height: 50px; border-radius: 0.5rem; object-fit: cover;">
                    <div>
                        <p style="margin: 0; font-weight: 600; color: #333; font-size: 0.9rem;">${
                          item.name
                        }</p>
                        <div style="display: flex; gap: 1rem; margin-top: 0.2rem;">
                            <span style="color: hsl(14, 86%, 42%); font-weight: 600; width:19px">${
                              item.quantity
                            }x</span>
                            <span style="color: #666;">@ $${item.price.toFixed(
                              2
                            )}</span>
                        </div>
                    </div>
                </div>
                <span style="font-weight: 600;">$${(
                  item.price * item.quantity
                ).toFixed(2)}</span>
            </div>
        `;
  });

  modalContent += `
            </div>
            
            <div style="display: flex; justify-content: space-between; align-items: center; margin: 1rem 0; padding-top: 1rem; font-family: helvetica;">
                <span>Order Total</span>
                <span style="font-size: 1rem; font-weight: 600;">$${total.toFixed(
                  2
                )}</span>
            </div>
            
            <button class="start-new-order" style="width: 100%; padding: 0.8rem; background: hsl(14, 86%, 42%); color: white; border: none; border-radius: 2rem; font-size: 1rem; font-weight: 600; cursor: pointer;font-family: helvetica;">Start New Order</button>
        </div>
    `;

  modal.innerHTML = modalContent;
  document.body.appendChild(modal);

  // Ajouter l'événement pour commencer une nouvelle commande
  modal.querySelector(".start-new-order").addEventListener("click", () => {
    startNewOrder();
    document.body.removeChild(modal);
  });

  // Fermer le modal en cliquant à l'extérieur
  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      document.body.removeChild(modal);
    }
  });
}

// Fonction pour commencer une nouvelle commande
function startNewOrder() {
  cart = [];
  updateCartDisplay();

  // Réinitialiser tous les boutons
  desserts.forEach((dessert) => {
    updateButtonState(dessert.id);
  });
}

// Initialisation
document.addEventListener("DOMContentLoaded", () => {
  // Ajouter les événements aux boutons "Add to Cart"
  document.querySelectorAll(".add").forEach((button) => {
    button.addEventListener("click", (e) => {
      e.preventDefault();

      // Si c'est un bouton avec quantité, ne pas traiter ici
      if (button.querySelector(".quantity-btn")) {
        return;
      }

      const dessert = findDessertByElement(button);
      if (dessert) {
        addToCart(dessert);
      }
    });
  });

  // Initialiser l'affichage du panier
  updateCartDisplay();
});