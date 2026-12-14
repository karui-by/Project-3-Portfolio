


function setup() {
  let Canvas = createCanvas(800, 800);
  Canvas.parent("tab");
 trns = 190
  trn = 200
  
  
}

let 

function draw() {

  background(220);
  clear()

  fill(100)
  rect(0, 250, 500, 100)
  fill(200)
  rect(0, 260, 500, 25)
  rect(0, 315, 500, 25)
  rect(100,200, 300,200,5)


  rect(125, 250, 250, 10)
  rect(125, 270, 250, 10)
  rect(125, 290, 250, 10)
  rect(125, 310, 250, 10)
  rect(125, 330, 250, 10)
  rect(125, 350, 250, 10)

  fill(50,50,50,trn)
  textSize(50)
  text('E N T E R',135,315)
  
  textStyle(BOLD)
  textStyle(ITALIC)

  fill(200,300,300, trns)
  rect(125,225, 250,150,20)
  if ((125 < mouseX)&&(400 > mouseX)&&(250<mouseY)&&(400>mouseY)){
   trns = 150
   trn = 255}
  else{
    trns = 190
    trn = 200
  }
}

function mousePressed() {
if ((125 < mouseX)&&(400 > mouseX)&&(250<mouseY)&&(400>mouseY)){
  window.open("pagelink.html")
}
  
  
}