const helloButton = document.getElementById("hello-button");
const greeting = document.getElementById("greeting");
const currentYear = document.getElementById("current-year");

helloButton.addEventListener("click", function () {
  greeting.textContent = "Thanks for stopping by! Feel free to explore my projects.";
});

currentYear.textContent = new Date().getFullYear();
