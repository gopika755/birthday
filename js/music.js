const music = new Audio("/music/our-song.mp3");

music.loop = true;
music.volume = 0.35;

const musicButton = document.querySelector("#musicButton");

// Restore previous playback position
const savedTime = sessionStorage.getItem("musicTime");

if (savedTime) {
    music.currentTime = Number(savedTime);
}

const wasPlaying = sessionStorage.getItem("musicPlaying") === "true";

if (wasPlaying) {
    music.play().catch(() => {});
}

musicButton.addEventListener("click", () => {
    if (music.paused) {
        music.play();
        sessionStorage.setItem("musicPlaying", "true");
        musicButton.textContent = "♫ Playing";
    } else {
        music.pause();
        sessionStorage.setItem("musicPlaying", "false");
        musicButton.textContent = "♫ Paused";
    }
});

music.addEventListener("play", () => {
    musicButton.textContent = "♫ Playing";
});

music.addEventListener("pause", () => {
    musicButton.textContent = "♫ Paused";
});

// Save playback position before navigating away
window.addEventListener("pagehide", () => {
    sessionStorage.setItem("musicTime", music.currentTime);
});