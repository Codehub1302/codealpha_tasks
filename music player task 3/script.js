// ================= SONGS =================

const songs = [
    {
        title: "Summer",
        artist: "Benjamin Tissot",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
        cover: "https://picsum.photos/400/400?random=1"
    },

    {
        title: "Dreams",
        artist: "Music Artist",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
        cover: "https://picsum.photos/400/400?random=2"
    },

    {
        title: "Adventure",
        artist: "Music Artist",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
        cover: "https://picsum.photos/400/400?random=3"
    },

    {
        title: "Relax",
        artist: "Music Artist",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
        cover: "https://picsum.photos/400/400?random=4"
    },

    {
        title: "Energy",
        artist: "Music Artist",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",
        cover: "https://picsum.photos/400/400?random=5"
    }
];


// ================= ELEMENTS =================

const audio = document.getElementById("audio");

const playButton = document.getElementById("play");

const previousButton = document.getElementById("prev");

const nextButton = document.getElementById("next");

const title = document.getElementById("song-title");

const artist = document.getElementById("artist");

const cover = document.getElementById("cover");

const progress = document.getElementById("progress");

const currentTime = document.getElementById("current-time");

const duration = document.getElementById("duration");

const volume = document.getElementById("volume");

const playlist = document.getElementById("playlist");

const autoplay = document.getElementById("autoplay");


// ================= CURRENT SONG =================

let currentSong = 0;


// ================= LOAD SONG =================

function loadSong(index) {

    const song = songs[index];

    title.textContent = song.title;

    artist.textContent = song.artist;

    cover.src = song.cover;

    audio.src = song.audio;

    updatePlaylist();

}


// ================= PLAY SONG =================

function playSong() {

    audio.play();

    playButton.textContent = "⏸";

}


// ================= PAUSE SONG =================

function pauseSong() {

    audio.pause();

    playButton.textContent = "▶";

}


// ================= PLAY / PAUSE =================

playButton.addEventListener("click", () => {

    if (audio.paused) {

        playSong();

    } else {

        pauseSong();

    }

});


// ================= NEXT SONG =================

function nextSong() {

    currentSong++;

    if (currentSong >= songs.length) {
        currentSong = 0;
    }

    loadSong(currentSong);

    playSong();

}


// ================= PREVIOUS SONG =================

function previousSong() {

    currentSong--;

    if (currentSong < 0) {
        currentSong = songs.length - 1;
    }

    loadSong(currentSong);

    playSong();

}


nextButton.addEventListener("click", nextSong);

previousButton.addEventListener("click", previousSong);


// ================= PROGRESS UPDATE =================

audio.addEventListener("timeupdate", () => {

    if (audio.duration) {

        const progressPercent =
            (audio.currentTime / audio.duration) * 100;

        progress.value = progressPercent;

        currentTime.textContent =
            formatTime(audio.currentTime);

    }

});


// ================= DURATION =================

audio.addEventListener("loadedmetadata", () => {

    duration.textContent =
        formatTime(audio.duration);

});


// ================= CHANGE PROGRESS =================

progress.addEventListener("input", () => {

    if (audio.duration) {

        audio.currentTime =
            (progress.value / 100) * audio.duration;

    }

});


// ================= FORMAT TIME =================

function formatTime(time) {

    if (isNaN(time)) {
        return "0:00";
    }

    const minutes =
        Math.floor(time / 60);

    const seconds =
        Math.floor(time % 60);

    return minutes + ":" +
        (seconds < 10 ? "0" : "") +
        seconds;
}


// ================= VOLUME =================

volume.addEventListener("input", () => {

    audio.volume = volume.value;

});


// ================= SONG ENDED =================

audio.addEventListener("ended", () => {

    if (autoplay.checked) {

        nextSong();

    } else {

        playButton.textContent = "▶";

    }

});


// ================= PLAYLIST =================

function createPlaylist() {

    playlist.innerHTML = "";

    songs.forEach((song, index) => {

        const li = document.createElement("li");

        li.textContent =
            `${index + 1}. ${song.title} - ${song.artist}`;

        li.addEventListener("click", () => {

            currentSong = index;

            loadSong(currentSong);

            playSong();

        });

        playlist.appendChild(li);

    });

}


// ================= UPDATE PLAYLIST =================

function updatePlaylist() {

    const items =
        playlist.querySelectorAll("li");

    items.forEach((item, index) => {

        if (index === currentSong) {

            item.classList.add("active");

        } else {

            item.classList.remove("active");

        }

    });

}


// ================= KEYBOARD CONTROLS =================

document.addEventListener("keydown", (event) => {

    if (event.code === "Space") {

        event.preventDefault();

        if (audio.paused) {

            playSong();

        } else {

            pauseSong();

        }

    }

    if (event.code === "ArrowRight") {

        nextSong();

    }

    if (event.code === "ArrowLeft") {

        previousSong();

    }

});


// ================= INITIALIZE =================

loadSong(currentSong);

createPlaylist();

audio.volume = 1;