// Code for the first page only (welcome screen + countdown).
// Names and dates come from config.js, shared helpers from site.js.

/* ---------- Text from config.js ---------- */
document.title = "For My Best Friend " + SITE.name + " 💖";
document.getElementById("welcomeTitle").textContent = "🌸 Hello Dear " + SITE.name + " 🌸";
document.getElementById("mainTitle").textContent = "🌸 " + SITE.title + " 🌸";

/* ---------- Countdown (works out the next birthday by itself) ---------- */
const btn = document.getElementById("nextBtn");

function updateCountdown(){
    const state = getBirthdayState();
    const gap = state.target.getTime() - Date.now();

    if(state.unlocked){
        btn.disabled = false;
        btn.classList.add("active");
        btn.innerText = "🌸 Begin Your Birthday Journey 🌸";
        return;
    }

    btn.disabled = true;
    btn.classList.remove("active");
    btn.innerText = "🔒 A Birthday Surprise Awaits...";

    document.getElementById("days").innerText    = Math.floor(gap / 86400000);
    document.getElementById("hours").innerText   = Math.floor(gap % 86400000 / 3600000);
    document.getElementById("minutes").innerText = Math.floor(gap % 3600000 / 60000);
    document.getElementById("seconds").innerText = Math.floor(gap % 60000 / 1000);
}

updateCountdown();
setInterval(updateCountdown, 1000);

/* ---------- Welcome screen: tap to start music ---------- */
const welcomeScreen = document.getElementById("welcomeScreen");

welcomeScreen.addEventListener("click", () => {
    Music.start(true);
    welcomeScreen.style.opacity = "0";
    setTimeout(() => { welcomeScreen.style.display = "none"; }, 1200);
});

/* ---------- Falling petals (whole screen) ---------- */
startFallingPetals({ edges: false, every: 400, zIndex: 3 });

/* ---------- Lotus flowing in from both sides ---------- */
function createLotus(side){
    const petal = document.createElement("div");
    petal.classList.add("petal");
    petal.innerHTML = "🪷";
    petal.style.top = Math.random() * window.innerHeight + "px";

    if(side === "left") petal.style.left = "-30px";
    else petal.style.right = "-30px";

    document.body.appendChild(petal);

    let x = 0, y = 0;
    const speedX = 1 + Math.random() * 2;
    const speedY = 0.5 + Math.random();

    function animate(){
        x += speedX;
        y += speedY;

        petal.style.transform = side === "left"
            ? `translate(${x}px, ${y}px) rotate(${x * 2}deg)`
            : `translate(${-x}px, ${y}px) rotate(${-x * 2}deg)`;

        if(y < window.innerHeight) requestAnimationFrame(animate);
        else petal.remove();
    }
    animate();
}

setInterval(() => createLotus("left"), 250);
setInterval(() => createLotus("right"), 250);

/* ---------- Celebration bursts (when the button is pressed) ---------- */
function createEmojiBurst(symbol, side){
    const particle = document.createElement("div");
    particle.className = "burst-item";
    particle.innerHTML = symbol;
    particle.style.top = Math.random() * window.innerHeight + "px";

    if(side === "left") particle.style.left = "-40px";
    else particle.style.left = window.innerWidth + "px";

    document.body.appendChild(particle);

    const moveX = side === "left"
        ? window.innerWidth / 2 + Math.random() * 500
        : -(window.innerWidth / 2 + Math.random() * 500);
    const moveY = Math.random() * 1000 - 500;
    const rotate = Math.random() * 1500;

    particle.animate([
        { transform: "translate(0,0) scale(.5)", opacity: 1 },
        { transform: `translate(${moveX}px, ${moveY}px) rotate(${rotate}deg) scale(1.5)`, opacity: 0 }
    ], { duration: 3000, easing: "cubic-bezier(.17,.67,.25,1)" });

    setTimeout(() => particle.remove(), 3000);
}

function createSakuraPetal(side){
    const petal = document.createElement("div");
    petal.className = "sakura-petal";
    petal.innerHTML = "🌷";
    petal.style.top = Math.random() * window.innerHeight + "px";

    if(side === "left") petal.style.left = "-50px";
    else petal.style.left = window.innerWidth + "px";

    document.body.appendChild(petal);

    const moveX = side === "left"
        ? window.innerWidth / 2 + Math.random() * 300
        : -(window.innerWidth / 2 + Math.random() * 300);
    const moveY = Math.random() * 900 - 450;
    const rotate = Math.random() * 1440 - 720;

    petal.animate([
        { transform: "translate(0,0) rotate(0deg) scale(.5)", opacity: 1 },
        { transform: `translate(${moveX}px, ${moveY}px) rotate(${rotate}deg) scale(1.5)`, opacity: 0 }
    ], { duration: 3500, easing: "cubic-bezier(.17,.67,.25,1)" });

    setTimeout(() => petal.remove(), 3500);
}

function createSakuraBurst(){
    for(let i = 0; i < 150; i++){
        setTimeout(() => {
            createSakuraPetal("left");
            createSakuraPetal("right");
        }, i * 15);
    }
}

function createConfettiBurst(){
    const papers = ["🟨", "🟪", "🟦", "🟥", "🟩", "🎊"];
    for(let i = 0; i < 100; i++){
        setTimeout(() => {
            const paper = papers[Math.floor(Math.random() * papers.length)];
            createEmojiBurst(paper, "left");
            createEmojiBurst(paper, "right");
        }, i * 15);
    }
}

function createSparkleBurst(){
    for(let i = 0; i < 80; i++){
        setTimeout(() => {
            createEmojiBurst("✨", "left");
            createEmojiBurst("✨", "right");
        }, i * 20);
    }
}

/* ---------- Start the journey ---------- */
btn.addEventListener("click", () => {
    createSakuraBurst();
    createConfettiBurst();
    createSparkleBurst();

    document.body.classList.add("page-exit");

    // The music player remembers its position, so the next page carries on from here
    setTimeout(() => { window.location.href = "pages/letter.html"; }, 1500);
});
