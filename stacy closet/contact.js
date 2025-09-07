function toggleMenu() {
  const nav = document.getElementById('navLinks');
  nav.classList.toggle('show');
}


  document.getElementById('contactForm').addEventListener('submit', function (e) {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  if (!name || !email || !message) {
    alert("Please fill in all fields.");
    return;
  }

  const phone = "237670475407";
  const text = `Hello, my name is ${name}.\n\nEmail: ${email}\n\nMessage:\n${message}`;
  const url = `https://wa.me/message/VM3TC7XOS6RZC1${phone}?text=${encodeURIComponent(text)}`;

  window.open(url, '_blank');
});