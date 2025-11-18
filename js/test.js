function draw(){

    background(255)
}

let imgListe = [];

let compteur = 0; 
let gomme =0;
let imgMasque = [];
let imgMasquefd = [];

let imgFond = [];

let x ;
let y ;

let x2 ;
let y2 ;

let newFeuille;

let pinceau; 

let compteurMasque =0;

let size = 100;

function preload(){
for (let i = 1; i <17; i++) {//importer les images pinceaux
	imgListe[i-1]=loadImage('Nuages/nuages ('+i+').png');   
	}   


    for (let i = 1; i <13; i++) {//importer les images masque
	imgMasque[i-1]=loadImage('Masques/Masq ('+i+').png');   
	} 


    for (let i = 1; i <5; i++) {//importer les images masque
	imgMasquefd[i-1]=loadImage('Masquesfd/Masqfd ('+i+').png');   
	} 



    for (let i = 1; i <3; i++) {//importer les images fonds
	imgFond[i-1]=loadImage('Fonds/fond ('+i+').png');   
	} 
}


function setup() {
		imageMode(CENTER)
		createCanvas(windowWidth,windowHeight);

		for (let i = 0; i <imgListe.length; i++) {//redimensionner
       imgListe[i].resize(400,200) //choisir la taille ici
	}

    for (let i = 0; i <imgMasque.length; i++) {//redimensionner
       imgMasque[i].resize(0,height) //choisir la taille ici
	}

    for (let i = 0; i <imgMasquefd.length; i++) {//redimensionner
       imgMasquefd[i].resize(0,height*1.5) //choisir la taille ici
	}

    for (let i = 0; i <imgFond.length; i++) {//redimensionner
       imgFond[i].resize(0,height) //choisir la taille ici
	}


    angleMode(DEGREES)
    rectMode(CENTER)


//création d'un masque : 
    newFeuille = createGraphics(width,height)
    newFeuille.background(imgFond[0]);
    newFeuille.blendMode(REMOVE);
    newFeuille.imageMode(CENTER)
    newFeuille.image(imgMasquefd[3],width/2,height/2)

    newFeuille2 = createGraphics(width,height)
    newFeuille2.background(255);
    newFeuille2.blendMode(REMOVE);
    newFeuille2.imageMode(CENTER)
    newFeuille2.image(imgMasque[0],width/2,height/2)

x = width/2;
y = height/2;
}

 function draw(){
        // tint(255,0,0)

        
 		image(imgListe[compteur],mouseX,mouseY,size,size) //dessiner 
        
        // step = 10
        // x += random(-step,step);
        // y += random (-step,step);

        // x = noise(2000+frameCount*0.001)*width;
        // y = noise(frameCount*0.001)*height;

        // push()
        // translate(x,y)
        // rotate(frameCount)
        // image(imgListe[12],0,0,size,size)
        // pop()

        // x2 = noise(4000+frameCount*0.001)*width;
        // y2 = noise(500+frameCount*0.001)*height;

        
        // push()
        // translate(x2,y2)
        // rotate(frameCount)
        // image(imgListe[10],0,0,size,size)
        // pop()

        

        // push()

        //     translate(300,300)     
        //     rotate (mouseX)
            
        //     // square (300,300,300)
        //     image(imgListe[0],0,0)
        //     circle (0,0,20)
        //     pop()

        
        


    noTint()
         image(newFeuille,width/2,height/2)

         image(newFeuille2,width/2,height/2)
 }

function mouseDragged(){
    image(imgListe[compteur],mouseX,mouseY,size,size)
}

function mousePressed(){ // changer d'image au clic
                compteur+=1  
	   if(compteur>imgListe.length-1){
        compteur = 0;
        }
}


function keyPressed(){ /// mode gomme ou dessin 
//     console.log(key);


        // if (key == 'ArrowUp'){
        //         size += 8

        // }

        // if (key == 'ArrowDown'){
        //         size += -18

        // }
    
        if(key=='g'){
              if(gomme == 1){
                gomme =0
                blendMode(BLEND)
        }else{
                gomme = 1
                blendMode(REMOVE)
        }
        }

        if(key == ' '){

             compteurMasque+=1  
	   if(compteurMasque>imgMasque.length-1){
        compteurMasque = 0;
        }
    }


newFeuille.blendMode(BLEND);
             newFeuille.background(imgFond[0]);
    newFeuille.blendMode(REMOVE);
    newFeuille.imageMode(CENTER)
    newFeuille.image(imgMasquefd[3],width/2,height/2)
        


newFeuille2.blendMode(BLEND);
            newFeuille2.background(255);
    newFeuille2.blendMode(REMOVE);
    newFeuille2.imageMode(CENTER)
    newFeuille2.image(imgMasque[0],width/2,height/2)
        }



