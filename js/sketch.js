let imgListe = [];

let compteur = 0; 
let gomme =0;
let imgMasque = [];

let x ;
let y ;

let x2 ;
let y2 ;

let newFeuille;

let pinceau; 

let compteurMasque =0;

let size = 10;

function preload(){
for (let i = 1; i <15; i++) {//importer les images pinceaux
	imgListe[i-1]=loadImage('Nuages/nuages ('+i+').png');   
	}   


    for (let i = 1; i <14; i++) {//importer les images masque
	imgMasque[i-1]=loadImage('Masques/Masq ('+i+').png');   
	} 
}

function setup() {
		imageMode(CENTER)
		createCanvas(windowWidth,windowHeight);
		for (let i = 0; i <imgListe.length; i++) {//redimensionner
       imgListe[i].resize(100,0) //choisir la taille ici
	}

    for (let i = 0; i <imgMasque.length; i++) {//redimensionner
       imgMasque[i].resize(0,height/2) //choisir la taille ici
	}

    angleMode(DEGREES)
    rectMode(CENTER)
////création d'un masque : 
//     newFeuille = createGraphics(width,height)
//     newFeuille.background(255);
//     newFeuille.blendMode(REMOVE);
//     newFeuille.imageMode(CENTER)
//     newFeuille.image(imgMasque[0],width/2,height/2)
// x = width/2;
// y = height/2;
}

 function draw(){
        // tint(255,0,0)

        
 		// image(imgListe[compteur],mouseX,mouseY,size,size) //dessiner 
        
        // step = 10
        // x += random(-step,step);
        // y += random (-step,step);

        x = noise(2000+frameCount*0.001)*width;
        y = noise(frameCount*0.001)*height;

        push()
        translate(x,y)
        rotate(frameCount)
        image(imgListe[12],0,0,size,size)
        pop()

        x2 = noise(4000+frameCount*0.001)*width;
        y2 = noise(500+frameCount*0.001)*height;

        
        push()
        translate(x2,y2)
        rotate(frameCount)
        image(imgListe[10],0,0,size,size)
        pop()

        

        // push()

        //     translate(300,300)     
        //     rotate (mouseX)
            
        //     // square (300,300,300)
        //     image(imgListe[0],0,0)
        //     circle (0,0,20)
        //     pop()

        
        


    // noTint()
        //  image(newFeuille,width/2,height/2)
 }

function mouseDragged(){
    image(imgListe[compteur],mousex,mouseY,size,size)
}

function mousePressed(){ // changer d'image au clic
                compteur+=1  
	   if(compteur>imgListe.length-1){
        compteur = 0;
        }
}


function keyPressed(){ /// mode gomme ou dessin 
//     console.log(key);


        if (key == 'ArrowUp'){
                size += 8

        }

        if (key == 'ArrowDown'){
                size += -18

        }
    
        if(key=='g'){
              if(gomme == 1){
                gomme =0
                blendMode(BLEND)
        }else{
                gomme = 1
                blendMode(REMOVE)
        }
        }

//         if(key == ' '){

//              compteurMasque+=1  
// 	   if(compteurMasque>imgMasque.length-1){
//         compteurMasque = 0;
//         }
// newFeuille.blendMode(BLEND);
//             newFeuille.background(255);
//     newFeuille.blendMode(REMOVE);
//     newFeuille.imageMode(CENTER)
//     newFeuille.image(imgMasque[compteurMasque],width/2,height/2)
//         }
}