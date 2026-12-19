// Shared helpers used by every page. You normally never need to edit this file.

// Folder where images / music live, worked out from where this script was loaded
const ASSET_BASE = document.currentScript.src.replace(/site\.js(\?.*)?$/, "assets/");

// Works out the next (or current) birthday and whether the site should be unlocked
function getBirthdayState(){
    const { month, day } = SITE.birth;
    const now = new Date();
    const y = now.getFullYear();
    const thisYear  = new Date(y, month - 1, day);
    const windowEnd = new Date(y, month - 1, day + SITE.unlockDays);

    if(now < thisYear)  return { target: thisYear, unlocked: false };
    if(now < windowEnd) return { target: thisYear, unlocked: true };
    return { target: new Date(y + 1, month - 1, day), unlocked: false };
}

// The age she turns (or just turned) at this birthday
function getAge(){
    return getBirthdayState().target.getFullYear() - SITE.birth.year;
}

// 19 -> 19th, 21 -> 21st, 22 -> 22nd, 23 -> 23rd
function ordinal(n){
    const s = ["th", "st", "nd", "rd"], v = n % 100;
    return n + (s[(v - 20) % 10] || s[v] || s[0]);
}

// How many years since the first one (0 = the first year)
function yearsSinceFirst(){
    return getBirthdayState().target.getFullYear() - SITE.firstYear;
}

// Replaces {name}, {from}, {age}, {ordinal} and {count} in a piece of text
function fill(text){
    const age = getAge();
    const count = Math.max(yearsSinceFirst(), 0) + 1;

    return text
        .split("{name}").join(SITE.name)
        .split("{from}").join(SITE.from)
        .split("{age}").join(age)
        .split("{ordinal}").join(ordinal(age))
        .split("{count}").join(ordinal(count));
}

// All paragraphs of the final letter. Plain paragraphs stay the same every year;
// { first, later[] } paragraphs use "first" in the first year, then rotate through "later".
function buildFinalLetter(){
    const years = yearsSinceFirst();

    return SITE.finalLetter.paragraphs.map(item => {
        if(typeof item === "string") return fill(item);

        const later = item.later || [];
        const text = (years <= 0 || later.length === 0)
            ? item.first
            : later[(years - 1) % later.length];

        return fill(text);
    });
}
