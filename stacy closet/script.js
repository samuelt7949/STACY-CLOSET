
  function toggleMenu() {
    const nav = document.getElementById('navLinks');
    nav.classList.toggle('show');
  }

  document.getElementById("newsletter-form").addEventListener("submit", function(event) {
    event.preventDefault();

    emailjs.sendForm("service_2t2dcja", "template_s5x6gft", this)
      .then(function(response) {
        document.getElementById("newsletter-message").textContent = "✅ Thanks for subscribing!";
      }, function(error) {
        document.getElementById("newsletter-message").textContent = "❌ Subscription failed. Please try again.";
        console.error("FAILED...", error);
      });

    this.reset();
  });

    function revealOnScroll() {
      let reveals = document.querySelectorAll(".reveal");
      for (let i = 0; i < reveals.length; i++) {
        let windowHeight = window.innerHeight;
        let elementTop = reveals[i].getBoundingClientRect().top;
        let elementVisible = 100;
        if (elementTop < windowHeight - elementVisible) {
          reveals[i].classList.add("active");
        }
      }
    }
    window.addEventListener("scroll", revealOnScroll);
    revealOnScroll();