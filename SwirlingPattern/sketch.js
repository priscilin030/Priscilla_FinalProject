/* DN1010 Experimental Interaction, Priscilla Lin
 * Final Project
 * Generative swirling pattern:https://editor.p5js.org/ndeji69/sketches/EA17R4HHa
 */ 

// Concept: "Death of Sea Anemones"

// increased the number of particles to make it more dense (original:500)
// decreased the noise scale to make the flow more gradual (original:100)
var particles = [];
var n = 1000;
var noiseScale = 70;

// changed the background colour to a deep blue sea colour (original:10)
function setup() {
  createCanvas(500, 500);
  background(9, 18, 69); 
  noiseDetail(1, 0);
  console.log(pixelDensity());
  genNoiseImg();
  image(noiseImg, 0, 0);
  
  for(var i=0; i<n; i++){
    var particle = new Object();
    
    particle.pos = createVector(random(width), random(height));
    particles.push(particle);
  }
}

function curl(x, y){
  var EPSILON = 0.001;
  var n1 = noise(x + EPSILON, y);
  var n2 = noise(x - EPSILON, y);
  var cx = (n1 - n2)/(2 * EPSILON);
  n1 = noise(x, y + EPSILON);
  n2 = noise(x, y - EPSILON);
  var cy = (n1 - n2)/(2 * EPSILON);
  
  // changed the direction of the strokes so that it converges and swirls [original:(cy, -cx)] 
  return new createVector(-cy, -cx);
}

// changed the tint to create more of the water look [original:(255,4)] 
// increased the particle size to mimic the thickness of the sea anemones [original:4]
// changed the stroke colour to a coral pink to mimic the colour of the sea anemones [original:255] 
function draw() {
  tint(100, 3); 
  image(noiseImg, 0, 0);
  strokeWeight(10);
  stroke(247, 104, 104); 
  
  
  for(var i=0; i<particles.length; i++){
    var p = particles[i];
    p.pos.add(curl(p.pos.x/noiseScale, p.pos.y/noiseScale));
    point(p.pos.x, p.pos.y);
  }
}

// decreased the opacity of the noiseImg.pixels to show more of the background colour [original:255]
function genNoiseImg(){
  noiseImg = createGraphics(width, height);
  noiseImg.loadPixels();
  var widthd = width*pixelDensity();
  var heightd = height*pixelDensity();
  for(var i=0; i<widthd; i++){
    for(var j=0; j<heightd; j++){
      var x = i/pixelDensity();
      var y = j/pixelDensity();
      var bright = pow(noise(x/noiseScale, y/noiseScale)-0.3, 1/2.0)*400;
      noiseImg.pixels[(i+j*widthd)*4] = bright;
      noiseImg.pixels[(i+j*widthd)*4+1] = bright;
      noiseImg.pixels[(i+j*widthd)*4+2] = bright;
      noiseImg.pixels[(i+j*widthd)*4+3] = 55; 
    }
  }
  noiseImg.updatePixels();
}

// I learnt how to adapt the swirling pattern code to make it look like my concept through experimentation with the different lines of code similar to what we have done in class over the past few weeks
// I think this would be useful for abstract motion graphics