function setup() {
  createCanvas(400, 400);
  stroke(255, 100);
  strokeWeight(1);
}

function draw() {
  background(9);
  let t = frameCount * 0.03;          // time

    for (let i = 0; i < 8000; i++) {
    // Heavy maths – this is the style of the original post
    let m = i % 16;
    let d = mag(
      7 * cos(i * 0.05) * sin(i * 0.03),
      7 * cos(i * 0.03) * cos(i * 0.05)
    ) / 9 + 1 - sin(t + m) / 3;
    
    let c = d / 32 - t / 36 + m;
    let p = d - d / 2 * sin(d * d - t - m);
    
    let x = 99 * sin(c) + 7 * cos(i * 0.05) * sin(i * 0.03) * p + 200;
    let y = 99 * sin(c * 6) * cos(c * 2) + 7 * cos(i * 0.03) * cos(i * 0.05) * p + 200;
    
    point(x, y);
  }

}
