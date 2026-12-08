
/* =====================================
   DANIYA BIRTHDAY SURPRISE
   Created with love by Sohail ❤️
===================================== */

let popped = 0;
let memIndex = 0;
let balloonMessageIndex = -1;
let musicPlaying = false;

/* =====================================
   BALLOON MESSAGES
===================================== */

const balloonMessages = [
    "Your smile(hayeee) makes ordinary days feel magical. ❤️",
    "You deserve all the happiness in the world, Meri Babyyyyyy. 🫰",
    " Har ek moment with you becomes a favourite memory. 💕",
    "You make my world warmer just by being in it i'll definetely makes your too. 💗",
    "May this year/forever bring you endless reasons to smile and the reason will be me inshallah. 🎂",
    "If I could make one wish, it would be to see you happy my Habibti. 🥰",
    " One big birthday hug from Me to MY DANIYAAAAAAA! 💞",
    "Forever Mineeeeeee 😙"
];

/* =====================================
   LOCAL BACKGROUND MUSIC
===================================== */

// Put birthday-song.mp3 in the same folder as index.html.
// Change the filename below if your MP3 has a different name.

const audioPlayer = new Audio("birthday-song.mp3.mp3");

audioPlayer.volume = 0.7;
audioPlayer.loop = false;

// Start from 4 seconds whenever the song loads
audioPlayer.addEventListener("loadedmetadata", () => {
    if (audioPlayer.duration > 4) {
        audioPlayer.currentTime = 4;
    }
});

// Repeat the song from 4 seconds, not from the beginning
audioPlayer.addEventListener("ended", () => {
    audioPlayer.currentTime = 4;
    audioPlayer.play().catch(error => {
        console.log("Music replay blocked:", error);
    });
});

function startMusic() {
    const button = document.getElementById("musicBtn");

    if (audioPlayer.currentTime < 4 && audioPlayer.duration > 4) {
        audioPlayer.currentTime = 4;
    }

    audioPlayer.play()
        .then(() => {
            musicPlaying = true;

            if (button) {
                button.textContent = "♫ Music playing";
            }
        })
        .catch(error => {
            console.log("Music could not play:", error);

            if (button) {
                button.textContent = "♫ Tap to play music";
            }
        });
}

function toggleMusic() {
    const button = document.getElementById("musicBtn");

    if (audioPlayer.paused) {
        startMusic();
    } else {
        audioPlayer.pause();
        musicPlaying = false;

        if (button) {
            button.textContent = "♫ Play our song";
        }
    }
}

/* =====================================
   SCREEN NAVIGATION
===================================== */

function go(id) {
    document.querySelectorAll(".screen").forEach(screen => {
        screen.classList.remove("active");
    });

    const target = document.getElementById(id);

    if (target) {
        target.classList.add("active");
    }
}

/* =====================================
   START SURPRISE
===================================== */

function startSurprise() {
    startMusic();
    go("s2");
}

/* =====================================
   BALLOON MESSAGE DISPLAY
===================================== */

function showBalloonMessage() {
    const reveal = document.getElementById("balloonReveal");
    const previousButton = document.getElementById("balloonPrev");

    if (balloonMessageIndex < 0) return;

    if (reveal) {
        reveal.textContent = balloonMessages[balloonMessageIndex];

        reveal.classList.remove("pop-in");
        void reveal.offsetWidth;
        reveal.classList.add("pop-in");
    }

    if (previousButton) {
        previousButton.disabled = balloonMessageIndex === 0;
    }
}

/* =====================================
   PREVIOUS BALLOON MESSAGE
===================================== */

function previousBalloonMessage() {
    if (balloonMessageIndex > 0) {
        balloonMessageIndex--;
        showBalloonMessage();
    }
}

/* =====================================
   BALLOON POPPING
===================================== */

function pop(balloon) {
    if (!balloon || balloon.classList.contains("popped")) {
        return;
    }

    balloon.classList.add("popped");

    popped++;

    // The number of balloons is detected from the HTML
    const totalBalloons = document.querySelectorAll(".balloon").length;

    const hint = document.getElementById("popHint");
    const nextButton = document.getElementById("balloonNext");

    if (hint) {
        hint.textContent = popped + " of " + totalBalloons + " popped";
    }

    // Show the message for this balloon
    balloonMessageIndex = Math.min(
        popped - 1,
        balloonMessages.length - 1
    );

    showBalloonMessage();

    addSparkle();

    // Enable memories button after all balloons are popped
    if (popped >= totalBalloons && nextButton) {
        nextButton.disabled = false;
        nextButton.textContent = "See our memories ❤️";
    }
}

