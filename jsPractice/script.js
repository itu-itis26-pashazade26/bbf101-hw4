const courseName = "BBF 101E";
let pickCount = 0;

const welcome = document.getElementById("welcome");
welcome.textContent = "Welcome to " + courseName + "!";

const names = ["Ayşe", "Mehmet", "Zeynep", "Can", "Elif"];
const tasks = ["answer a question", "read the code", "go to the board"];
const message = document.getElementById("message");
const pickBtn = document.getElementById("pick-btn");

function getRandomElement(array) {
  return array[Math.floor(Math.random() * array.length)];
}

function pickStudent() {
  pickCount++;
  const student = getRandomElement(names);
  const task = getRandomElement(tasks);
  message.textContent = pickCount + ". " + student + ", " + task;
}

pickBtn.addEventListener("click", pickStudent);

const colors = ["lightblue", "lightgreen", "pink", "lightyellow", "lavender"];
const colorBtn = document.getElementById("color-btn");
const colorMessage = document.getElementById("color-message");

colorBtn.addEventListener("click", () => {
  const color = getRandomElement(colors);
  document.body.style.backgroundColor = color;
  colorMessage.textContent = "Background: " + color;
});