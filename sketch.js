let wallpaper;
let aqua;
let citrus;
let neon;
let currentPhoto = "aqua";

let aquaText = "Frutiger Aero: This project shows off a collage in the style of Frutiger aero. This is going to be animated and displayed in my senior show!";
let citrusText = "Frutiger DORFic: a very tangerine style of Frutiger, it's very orange and bubbly. This style will also be used in my senior show.";
let neonText = "Frutiger Metro: it has the same style as those music videos in Just Dance with very neon colors and also having a cutout of someone in a pose that resembles a dance.";
let bubbleXs = [];
let bubbleYs = [];
let bubbleSizes = [];


async function setup() {
  canvas = createCanvas(640, 480);
  canvas.parent("sketch-holder");
  frameRate(60);
  wallpaper = await loadImage("./assets/xp-desktop.jpg");
  aqua = await loadImage("./assets/aero-hero.jpg");
  citrus = await loadImage("./assets/citrus.jpg");
  neon = await loadImage("./assets/neon-dj.jpg");

  //creates 25 bubbles on screen at all times
  for (let i = 0; i < 25; i++) {
    bubbleXs[i] = random(640);
    bubbleYs[i] = random(480);
    bubbleSizes[i] = random(15, 50);
  }
}

function draw() {
  image(wallpaper, 0, 0, 640, 480);
  photo();
  description();
  bubbles();

  
}

//places the images
function photo() {
  if (currentPhoto == "aqua") {
    image(aqua, 283, 131, 341, 232);
  }
  if (currentPhoto == "citrus") {
    image(citrus, 283, 131, 341, 232);
  }
  if (currentPhoto == "neon") {
    image(neon, 283, 131, 341, 232);
  }
}

//image description text
function description() {
  noStroke();
  fill(0);
  textSize(11);
  if (currentPhoto == "aqua") {
    text(aquaText, 6, 265, 85, 175);
  }
  if (currentPhoto == "citrus") {
    text(citrusText, 6, 265, 85, 175);
  }
  if (currentPhoto == "neon") {
    text(neonText, 6, 265, 85, 175);
  }
}

//array and 4loop for bubbles
function bubbles() {
  for (let i = 0; i < 25; i++) {
    bubbleDraw(bubbleXs[i], bubbleYs[i], bubbleSizes[i]);

    bubbleYs[i] = bubbleYs[i] - 1;
    if (bubbleYs[i] < 0) {
      bubbleYs[i] = 480;
    }
  }
}

//flips through the images
function mousePressed() {
  if (mouseX > 283 && mouseX < 624) {
    if (mouseY > 131 && mouseY < 363) {
      if (currentPhoto == "aqua") {
        currentPhoto = "citrus";
      } else if (currentPhoto == "citrus") {
        currentPhoto = "neon";
      } else {
        currentPhoto = "aqua";
      }
    }
  }
}

//draws the bubbles themselves
function bubbleDraw(x,y, size) {
  stroke(255);
  strokeWeight(1);
  fill(255, 255, 255, 40);
  circle(x, y, size);

  noStroke();
  fill(255);
  ellipse(x-5, y-5, 8, 4);
}
