// Falling petals, shared by every page.
//   startFallingPetals()                          -> petals along the left and right edges
//   startFallingPetals({ edges:false, every:400, zIndex:3 })   -> petals across the whole screen
function startFallingPetals(options){
    const o = Object.assign({ edges: true, every: 180, zIndex: 9999 }, options);

    if(!document.getElementById("falling-petal-style")){
        const style = document.createElement("style");
        style.id = "falling-petal-style";
        style.textContent =
            ".falling-petal{position:fixed;top:-60px;pointer-events:none;animation:fallingPetal linear forwards}" +
            "@keyframes fallingPetal{" +
            "0%{transform:translate(0,0) rotate(0deg);opacity:0}" +
            "10%{opacity:1}" +
            "100%{transform:translate(-60px,110vh) rotate(360deg);opacity:0}}";
        document.head.appendChild(style);
    }

    setInterval(() => {
        const petal = document.createElement("img");
        petal.src = ASSET_BASE + "petal.png";
        petal.className = "falling-petal";
        petal.style.zIndex = o.zIndex;

        if(o.edges){
            petal.style.left = (Math.random() < 0.5
                ? Math.random() * 20
                : 80 + Math.random() * 20) + "vw";
        }else{
            petal.style.left = Math.random() * 100 + "vw";
        }

        petal.style.width = (20 + Math.random() * 20) + "px";
        petal.style.animationDuration = (8 + Math.random() * 5) + "s";

        petal.addEventListener("animationend", () => petal.remove());
        document.body.appendChild(petal);
    }, o.every);
}
