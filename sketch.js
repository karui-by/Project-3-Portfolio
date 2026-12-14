function setup() {
  let cnv = createCanvas(700, 1000);
  cnv.parent = ('letter')
}
let tp = 0
function draw() {
  background(220);
  clear()
  strokeWeight(1)
  fill(0)
  let coords = `X: ${mouseX}, Y: ${mouseY}`;
  text(coords,20,20)
  
  fill(250)
  rect(200,200,200,100)
  triangle(200,200,300,270,400,200)
  fill(150,0,0)
  circle(300,270,40)
  fill(0)
  textSize(30)
  textStyle(BOLD)

  text("Click The Stamp!",190,370)
  

strokeWeight(0)
fill(250,250,205,tp)
rect(50,100,600,1000)
fill(0,0,0,tp)
textStyle(BOLD)  
text("Artist Statement",200,150)
textStyle(NORMAL)
textSize(10)
text("    I have decided to make a portfolio for my final project. For a while now.. I have been worried about internships and \n future jobs. I have always meant to make a portfolio eventually but never found a good time to work on it. \n I thought this project was a good time to work on a goal I have kinda had for a while. Working on the project itself was\n pretty difficult and overwhelming at first… but after a while I got the hang of it somewhat. I created a template that I could\n replicate for all my webpages.  I will say that in the process of trying to get things working..\n I included a lot of unnecessary code/ spaghetti code. Something that helped me out a lot was the class code\n repository and video tutorials… as well as Stack Overflow and video tutorials when I hit a wall.\n Another thing I struggled with was utilizing JavaScript in this project for interactivity. I ended up using these features for\n video scrubbing.Overall… I think I enjoyed working on this project because it gave me the opportunity to work on\n something practical. If I work on a webpage in the future… I have a good idea of where to start with it.\n With time I think I can improve the way I can format my webpages." ,70,200)

  
  if ((125 < mouseX)&&(400 > mouseX)&&(250<mouseY)&&(400>mouseY)){
   trns = 150
   trn = 255} 
  else{}
}
function mousePressed() {
  if ((250 < mouseX)&&(321 > mouseX)&&(230<mouseY)&&(300>mouseY)){
    tp =250}
    else
    {tp= 0}
}