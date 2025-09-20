const grid = document.getElementById("grid");
const cols = 10;
const rows = 10;
const sizeSlider = document.getElementById("sizeSlider");

// build grid
for (let i = 0; i < cols * rows; i++) {
  const cell = document.createElement("div");

  // toggle selection
  cell.classList.add("cell");
  cell.addEventListener("click", () => {
    cell.classList.toggle("active");
  });

  // rotation
  const sizeValue = sizeSlider.value;
  cell.style.transform = `rotate(${i * sizeValue}deg)`;

  grid.appendChild(cell);
}

// update rotation on slider change
sizeSlider.addEventListener("input", () => {
  const sizeValue = sizeSlider.value;
  const cells = document.querySelectorAll(".cell");
  cells.forEach((cell, i) => {
    cell.style.transform = `rotate(${i * sizeValue}deg)`;
  });
});
