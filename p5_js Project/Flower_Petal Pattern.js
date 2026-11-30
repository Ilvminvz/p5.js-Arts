function setup() {
  createCanvas(400, 400);
  stroke(255, 180);
  noFill();
}

function draw() {
  background(10, 30); // slight trail effect
  translate(width/2, height/2);
  let t = frameCount * 0.02;          // time

  
  for (let i = 0; i < 12; i++) {
    // Maths for each petal
    let angle = i * TWO_PI / 12 + t;
    let radius = 80 + sin(t * 2 + i) * 30;
    
    let x = cos(angle) * radius;
    let y = sin(angle) * radius;
    
    // Draw a small petal shape
    beginShape();
    for (let a = 0; a < TWO_PI; a += 0.3) {
      let r = 15 + sin(a * 3) * 8;
      vertex(x + cos(a) * r, y + sin(a) * r);
    }
    endShape(CLOSE);
  }
}
