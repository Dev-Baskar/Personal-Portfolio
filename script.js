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
  const recipient = "baskar13008@gmail.com";

  function openEmailFallback() {
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    const subject = encodeURIComponent("Portfolio contact message from " + name);
    const body = encodeURIComponent(
      "Name: " + name + "\n" +
      "Email: " + email + "\n\n" +
      "Message:\n" + message
    );

    statusMsg.textContent = "Opening your email app... Tap Send there to deliver your message.";
    window.location.href = "mailto:" + recipient + "?subject=" + subject + "&body=" + body;
    submitBtn.classList.remove("loading");
    submitBtn.innerHTML = defaultButtonHTML;
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    if (!form.reportValidity()) return;

    submitBtn.classList.add("loading");
    submitBtn.innerText = "Sending...";
    statusMsg.textContent = "";

    // EmailJS is used when its SDK is available. Android falls back to
    // the device's email app if the SDK or service cannot send the message.
    if (!window.emailjs || typeof window.emailjs.sendForm !== "function") {
      openEmailFallback();
      return;
    }

    window.emailjs.sendForm("service_m9yn5zq", "template_vxpeqjj", form)
      .then(() => {
        submitBtn.classList.remove("loading");
        submitBtn.innerHTML = defaultButtonHTML;
        statusMsg.textContent = "👍 Message sent successfully!";
        form.reset();

        setTimeout(() => {
          statusMsg.textContent = "";
        }, 5000);
      })
      .catch((error) => {
        console.error("EmailJS send failed; opening email fallback.", error);
        openEmailFallback();
      });
  });
});
