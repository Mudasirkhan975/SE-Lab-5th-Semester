class boids {
  constructor(x, y) {
    // Create an instance of the boid at a random poistion in the canvas
    this.position = createVector(x, y);
    // Steer the boid in a random direction
    this.velocity = p5.Vector.random2D();
    // Set the speed of the boid to a random value between 2 and 4
    if (windowWidth < 600) {
      this.velocity.setMag(random(2, 4));
      this.maxForce = 0.5;
      this.maxSpeed = 10;
    } else if (windowWidth < 1100) {
      this.velocity.setMag(random(5, 10));
      this.maxForce = 1;
      this.maxSpeed = 15;
    } else {
      this.velocity.setMag(random(5, 15));
      this.maxForce = 1.5;
      this.maxSpeed = 20;
    }
    this.maxVelocity = 6; // Maximum speed allowed for boid

    this.acceleration = createVector(0, 0); // Start with no acceleration. Accerleration will be changes based on the 3 rules
    // this.maxAcceleration = 0.5; // Maximum acceleration allowed for boid
    this.color = color(random(100, 255), random(100, 255), random(100, 255)); // Random color for the boid
  }
  // what will be displayed on the canvas
  show() {
    // Sets the radius/Diameter of the boid
    strokeWeight(1);
    stroke(this.color); // Sets the outline color of the boid stroke(r, g, b)
    // Set the color of the boid at random in the middle

    // Drawing an eclipse type shape
    fill(this.color);
    circle(this.position.x, this.position.y, 20); // small 10 large 20
    // Draw rectangle

    push();
    translate(this.position.x, this.position.y);
    rotate(this.velocity.heading() - PI / 2); // Negate the angle by 90 degree to point to the other direction
    fill(this.color);
    rect(-2, 8, 5, 12.4); //small 2.5 6.2 large 5 12.4
    pop();
  }

  update() {
    // Update the position of the boid based on its velocity and acceleration
    this.position.add(this.velocity);
    this.velocity.add(this.acceleration);
    this.velocity.limit(this.maxSpeed); // Limit the speed of the boid
    this.acceleration.mult(0); // Reset acceleration to 0 each frame
  }

  edge() {
    // If the boid goes off the edge it will appear on the other side of the edge
    if (this.position.x > width) {
      this.position.x = 0;
    } else if (this.position.x < 0) {
      this.position.x = width;
    }
    if (this.position.y > height) {
      this.position.y = 0;
    } else if (this.position.y < 0) {
      this.position.y = height;
    }
  }
}
