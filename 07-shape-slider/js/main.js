// get shape & sliders
const shape = document.getElementById("shape");
const widthSlider = document.getElementById("widthSlider");
const heightSlider = document.getElementById("heightSlider");
const radiusSlider = document.getElementById("radiusSlider");
const rotateSlider = document.getElementById("rotateSlider");
const downloadBtn = document.getElementById("downloadButton");

// function to style shape depending on slider values
function updateShape() {
  const w = widthSlider.value;
  const h = heightSlider.value;
  const r = radiusSlider.value;
  const rot = rotateSlider.value;

  shape.style.width = w + "px";
  shape.style.height = h + "px";
  shape.style.borderRadius = r + "px";
  shape.style.transform = `rotate(${rot}deg)`;
}

// event listeners for sliders
widthSlider.addEventListener("input", updateShape);
heightSlider.addEventListener("input", updateShape);
radiusSlider.addEventListener("input", updateShape);
rotateSlider.addEventListener("input", updateShape);

// initial draw
updateShape();

// Export as PNG with transparent background (using html2canvas)
downloadBtn.addEventListener("click", async () => {
  const canvas = await html2canvas(shape, { backgroundColor: null });
  const link = document.createElement("a");
  link.download = "shape.png";
  link.href = canvas.toDataURL("image/png");
  link.click();
});
