function setup() {
  createCanvas(400, 400);
}

function draw() {
  background(220);
  let t = frameCount * 0.05;          // time
  let x = width/2 + cos(t) * 100;
  let y = height/2 + sin(t) * 80;

  fill(255);
  noStroke();
  circle(x, y, 30);
}
