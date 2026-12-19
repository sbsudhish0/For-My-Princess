// =====================================================================
//  EDIT ONLY THIS FILE.  Names, dates and every piece of text on the
//  website come from here. The rest of the code works by itself.
// =====================================================================
const SITE = {

    // ---------- Who ----------
    name: "Keerthana",               // her name
    title: "Princess Keerthana",     // big heading on the first page
    from: "Sudhish",                 // signature on the final letter

    // ---------- When ----------
    birth: { year: 2007, month: 8, day: 1 },   // her date of birth (Aug 1, 2007)
    firstYear: 2026,                 // the year you first gave her this website
    unlockDays: 7,                   // stays open this many days after her birthday

    // ---------- Letter page (page 2) ----------
    letterPage: "💖 My Princess, this is only the beginning of your birthday journey.<br>More surprises are waiting for you...<br>🌸✨🎂👑",

    // ---------- Reasons page (page 4) ----------
    reasonsTitle: "Reasons Why You're Special ❤️",
    reasons: [
        "✨ Your smile can brighten even the worst day.",
        "🌸 Your kindness makes everyone feel comfortable.",
        "💖 You make ordinary moments unforgettable.",
        "🌷 Your laugh is one of my favorite sounds.",
        "👑 You're simply one of a kind."
    ],

    // ---------- Final letter (page 5) ----------
    // The letter is a list of paragraphs, in order.
    //   * A plain "text" paragraph is the same every year.
    //   * A { first: "...", later: [ "...", "...", ... ] } paragraph changes:
    //       "first" is used in the first year only, then every later year
    //       uses the next line in "later" (and loops around at the end).
    // You can use these in any text:
    //   {name}     her name              {from}    your name
    //   {age}      20                    {ordinal} 20th
    //   {count}    how many times you've done this: 2nd, 3rd, ...
    // HTML like <br> and <strong> is allowed. Add as many lines as you like.
    finalLetter: {
        paragraphs: [

            "Dear {name} 🌷,",

            {   // Happy Birthday line
                first: "Happy Birthday! 🎉🎂",
                later: [
                    "Happy {ordinal} Birthday! 🎉🎂",
                    "Happy Birthday! Can you believe you're {age} already? 🎉🎂",
                    "It's your day again, and you're {age} now! 🎉🎂",
                    "Happy {ordinal} Birthday, {name}! 🎉🎂 Another year, another reason to celebrate you."
                ]
            },

            {   // Opening line
                first:
                    "A while ago, I told you that I was working on something special for your birthday. " +
                    "Well... this is it. 😊✨",
                later: [
                    "It's that time of year again, and I couldn't let your birthday go by without a little something. " +
                    "This website has quietly become a tradition now. 😊✨",

                    "Another year, another birthday, and another surprise from me. " +
                    "Did you really think I'd forget? 😄🎂",

                    "Time really flies. It feels like I just made this for you, and here we are celebrating you again. 🌸",

                    "This is the {count} year of this little tradition, and I'm not stopping now. 🌷",

                    "You're {age} now, and I'm still here with another surprise for you. 😊✨",

                    "Every year I tell myself I'll do something different, and every year I end up right back here. " +
                    "Some traditions are just worth keeping. 🌷"
                ]
            },

            {   // Birthday wishes
                first: "I just wanted to wish you a day filled with happiness, laughter, good food 🍰, and beautiful memories with the people who matter to you. 💛",
                later: [
                    "I hope this birthday is even better than the last one, with more laughter, more good food 🍰, and more time with the people who matter to you. 💛",
                    "Whatever you have planned for today, I hope it's full of happiness, your favourite food 🍰, and people who make you smile. 💛",
                    "May your day be packed with laughter, cake 🍰, and all the little moments that make a birthday feel special. 💛",
                    "I hope today is relaxed, happy, and exactly the way you want it to be, with good food 🍰 and good company. 💛"
                ]
            },

            {   // Thank you
                first: "Thank you for being a part of my college journey and for all the memories we've shared. They'll always be remembered with a smile. 🌸",
                later: [
                    "Thank you for still being such a part of my journey, and for every memory we've made along the way. They always make me smile. 🌸",
                    "Thank you for the memories we made this past year, big and small. I'm really glad you're in my life. 🌸",
                    "Another year of memories, and I'm thankful for every one of them. 🌸"
                ]
            },

            "And... there's one thing I'd like to say.",

            "I care about you a lot, and I'll always be grateful that our paths crossed. 🤍 Meeting you became one of those little moments in life that I'll always look back on with a smile. 🌷",

            {   // Hopes for the year
                first: "I truly hope this year brings you good health 🌼, success ✨, peace of mind 🍃, and countless reasons to smile. 😊 Keep being the kind, cheerful person you are, because that smile of yours has a way of brightening the people around you. ☀️",
                later: [
                    "I hope this year is gentle with you and brings good health 🌼, success ✨, and the peace of mind you deserve 🍃. Keep smiling, because it really does brighten the people around you. ☀️",
                    "I hope you chase every goal you have this year 🎯 and reach each one of them ✨. Look after your health 🌼 and your peace of mind 🍃 along the way, and keep that smile going. 😊",
                    "This year, I hope you get everything you've been working for ✨ and every bit of rest you need 🍃. Stay healthy 🌼, stay cheerful, and keep brightening the people around you. ☀️",
                    "I hope the year ahead is full of good news ✨, good health 🌼, and calm days 🍃. And I hope you never lose that cheerful smile. 😊"
                ]
            },

            {   // Tulips
                first: "And since I know how much you love tulips... here's a little tulip garden just for you. 🌷🌷🌷",
                later: [
                    "And just like every year, here's a little tulip garden for you, because I know how much you love tulips. 🌷🌷🌷",
                    "Of course there are tulips again this year. 🌷🌷🌷 I know how much you love them.",
                    "A birthday needs flowers, so here's a fresh tulip garden, just for you. 🌷🌷🌷"
                ]
            },

            "Always remember that you're special in your own way. 💛 I hope life surrounds you with people who appreciate you, make you feel valued, and bring out your happiest smile. 🌼",

            {   // Last wish
                first: "Enjoy your special day, make lots of wonderful memories, and take good care of yourself. 🤍",
                later: [
                    "Enjoy every minute of today, eat plenty of cake, and take good care of yourself. 🤍",
                    "Make today all about you, take lots of photos, and make memories you'll love looking back on. 🤍",
                    "Have a wonderful day, celebrate properly, and don't forget to take care of yourself. 🤍",
                    "Go enjoy your day, you've earned it. And take good care of yourself. 🤍"
                ]
            },

            {   // Sign-off
                first: "Once again,<br><br><strong>Happy Birthday, {name}! 🎂🎉🌷</strong>",
                later: [
                    "Once again,<br><br><strong>Happy {ordinal} Birthday, {name}! 🎂🎉🌷</strong>"
                ]
            }
        ],

        signature: "With warm wishes,<br>{from} 🌸"
    }
};
