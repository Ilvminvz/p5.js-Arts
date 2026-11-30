function setup() {
  createCanvas(1080, 1080);
}

function draw() {
  background(10);
  stroke(255, 120);
  let t = millis() * 0.001;          // time in seconds

  
  for (let i = 0; i < 3000; i++) {
    // Break the maths into readable steps
    let angle = i * 0.1 + t;
    let radius = 50 + sin(i * 0.05 + t * 2) * 40;
    
    let x = width/2 + cos(angle) * radius + sin(i * 0.02) * 20;
    let y = height/2 + sin(angle * 1.5) * radius * 0.8;
    
    point(x, y);
  }
}