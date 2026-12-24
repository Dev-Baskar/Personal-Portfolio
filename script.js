function toggleMenu() {
  const menu = document.getElementById('mobileMenu');
  const toggle = document.getElementById('menuToggle');
  const isOpen = menu.classList.toggle('show');
  toggle.classList.toggle('open', isOpen);
  toggle.setAttribute('aria-expanded', String(isOpen));
  toggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
}

const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
  let currentSection = null;
  let scrollPos = window.pageYOffset + window.innerHeight / 2;

  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionBottom = sectionTop + section.offsetHeight;

    if (scrollPos >= sectionTop && scrollPos < sectionBottom) {
      currentSection = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");
    if (currentSection && link.getAttribute("href") === "#" + currentSection) {
      link.classList.add("active");
    }
  });
});

document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("contactForm");
  const submitBtn = document.getElementById("submitBtn");
  const statusMsg = document.getElementById("submitStatus");

  if (!form || !submitBtn || !statusMsg) return;

  const defaultButtonHTML = submitBtn.innerHTML;

  form.addEventListener("submit", async function (e) {
    e.preventDefault();

    if (!form.reportValidity() || submitBtn.disabled) return;

    const emailjsClient = window.emailjs;
    if (!emailjsClient || typeof emailjsClient.send !== "function") {
      statusMsg.textContent = "The email service could not load. Check your internet connection and try again.";
      statusMsg.classList.remove("success");
      statusMsg.classList.add("error");
      return;
    }

    const name = form.elements.namedItem("name").value.trim();
    const email = form.elements.namedItem("email").value.trim();
    const message = form.elements.namedItem("message").value.trim();

    if (!name || !email || !message) return;

    submitBtn.disabled = true;
    submitBtn.classList.add("loading");
    submitBtn.innerText = "Sending...";
    statusMsg.textContent = "";
    statusMsg.classList.remove("error", "success");

    try {
      const response = await emailjsClient.send(
        "service_m9yn5zq",
        "template_vxpeqjj",
        {
          name,
          email,
          message,
          from_name: name,
          from_email: email,
          reply_to: email,
          user_name: name,
          user_email: email
        },
        { publicKey: "MLZoQ4Nyhq7_XygOS" }
      );

      if (response && response.status === 200) {
        statusMsg.textContent = "Message sent successfully!";
        statusMsg.classList.add("success");
        form.reset();
      } else {
        throw new Error("Email service returned an unexpected response.");
      }
    } catch (error) {
      console.error("EmailJS send failed:", error);
      const detail = error && (error.text || error.message);
      statusMsg.textContent = detail
        ? "Message could not be sent: " + detail
        : "Message could not be sent. Please try again.";
      statusMsg.classList.add("error");
    } finally {
      submitBtn.disabled = false;
      submitBtn.classList.remove("loading");
      submitBtn.innerHTML = defaultButtonHTML;
    }
  });
});
