// app.js - Funcionalidad básica de SebasSoft

document.addEventListener("DOMContentLoaded", () => {
  // Navegación con scroll suave
  const links = document.querySelectorAll("nav ul li a");

  links.forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const sectionId = link.getAttribute("href");
      document.querySelector(sectionId).scrollIntoView({
        behavior: "smooth"
      });
    });
  });

  // Botón de contacto
  const contactoBtn = document.getElementById("contactoBtn");
  if (contactoBtn) {
    contactoBtn.addEventListener("click", () => {
      alert("✅ Gracias por contactar a SebasSoft. Muy pronto te responderemos.");
    });
  }

  // Mensaje en consola
  console.log("🚀 Bienvenido a SebasSoft - Tu mundo digital, más fácil con nosotros.");
});
