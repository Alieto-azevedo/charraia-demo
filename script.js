const openButton = document.getElementById("openButton");

const closeButton = document.getElementById("closeInvitation");

const envelope = document.querySelector(".envelope");

const openingScreen = document.getElementById("openingScreen");

const invitation = document.getElementById("invitation");

openButton.addEventListener("click", () => {

    envelope.classList.add("opened");

    setTimeout(() => {

        openingScreen.classList.add("hidden");

        invitation.classList.remove("hidden");

		music.play();

		musicPlaying = true;

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }, 900);

});

closeButton.addEventListener("click", () => {

    invitation.classList.add("hidden");

    openingScreen.classList.remove("hidden");

    envelope.classList.remove("opened");

});

const music = document.getElementById("bgMusic");

const musicToggle = document.getElementById("musicToggle");

let musicPlaying = false;

musicToggle.addEventListener("click", () => {

    if (musicPlaying) {

        music.pause();

        musicToggle.textContent = "🔇 Música";

    } else {

        music.play();

        musicToggle.textContent = "🔊 Música";

    }

    musicPlaying = !musicPlaying;

});