const header = document.querySelector("header");
const main = document.querySelector("main");
const footer = document.querySelector("footer");

header.innerHTML = `
  <h1>My Task List</h1>
  <p>Manage your items below:</p>
`;

main.innerHTML = `
  <article>
    <button id="addBtn">Add</button>
    <button id="deleteSelectedBtn">Delete Selected</button>
    <ul id="taskList"></ul>
  </article>
`;

footer.innerHTML = `<small>Built with JavaScript</small>`;

const taskList = document.querySelector("#taskList");
const starterItems = [
  "Learn arrow functions",
  "Test in browser",
  "Build a mini app",
];

const addItem = (text) => {
  const li = document.createElement("li");
  const sp = document.createElement("span");

  sp.textContent = text;
  li.innerHTML = `
    <input type="checkbox" />    
    <button class="star-btn">☆</button>
    <button class="delete-btn">🗑️</button>
  `;
  li.append(sp);

  const starBtn = li.querySelector(".star-btn");
  const textSpan = li.querySelector("span");

  starBtn.addEventListener("click", () => {
    const isStarred = starBtn.textContent === "★";
    starBtn.textContent = isStarred ? "☆" : "★";
    textSpan.style.fontWeight = isStarred ? "normal" : "bold";
  });

  taskList.appendChild(li);
};

const addBtn = document.querySelector("#addBtn");
addBtn.addEventListener("click", () => {
  const newItemText = prompt("Enter a new task:");
  if (newItemText) {
    addItem(newItemText);
  }
});

const deleteSelectedBtn = document.querySelector("#deleteSelectedBtn");
deleteSelectedBtn.addEventListener("click", () => {
  const selectedItems = taskList.querySelectorAll(
    "input[type='checkbox']:checked",
  );
  selectedItems.forEach((item) => item.parentElement.remove());
});

starterItems.forEach((item) => addItem(item));
