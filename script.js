const ctaButton = document.getElementById("cta-button");
const benefitsSection = document.getElementById("benefits");

if (ctaButton && benefitsSection) {
  ctaButton.addEventListener("click", () => {
    benefitsSection.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}
