const birthday=new Date('August 1, 2026 00:00:00').getTime();
const btn=document.getElementById('nextBtn');
setInterval(()=>{
const now=Date.now(); const gap=birthday-now;
if(gap<=0){btn.disabled=false;btn.classList.add('active');btn.innerText='🌸 Begin Your Birthday Journey 🌸';return;}
document.getElementById('days').innerText=Math.floor(gap/86400000);
document.getElementById('hours').innerText=Math.floor(gap%86400000/3600000);
document.getElementById('minutes').innerText=Math.floor(gap%3600000/60000);
document.getElementById('seconds').innerText=Math.floor(gap%60000/1000);
},1000);
const welcomeScreen =
document.getElementById("welcomeScreen");

const bgm =
document.getElementById("bgm");

welcomeScreen.addEventListener("click", () => {

    bgm.play();

    welcomeScreen.style.opacity = "0";

    setTimeout(() => {

        welcomeScreen.style.display = "none";

    }, 1200);

});
setInterval(()=>{

let petal=document.createElement("img");

petal.src="assets/petal.png";

petal.classList.add("petal");

petal.style.left=Math.random()*100+"vw";

petal.style.width=
(20+Math.random()*20)+"px";

document.body.appendChild(petal);

let y=-50;

let speed=
2+Math.random()*3;

let drift=
Math.random()*2-1;

let fall=setInterval(()=>{

y+=speed;

petal.style.top=y+"px";

petal.style.left=
parseFloat(petal.style.left)+drift+"px";

petal.style.transform=
`rotate(${y}deg)`;

if(y>window.innerHeight){

clearInterval(fall);

petal.remove();

}

},20);

},400);

function createPetal(side){

    const petal =
    document.createElement("div");

    petal.classList.add("petal");

    petal.innerHTML = "🪷";

    const startY =
    Math.random() * window.innerHeight;

    petal.style.top =
    startY + "px";

    if(side === "left"){

        petal.style.left = "-30px";

    }else{

        petal.style.right = "-30px";

    }

    document.body.appendChild(petal);

    let x = 0;
    let y = 0;

    const speedX =
    1 + Math.random() * 2;

    const speedY =
    0.5 + Math.random();

    function animate(){

        x += speedX;
        y += speedY;

        if(side === "left"){

            petal.style.transform =
            `translate(${x}px, ${y}px)
            rotate(${x * 2}deg)`;

        }else{

            petal.style.transform =
            `translate(${-x}px, ${y}px)
            rotate(${-x * 2}deg)`;

        }

        if(y < window.innerHeight){

            requestAnimationFrame(
                animate
            );

        }else{

            petal.remove();

        }

    }

    animate();

}
setInterval(() => {

    createPetal("left");

}, 250);

setInterval(() => {

    createPetal("right");

}, 250);
function createSakuraBurst(){

    for(let i = 0; i < 80; i++){

        createBurstParticle("🌸","left");
        createBurstParticle("🌸","right");

    }

}
function createConfettiBurst(){

    const papers=[
        "🟨",
        "🟪",
        "🟦",
        "🟥",
        "🟩",
        "🎊"
    ];


    for(let i=0;i<100;i++){

        setTimeout(()=>{

            let paper =
            papers[
            Math.floor(
            Math.random()*papers.length
            )
            ];


            createEmojiBurst(
            paper,
            "left"
            );


            createEmojiBurst(
            paper,
            "right"
            );


        },i*15);

    }

}

