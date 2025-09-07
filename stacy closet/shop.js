function toggleMenu() {
  const nav = document.getElementById('navLinks');
  nav.classList.toggle('show');
}

// Scroll-to-top logic
const scrollTopBtn = document.getElementById("scrollTopBtn");

window.addEventListener("scroll", () => {
  if (document.body.scrollTop > 100 || document.documentElement.scrollTop > 100) {
    scrollTopBtn.classList.add("show");
  } else {
    scrollTopBtn.classList.remove("show");
  }
});

scrollTopBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});


function showCategory(categoryId, button) {
  // Remove 'show' from all categories
  document.querySelectorAll('.category-content').forEach(cat => {
    cat.classList.remove('show');
    cat.classList.add('hidden');
  });

  // Show selected category
  const selectedCategory = document.getElementById(categoryId);
  if (selectedCategory) {
    selectedCategory.classList.remove('hidden');
    selectedCategory.classList.add('show');
  }

  // Remove active from all buttons
  document.querySelectorAll('.category-btn').forEach(btn => {
    btn.classList.remove('active');
  });

  // Add active to clicked button
  if (button) button.classList.add('active');
}

// On load, show Men's wear by default
window.onload = () => {
  showCategory('men', document.querySelector('.category-btn'));
};

function changeImage(thumb) {
  const gallery = thumb.closest('.image-gallery');
  const mainImage = gallery.querySelector('.display-image');
  const priceElem = thumb.closest('.product-card').querySelector('.price');

  // Set new image and price
  mainImage.src = thumb.src;
  const newPrice = thumb.getAttribute('data-price');
  if (priceElem && newPrice) {
    priceElem.innerText = newPrice;
  }

  // Update active state
  gallery.querySelectorAll('.thumb').forEach(img => img.classList.remove('active'));
  thumb.classList.add('active');
}


function addToCartAndRedirect(button) {
  const card = button.closest('.product-card');
  const name = card.querySelector('.product-name')?.innerText || '';

  // Remove ₦ and trim price before saving
  let rawPrice = card.querySelector('.price')?.innerText || '';
  let cleanPrice = rawPrice.replace(/₦/g, '').trim(); // e.g., "18,000"
  
  // Format price for display in cart
  const formattedPrice = `₦${cleanPrice}`;

  // Get the selected (active) thumbnail image
  const activeThumb = card.querySelector('.thumbnail-row img.active');
  const image = activeThumb?.src || '';

  const product = { name, price: cleanPrice, image };

  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  cart.push(product);
  localStorage.setItem('cart', JSON.stringify(cart));

  // WhatsApp message
  const message = `I'm interested in ${name} - Price: ₦${cleanPrice}`;
  const phone = "2348134712140";
  const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

  window.open(url, '_blank');
}