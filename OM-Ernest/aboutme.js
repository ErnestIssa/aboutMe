document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("surpriseBtn");
  const msg = document.getElementById("surpriseMsg");

  const messages = [
    "Keep pushing forward, Ernest! ",
    "Every challenge is a chance to grow ",
    "Code. Train. Repeat. ",
    "Your journey to Fullstack Developer starts now! ",
    "Discipline in the gym = discipline in life "
  ];

  btn.addEventListener("click", () => {
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    msg.textContent = randomMessage;
    msg.classList.remove("hidden");
  });
});
