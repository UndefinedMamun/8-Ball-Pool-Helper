// p5 can not be executed the normal "global" way
// Instead a sketch instance has to be manually created
// This is done with the closure below

var sketch = function (p5) {
  var canvas;
  var showLines = false;

  // setup canvas
  p5.setup = function () {
    console.log('p5 running');
    canvas = p5.createCanvas(p5.windowWidth, p5.windowHeight);
    canvas.style('pointer-events', 'none');
    canvas.style('z-index', '2147483647'); // Max z-index
    canvas.position(offsetLeft, offsetTop); // Reset offsets to 0 for debugging
    p5.clear();
    p5.noFill();
    p5.noLoop();
    p5.stroke(255, 30);
  }

  // Table layout configuration
  // Adjust these values to match the actual position of the table inside the game frame
  var tableX = 110;  // approximate Left padding
  var tableY = 180;  // approximate Top padding (header height)
  var tableW = 684; // approximate table Width
  var tableH = 354; // approximate table Height (usually width/2)

  // draw the guidelines
  p5.draw = function () {
    p5.clear();

    if (showLines) {
      // set stroke weight
      p5.strokeWeight(2);
      // set transparency
      p5.stroke(255, 30);

      // Top Pockets
      p5.line(tableX + 3, tableY + 3, p5.mouseX, p5.mouseY); // Top-Left
      p5.line(tableX + tableW / 2, tableY - 2, p5.mouseX, p5.mouseY); // Top-Middle
      p5.line(tableX + tableW - 3, tableY + 2, p5.mouseX, p5.mouseY); // Top-Right

      // Bottom Pockets
      p5.line(tableX + 3, tableY + tableH - 3, p5.mouseX, p5.mouseY); // Bottom-Left
      p5.line(tableX + tableW / 2, tableY + tableH + 3, p5.mouseX, p5.mouseY); // Bottom-Middle
      p5.line(tableX + tableW - 3, tableY + tableH - 3, p5.mouseX, p5.mouseY); // Bottom-Right

      // Draw circles at pocket positions for visual debugging
      p5.ellipse(tableX + 3, tableY + 3, 37); // Top-Left (Corner)
      p5.ellipse(tableX + tableW / 2, tableY - 4, 35); // Top-Middle
      p5.ellipse(tableX + tableW - 3, tableY + 3, 38); // Top-Right (Corner)

      p5.ellipse(tableX + 3, tableY + tableH - 3, 37); // Bottom-Left (Corner)
      p5.ellipse(tableX + tableW / 2, tableY + tableH + 4, 35); // Bottom-Middle
      p5.ellipse(tableX + tableW - 3, tableY + tableH - 3, 38); // Bottom-Right (Corner)

      // increase the transparency of the circle
      p5.stroke(255, 100);
      p5.ellipse(p5.mouseX, p5.mouseY, 16);
    }
  }
  // change the layout if mouse is moved and SHIFT key is pressed
  p5.mouseMoved = function () {
    if (showLines) {
      p5.draw();
    }
  }

  p5.keyPressed = function () {
    if (p5.keyCode === p5.SHIFT) {
      showLines = !showLines;
      if (showLines) {
        canvas.style('pointer-events', 'auto');
        p5.draw();
      } else {
        canvas.style('pointer-events', 'none');
        p5.clear();
      }
    }
  }

  // keyReleased removed as it is no longer needed for Shift toggle




}
// find the game element and its position
var offsetTop = 0;
var offsetLeft = 0;

function waitForElement() {
  var gameElement = document.getElementById('iframe-game');

  if (gameElement) {
    console.log("8 Ball Pool Helper: Element #iframe-game found! Starting overlay.");
    var bodyRect = document.body.getBoundingClientRect();
    var elemRect = gameElement.getBoundingClientRect();
    offsetTop = elemRect.top - bodyRect.top;
    offsetLeft = elemRect.left - bodyRect.left;

    // The above function closure is passed into a p5 object constructor
    // this starts the sketch.
    var myp5 = new p5(sketch);
  } else {
    console.log("8 Ball Pool Helper: Waiting for #iframe-game...");
    setTimeout(waitForElement, 500);
  }
}

waitForElement();
