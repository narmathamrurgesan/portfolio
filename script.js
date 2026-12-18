
const sparkleContainer = document.getElementById("sparkles");

// Create animated sparkles
function createSparkles() {
  for (let i = 0; i < 60; i++) {
    const sparkle = document.createElement("span");

    sparkle.className = "sparkle";
    sparkle.innerHTML = "✦";

    sparkle.style.left = Math.random() * 100 + "%";
    sparkle.style.top = Math.random() * 100 + "%";
    sparkle.style.fontSize = (Math.random() * 12 + 5) + "px";
    sparkle.style.animationDelay = Math.random() * 3 + "s";
    sparkle.style.animationDuration = (Math.random() * 3 + 2) + "s";

    sparkleContainer.appendChild(sparkle);
  }
}

createSparkles();

// Smooth reveal animation
const sections = document.querySelectorAll(
  "section:not(.hero), footer"
);

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, {
  threshold: 0.15
});

sections.forEach(section => {
  section.style.opacity = "0";
  section.style.transform = "translateY(30px)";
  section.style.transition = "all 0.8s ease";
  observer.observe(section);
});

// Console welcome message
console.log("✨ Welcome to my Sparkle Portfolio! ♡");
