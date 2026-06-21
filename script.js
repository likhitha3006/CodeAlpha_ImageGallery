const images =
document.querySelectorAll(".gallery img");

const lightbox =
document.getElementById("lightbox");

const lightboxImg =
document.getElementById("lightbox-img");

const closeBtn =
document.querySelector(".close");

const prevBtn =
document.querySelector(".prev");

const nextBtn =
document.querySelector(".next");

let currentIndex = 0;

images.forEach((img,index)=>{

    img.addEventListener("click",()=>{

        currentIndex=index;

        showImage();

        lightbox.style.display="flex";

    });

});

function showImage(){

    lightboxImg.src=
    images[currentIndex].src;

}

closeBtn.addEventListener("click",()=>{

    lightbox.style.display="none";

});

prevBtn.addEventListener("click",()=>{

    currentIndex--;

    if(currentIndex<0){

        currentIndex=
        images.length-1;

    }

    showImage();

});

nextBtn.addEventListener("click",()=>{

    currentIndex++;

    if(currentIndex>=images.length){

        currentIndex=0;

    }

    showImage();

});

lightbox.addEventListener("click",(e)=>{

    if(e.target===lightbox){

        lightbox.style.display="none";

    }

});

function filterImages(category){

    const images =
    document.querySelectorAll(".gallery img");

    images.forEach((image)=>{

        if(category==="all"){

            image.style.display="block";

        }

        else if(
        image.classList.contains(category)
        ){

            image.style.display="block";

        }

        else{

            image.style.display="none";

        }

    });

}