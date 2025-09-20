let currentColor;

function setup() {
  createCanvas(windowWidth, windowHeight);
  background(240);
  strokeWeight(20);
}

function mousePressed() {
  // Pick a new random color at the start of each stroke
  currentColor = color(random(255), random(255), random(255));
}

function draw() {
  if (mouseIsPressed) {
    stroke(currentColor);
    line(mouseX, mouseY, pmouseX, pmouseY);
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  background(240); // Optional: reset background when resizing
}
