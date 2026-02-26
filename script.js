console.log("script.js is running ✅");

let bubbles = [];

class Bubble {

    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.speed = 2;
      }
    
      show() {
        noFill();
        stroke(0);
        ellipse(this.x, this.y, 40);
      }

      move() {
        this.y += this.speed;
        
        if (this.y > height || this.y < 0) {
            this.speed *= -1;
        }
      }

  }

function setup() {
    createCanvas(500, 500);
    background('pink');
    for (let i = 0; i < 10; i++) {
        bubbles.push(new Bubble(random(width), random(height)));
      }
  }
  
function draw() {
    background(220);

    for (let i = 0; i < bubbles.length; i++) {
        bubbles[i].move();
        bubbles[i].show();
      }

  }
