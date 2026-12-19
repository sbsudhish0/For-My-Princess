// One shared music player for every page.
// It remembers where the song was (for this visit) and carries on from there on the next page.
(function(){
    const KEY = "birthdayMusicTime";
    const script = document.currentScript;
    const autoplay = !script || script.dataset.autoplay !== "false";

    const audio = new Audio(ASSET_BASE + "music.mp3");
    audio.loop = true;
    audio.volume = 0.3;
    audio.preload = "auto";

    function savedTime(){
        const t = parseFloat(sessionStorage.getItem(KEY));
        return isFinite(t) ? t : 0;
    }

    function save(){
        try{
            if(audio.currentTime > 0) sessionStorage.setItem(KEY, audio.currentTime);
        }catch(e){}
    }

    function resume(){
        const t = savedTime();
        if(t > 0 && audio.duration && t < audio.duration - 1) audio.currentTime = t;
    }

    if(audio.readyState >= 1) resume();
    else audio.addEventListener("loadedmetadata", resume, { once: true });

    // Some browsers block music until the first tap. If that happens, start on the first tap.
    let waiting = false;
    function waitForTap(){
        if(waiting) return;
        waiting = true;
        const events = ["click", "touchstart", "keydown"];
        const go = () => {
            events.forEach(e => document.removeEventListener(e, go));
            waiting = false;
            audio.play().catch(waitForTap);
        };
        events.forEach(e => document.addEventListener(e, go));
    }

    function play(){
        audio.play().catch(waitForTap);
    }

    setInterval(save, 500);
    window.addEventListener("pagehide", save);
    document.addEventListener("visibilitychange", () => { if(document.hidden) save(); });

    window.Music = {
        audio: audio,
        // fromStart = true restarts the song from 0:00 (used on the welcome screen)
        start: function(fromStart){
            if(fromStart){
                try{ sessionStorage.removeItem(KEY); }catch(e){}
                audio.currentTime = 0;
            }
            play();
        }
    };

    if(autoplay) play();
})();
