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

    if (!window.emailjs || typeof window.emailjs.sendForm !== "function") {
      statusMsg.textContent = "Unable to connect to the message service. Check your internet connection and try again.";
      statusMsg.classList.add("error");
      return;
    }

    submitBtn.disabled = true;
    submitBtn.classList.add("loading");
    submitBtn.innerText = "Sending...";
    statusMsg.textContent = "";
    statusMsg.classList.remove("error", "success");

    try {
      await window.emailjs.sendForm("service_m9yn5zq", "template_vxpeqjj", form);
      statusMsg.textContent = "Message sent successfully!";
      statusMsg.classList.add("success");
      form.reset();
    } catch (error) {
      console.error("EmailJS send failed:", error);
      statusMsg.textContent = "Message could not be sent. Please check your connection and try again.";
      statusMsg.classList.add("error");
    } finally {
      submitBtn.disabled = false;
      submitBtn.classList.remove("loading");
      submitBtn.innerHTML = defaultButtonHTML;
    }
  });
});
