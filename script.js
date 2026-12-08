const themeButton = document.getElementById("themeButton");
const year = document.getElementById("year");

year.textContent = new Date().getFullYear();

themeButton.addEventListener("click", () => {
  const isLight = document.body.classList.toggle("light");
  themeButton.textContent = isLight ? "☀️" : "🌙";
});
