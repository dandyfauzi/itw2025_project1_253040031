const links = document.querySelectorAll("nav a");

links.forEach(link => {
  link.addEventListener("click", e => {
    const targetId = link.getAttribute("href");

    if (targetId.startsWith("#")) {
      e.preventDefault();

      const target = document.querySelector(targetId);
      const offset = 80; // tinggi navbar
      const position = target.offsetTop - offset;

      window.scrollTo({
        top: position,
        behavior: "smooth"
      });
    }
  });
});

document.querySelectorAll('.contact-actions button').forEach(btn => {
    btn.onclick = () => {
        const name = nameInput.value.trim();
        const email = emailInput.value.trim();
        const message = messageInput.value.trim();

        if (!name || !email || !message) return alert('Isi semua kolom.');

        const text = `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`;

        if (btn.dataset.type === 'whatsapp')
            window.open(`https://wa.me/6282116156486?text=${encodeURIComponent(text)}`);

        if (btn.dataset.type === 'email')
            location.href = `mailto:dandyfauzi51@gmail.com?subject=Portfolio Contact&body=${encodeURIComponent(text)}`;
    };
});

const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  menuToggle.classList.toggle("active");   // animasi burger
  navLinks.classList.toggle("active");     // buka/tutup menu
});