/* =====================================
   MEMORY NAVIGATION
===================================== */

function showMemory(index) {
    const memories = document.querySelectorAll(".memory");

    if (memories.length === 0) {
        console.error("No memory cards found!");
        return;
    }

    memIndex = Math.max(0, Math.min(index, memories.length - 1));

    memories.forEach((memory, i) => {
        memory.classList.toggle("show", i === memIndex);
    });

    const counter = document.getElementById("memCount");

    if (counter) {
        counter.textContent =
            `Memory ${memIndex + 1} of ${memories.length}`;
    }

    const previousButton = document.getElementById("prevMem");

    if (previousButton) {
        previousButton.disabled = memIndex === 0;
    }

    const nextButton = document.getElementById("nextMem");

    if (nextButton) {
        nextButton.disabled = false;

        nextButton.textContent =
            memIndex === memories.length - 1
                ? "Finish memories ❤️"
                : "Next memory →";
    }
}

function nextMemory() {
    const memories = document.querySelectorAll(".memory");

    if (memIndex < memories.length - 1) {
        showMemory(memIndex + 1);
    } else {
        go("s5");
    }
}

function previousMemory() {
    if (memIndex > 0) {
        showMemory(memIndex - 1);
    }
}

/* =====================================
   LETTER
===================================== */

function openLetter() {
    const letter = document.getElementById("letter");
    const endText = document.getElementById("letterEnd");

    if (letter) {
        letter.classList.toggle("open");
    }

    if (endText && letter && letter.classList.contains("open")) {
        endText.textContent =
            "Made with love, just for you Daniya ❤️";
    }
}

/* =====================================
   FLOATING SPARKLES
===================================== */

function addSparkle() {
    const sparkle = document.createElement("div");

    sparkle.className = "sparkle";
    sparkle.textContent = "✨";

    sparkle.style.left = Math.random() * 90 + "vw";
    sparkle.style.bottom = "0";
    sparkle.style.fontSize = "22px";

    document.body.appendChild(sparkle);

    setTimeout(() => {
        sparkle.remove();
    }, 5000);
}

/* =====================================
   INITIALIZE WEBSITE
===================================== */

function initializeBirthdayPage() {
    // Initialize memories
    showMemory(0);

    // Music button
    const musicButton = document.getElementById("musicBtn");

    if (musicButton) {
        musicButton.addEventListener("click", toggleMusic);
    }

    // Reset balloon progress
    popped = 0;
    balloonMessageIndex = -1;

    const totalBalloons = document.querySelectorAll(".balloon").length;
    const hint = document.getElementById("popHint");

    if (hint) {
        hint.textContent = "0 of " + totalBalloons + " popped";
    }

    const reveal = document.getElementById("balloonReveal");

    if (reveal) {
        reveal.textContent =
            "Pop a balloon to reveal a little message for Daniya 💗";
    }

    const previousButton = document.getElementById("balloonPrev");

    if (previousButton) {
        previousButton.disabled = true;
    }

    const nextButton = document.getElementById("balloonNext");

    if (nextButton) {
        nextButton.disabled = true;
    }
}

/* =====================================
   MAKE FUNCTIONS AVAILABLE TO HTML
===================================== */

window.go = go;
window.startMusic = startMusic;
window.startSurprise = startSurprise;
window.toggleMusic = toggleMusic;
window.pop = pop;
window.showBalloonMessage = showBalloonMessage;
window.previousBalloonMessage = previousBalloonMessage;
window.showMemory = showMemory;
window.nextMemory = nextMemory;
window.previousMemory = previousMemory;
window.openLetter = openLetter;

/* =====================================
   START WHEN PAGE LOADS
===================================== */

if (document.readyState === "loading") {
    document.addEventListener(
        "DOMContentLoaded",
        initializeBirthdayPage
    );
} else {
    initializeBirthdayPage();
}
