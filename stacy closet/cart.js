function toggleMenu() {
    const nav = document.getElementById('navLinks');
    nav.classList.toggle('show');
  }


  // Retrieve cart from localStorage or start new
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  const cartContainer = document.getElementById("cart-items");
  const clearCartBtn = document.getElementById("clear-cart");
  const whatsappBtn = document.getElementById("whatsapp-order");

  function renderCart() {
    cartContainer.innerHTML = "";
    if (cart.length === 0) {
      cartContainer.innerHTML = `<tr><td colspan="4">Your cart is empty.</td></tr>`;
      whatsappBtn.style.display = "none";
      return;
    }

    cart.forEach((item, index) => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td><img src="${item.image}" alt="${item.name}"></td>
        <td>${item.name}</td>
        <td>₦${item.price}</td>
        <td><button class="remove-btn" onclick="removeItem(${index})">Remove</button></td>
      `;
      cartContainer.appendChild(row);
    });

    whatsappBtn.style.display = "inline-block";
  }

  function removeItem(index) {
    cart.splice(index, 1);
    updateCart();
  }

  function updateCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
    renderCart();
  }

  clearCartBtn.addEventListener("click", () => {
    if (confirm("Clear all items?")) {
      cart = [];
      updateCart();
    }
  });

  whatsappBtn.addEventListener("click", () => {
    let message = "Hello, I’d like to order the following items:%0A";
    cart.forEach((item, index) => {
      message += `${index + 1}. ${item.name} - ₦${item.price}%0A`;
    });
    const whatsappURL = `https://wa.me/message/VM3TC7XOS6RZC1=${message}`;
    whatsappBtn.href = whatsappURL;
  });

  renderCart();