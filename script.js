"use strict";

function getRandomColor() {
  const letters = "0123456789ABCDEF";

  let color = "#";

  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }

  return color;
}

function createGrid(size) {
  const container = document.querySelector(".container");
  container.innerHTML = "";

  let itemSize = 100 / size;

  for (let i = 0; i < size * size; i++) {
    let newDiv = document.createElement("div");
    newDiv.style.width = `${itemSize}%`;
    newDiv.style.height = `${itemSize}%`;

    newDiv.addEventListener("mouseenter", () => {
      newDiv.style.background = getRandomColor();
    });
    container.appendChild(newDiv);
  }
}

const btn = document.querySelector(".btn");

function setSize() {
  let size = Number(
    prompt(
      `Enter the size of the Grid\nno more than 100 and not less than 1
    `,
      16,
    ),
  );

  if (size > 100) size = 100;
  else if (size < 1) size = 1;

  return size;
}

createGrid(16);

btn.addEventListener("click", () => {
  const gridSize = setSize();

  createGrid(gridSize);
});
