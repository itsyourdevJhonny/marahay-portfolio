function showTab(id, btn) {
  document
    .querySelectorAll(".panel")
    .forEach((p) => p.classList.remove("active"));
  document
    .querySelectorAll(".tab")
    .forEach((t) => t.classList.remove("active"));
  document.getElementById(id).classList.add("active");
  if (btn) btn.classList.add("active");
  document.getElementById("project-count").textContent =
    document.querySelectorAll("#" + id + " .project-card").length +
    " projects in this category";
}
function filterGallery(cat, btn) {
  document
    .querySelectorAll(".filter")
    .forEach((b) => b.classList.remove("active"));
  if (btn) btn.classList.add("active");
  document.querySelectorAll(".gallery-item").forEach((el) => {
    el.style.display =
      cat === "all" || el.dataset.cat === cat ? "block" : "none";
  });
}
document.getElementById("year").textContent = new Date().getFullYear();

// Contact form — no alert(), no page reload
const contactForm = document.getElementById("contactForm");
if (contactForm) {
  const contactNote = document.getElementById("contactNote");
  const contactSubmit = document.getElementById("contactSubmit");

  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("contactName").value.trim();
    const email = document.getElementById("contactEmail").value.trim();
    const message = document.getElementById("contactMessage").value.trim();

    // Simple validation
    if (!name || !email || !message) {
      contactNote.textContent = "Please fill in your name, email, and message.";
      contactNote.className = "form-note error";
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      contactNote.textContent = "Please enter a valid email address.";
      contactNote.className = "form-note error";
      return;
    }

    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`,
    );

    contactNote.textContent = `Thanks, ${name}! Opening your email app to send your message...`;
    contactNote.className = "form-note success";
    contactSubmit.textContent = "Message Ready ✓";
    contactSubmit.disabled = true;

    window.location.href = `mailto:jhonleemarahay@gmail.com?subject=${subject}&body=${body}`;

    setTimeout(() => {
      contactForm.reset();
      contactSubmit.textContent = "Send Message";
      contactSubmit.disabled = false;
    }, 4000);
  });
}
