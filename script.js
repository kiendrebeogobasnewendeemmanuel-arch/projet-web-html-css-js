// Changer de thème
  const btn1 = document.getElementById("btn1");
  const btn2 = document.getElementById("btn2");

  btn1.onclick = ()=> document.body.style.backgroundColor = "#ffffff"
  btn2.onclick = ()=> document.body.style.backgroundColor = "#121212"

// validation de formulaire de contact


document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  const confirmation = document.getElementById("confirmation");

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (name === "") {
    alert("Le nom ne peut pas être vide.");
    return;
  }

  if (!emailRegex.test(email)) {
    alert("Email invalide.");
    return;
  }

  if (message.length < 10) {
    alert("Le message doit contenir au moins 10 caractères.");
    return;
  }

  confirmation.textContent = "✅ Message envoyé avec succès !";
  confirmation.style.color = "green";
});


//bouton de retour
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  backToTop.style.display = window.scrollY > 200 ? "block" : "none";
});

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

//l'heure
function updateClock() {
  const now = new Date();
  const time = now.toLocaleTimeString();
  document.getElementById("clock").textContent = time;
}



