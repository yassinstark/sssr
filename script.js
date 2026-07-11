// ==============================
// ELEMENTS
// ==============================

const intro = document.getElementById("intro");
const gallery = document.getElementById("gallery");
const letter = document.getElementById("letterSection");
const question = document.getElementById("questionSection");
const credits = document.getElementById("credits");

const startButton = document.getElementById("startButton");

const music = document.getElementById("music");

const memories = document.querySelectorAll(".memory");

const paragraphs = document.querySelectorAll(".paragraph");

const yesButton = document.getElementById("yesButton");
const noButton = document.getElementById("noButton");

const easterEgg = document.getElementById("easterEgg");



// ==============================
// PIXEL HEARTS
// ==============================

function createHeart(){

    const heart = document.createElement("div");

    heart.classList.add("pixel-heart");

    heart.innerHTML = "❤";

    heart.style.left = Math.random()*100 + "vw";

    heart.style.fontSize = (12 + Math.random()*16) + "px";

    heart.style.animationDuration =
        (8 + Math.random()*8) + "s";

    document.getElementById("hearts")
    .appendChild(heart);

    setTimeout(()=>{

        heart.remove();

    },16000);

}

setInterval(createHeart,250);



// ==============================
// START EXPERIENCE
// ==============================

startButton.onclick = ()=>{

    music.play();

    intro.classList.remove("active");

    gallery.classList.add("active");

    revealPhotos();

};



// ==============================
// REVEAL PHOTOS
// ==============================

function revealPhotos(){

    memories.forEach((img,index)=>{

        setTimeout(()=>{

            img.classList.remove("hidden");

            img.classList.add("show");

        },index*1500);

    });

    const totalTime =
        memories.length*1500 + 1800;

    setTimeout(()=>{

        gallery.classList.remove("active");

        letter.classList.add("active");

        revealLetter();

    },totalTime);

}

// ==============================
// LETTER ANIMATION
// ==============================

function revealLetter(){

    paragraphs.forEach((paragraph,index)=>{

        setTimeout(()=>{

            paragraph.classList.remove("hidden");

            paragraph.classList.add("show");

        },index*1800);

    });

    const totalTime =
        paragraphs.length*1800 + 2500;

    setTimeout(()=>{

        letter.classList.remove("active");

        question.classList.add("active");

    },totalTime);

}



// ==============================
// YES BUTTON
// ==============================

yesButton.onclick = ()=>{

    yesButton.classList.add("flip");

    setTimeout(()=>{

        yesButton.innerHTML="❤️ I LOVE YOU ❤️";

    },400);

    noButton.disabled=true;

    noButton.style.opacity=".5";

    setTimeout(()=>{

        question.classList.remove("active");

        credits.classList.add("active");

    },3500);

};



// ==============================
// NO BUTTON
// ==============================

noButton.onclick = ()=>{

    noButton.classList.add("flip");

    setTimeout(()=>{

        noButton.innerHTML=
        "I have no regrets loving you.";

    },400);

    yesButton.disabled=true;

    yesButton.style.opacity=".5";

    setTimeout(()=>{

        question.classList.remove("active");

        credits.classList.add("active");

    },3500);

};

// ==============================
// EASTER EGG
// ==============================

easterEgg.onclick = ()=>{

    alert(
        "One last thing...\n\n" +
        "Thank you for coming back into my life.\n\n" +
        "You made this month brighter ❤️"
    );

};



// ==============================
// PREVENT AUDIO ERRORS
// ==============================

music.volume = 0.5;



// ==============================
// SAFETY CHECK
// ==============================

window.onload = ()=>{

    console.log(
        "LoveWebsite loaded successfully ❤️"
    );

};