function createSparkleBurst(){

    for(let i=0;i<80;i++){

        setTimeout(()=>{

            createEmojiBurst(
            "✨",
            "left"
            );

            createEmojiBurst(
            "✨",
            "right"
            );


        },i*20);

    }

}
function createBurstParticle(
    symbol,
    side
){

    const particle =
    document.createElement("div");

    particle.className =
    "burstParticle";

    particle.innerHTML =
    symbol;

    const startY =
    Math.random() *
    window.innerHeight;

    particle.style.top =
    startY + "px";

    if(side === "left"){

        particle.style.left =
        "-50px";

    }else{

        particle.style.right =
        "-50px";

    }

    document.body.appendChild(
        particle
    );

    const targetX =
    window.innerWidth / 2;

    const randomY =
Math.random()*1200-600;

    particle.animate(

        [

        {
            transform:
            "translate(0,0) scale(.5)",
            opacity:1
        },

        {
            transform:
            `translate(
            ${
            side==="left"
            ?
            targetX
            :
            -targetX
            }px,
            ${randomY}px
            )
            scale(1.4)`,

            opacity:0
        }

        ],

        {
            duration:2500,
            easing:"ease-out"
        }

    );

    setTimeout(()=>{

        particle.remove();

    },2500);

}
function createPaper(
colors,
side
){

    const paper =
    document.createElement("div");

    paper.className =
    "paper";

    paper.style.background =
    colors[
        Math.floor(
        Math.random() *
        colors.length
        )
    ];

    const startY =
    Math.random() *
    window.innerHeight;

    paper.style.top =
    startY + "px";

    if(side==="left"){

        paper.style.left =
        "-30px";

    }else{

        paper.style.right =
        "-30px";

    }

    document.body.appendChild(
        paper
    );

    const targetX =
    window.innerWidth / 2;

    paper.animate(

        [

        {
    transform:
    "translate(0,0) rotate(0deg)"
        },
        {
            transform:
            `translate(
            ${
            side==="left"
            ?
            targetX
            :
            -targetX
            }px,
            ${
            Math.random()*300
            -150
            }px)
            rotate(1080deg)`
        }

        ],

        {
            duration:3000,
            easing:"ease-out"
        }

    );

    setTimeout(()=>{

        paper.remove();

    },3000);

}
function createSakuraPetal(side){

    const petal = document.createElement("div");

    petal.className = "sakura-petal";

    petal.innerHTML = "🌷";

    const startY =
    Math.random() * window.innerHeight;

    petal.style.top =
    startY + "px";


    if(side === "left"){

        petal.style.left = "-50px";

    }else{

        petal.style.left =
        window.innerWidth + "px";

    }


    document.body.appendChild(petal);


    const moveX =
    side === "left"
    ?
    window.innerWidth/2 + Math.random()*300
    :
    -(window.innerWidth/2 + Math.random()*300);


    const moveY =
    Math.random()*900 - 450;


    const rotate =
    Math.random()*1440 - 720;


    petal.animate(

    [

        {
            transform:
            "translate(0,0) rotate(0deg) scale(.5)",
            opacity:1
        },

        {

            transform:
            `
            translate(
            ${moveX}px,
            ${moveY}px
            )
            rotate(${rotate}deg)
            scale(1.5)
            `,

            opacity:0

        }

    ],

    {

        duration:3500,

        easing:
        "cubic-bezier(.17,.67,.25,1)"

    });


    setTimeout(()=>{

        petal.remove();

    },3500);

}
function createEmojiBurst(symbol, side){

    const particle = document.createElement("div");

    particle.className = "burst-item";

    particle.innerHTML = symbol;


    const startY =
    Math.random() * window.innerHeight;


    particle.style.top =
    startY + "px";


    if(side === "left"){

        particle.style.left = "-40px";

    }else{

        particle.style.left =
        window.innerWidth + "px";

    }


    document.body.appendChild(particle);


    const moveX =
    side === "left"
    ?
    window.innerWidth/2 + Math.random()*500
    :
    -(window.innerWidth/2 + Math.random()*500);


    const moveY =
    Math.random()*1000 - 500;


    const rotate =
    Math.random()*1500;


    particle.animate(

    [

    {
        transform:
        "translate(0,0) scale(.5)",
        opacity:1
    },

    {

        transform:
        `
        translate(
        ${moveX}px,
        ${moveY}px
        )
        rotate(${rotate}deg)
        scale(1.5)
        `,

        opacity:0

    }

    ],

    {

        duration:3000,

        easing:
        "cubic-bezier(.17,.67,.25,1)"

    });


    setTimeout(()=>{

        particle.remove();

    },3000);

}
function createSakuraBurst(){

    for(let i=0;i<150;i++){

        setTimeout(()=>{

            createSakuraPetal("left");
            createSakuraPetal("right");

        },i*15);

    }

}
function unlockPage(){

    const btn =
    document.getElementById("nextBtn");

    btn.disabled = false;

    btn.classList.add("active");

    btn.innerHTML =
    "🌸 Begin Your Birthday Journey 🌸";

    createSakuraBurst();
    createConfettiBurst();
    createSparkleBurst();

}
document
.getElementById("nextBtn")
.addEventListener("click",()=>{


    createSakuraBurst();

    createConfettiBurst();

    createSparkleBurst();


    document.body.classList.add(
        "page-exit"
    );


    setTimeout(()=>{


    sessionStorage.setItem(
        "musicTime",
        music.currentTime
    );


    window.location.href =
    "pages/letter.html";


},1500);


});
const music = document.getElementById("bgm");
const welcome = document.getElementById("welcomeScreen");

if (music && welcome) {

    welcome.addEventListener("click", () => {

        music.volume = 0.3;

        music.play();

    });

}
