// ==============================================
// script.js — Controls BEHAVIOR (what happens)
// ==============================================
// JavaScript makes your page interactive.
// Without it, HTML + CSS are like a beautiful poster.
// With it, the poster comes alive.
// ==============================================

// Step 1: Find the elements we want to work with
// document.getElementById looks through the HTML and finds the element with that id
const button = document.getElementById("magic-button");
const heading = document.getElementById("heading");

// We'll track whether the celebration has already happened
let hasCelebrated = false;

// Step 2: Listen for a click on the button
// When someone clicks, run the function inside
button.addEventListener("click", function () {
  // Only celebrate the first time
  if (hasCelebrated) return;
  hasCelebrated = true;

  // --- Change the heading text ---
  heading.textContent = "You Did It! \u{1F389}";

  // --- Add the "celebrate" class to trigger CSS animations ---
  heading.classList.add("celebrate");

  // Also change the glow effect behind the card
  const glow = document.querySelector(".glow");
  glow.classList.add("celebrate");

  // --- Change the button to show it worked ---
  button.textContent = "\u{2728} Amazing!";
  button.style.background = "linear-gradient(135deg, #10B981, #059669)";
  button.style.boxShadow = "0 0 25px rgba(16, 185, 129, 0.5), 0 4px 15px rgba(0, 0, 0, 0.3)";
  button.style.cursor = "default";

  // --- Launch the confetti! ---
  createConfettiBurst();
});

// ==============================================
// Confetti Effect
// ==============================================
// This creates small colorful circles that burst out
// from the button and float away. Each "particle" is
// just a tiny <div> element with CSS animation.
// ==============================================

function createConfettiBurst() {
  // The confetti colors — a cheerful palette
  const colors = [
    "#7C3AED", // purple
    "#3B82F6", // blue
    "#10B981", // green
    "#F59E0B", // amber
    "#EF4444", // red
    "#EC4899", // pink
    "#FDE047", // yellow
    "#A78BFA", // light purple
  ];

  // Where is the button on screen? We'll launch particles from there.
  const rect = button.getBoundingClientRect();
  const originX = rect.left + rect.width / 2;
  const originY = rect.top + rect.height / 2;

  // Create 40 particles for a satisfying burst
  const particleCount = 40;

  for (let i = 0; i < particleCount; i++) {
    // Create a new <div> element for each particle
    const particle = document.createElement("div");
    particle.classList.add("particle");

    // Pick a random color from our palette
    particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];

    // Give it a random size between 5px and 12px
    const size = Math.random() * 7 + 5;
    particle.style.width = size + "px";
    particle.style.height = size + "px";

    // Some particles are squares, some are circles — more variety
    if (Math.random() > 0.5) {
      particle.style.borderRadius = "3px";
    }

    // Start at the button's center position
    particle.style.left = originX + "px";
    particle.style.top = originY + "px";

    // --- Calculate a random trajectory ---
    // Each particle flies in a different direction
    const angle = (Math.PI * 2 * i) / particleCount + (Math.random() - 0.5) * 0.5;
    const velocity = Math.random() * 120 + 80; // how far it flies
    const driftX = Math.cos(angle) * velocity;  // horizontal distance
    const peakY = -(Math.random() * 180 + 100); // how high it goes (negative = up)
    const endY = Math.random() * 200 + 100;     // where it lands (positive = below start)

    // Pass these values to CSS via custom properties (--variables)
    particle.style.setProperty("--drift-x", driftX + "px");
    particle.style.setProperty("--peak-y", peakY + "px");
    particle.style.setProperty("--end-x", driftX * 1.5 + "px");
    particle.style.setProperty("--end-y", endY + "px");

    // Each particle has a slightly different duration for natural feel
    const duration = Math.random() * 0.8 + 1.0;
    particle.style.animationDuration = duration + "s";

    // Stagger the start slightly so they don't all launch at once
    particle.style.animationDelay = Math.random() * 0.15 + "s";

    // Add the particle to the page
    document.body.appendChild(particle);

    // Remove the particle after its animation finishes (clean up)
    setTimeout(function () {
      particle.remove();
    }, (duration + 0.15) * 1000);
  }
}
