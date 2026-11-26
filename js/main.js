
/*
  Wedding date:
  December 20, 2026 at 10:00 AM
  Myanmar time: UTC+06:30
*/

const weddingDate = new Date(
    "2026-12-12T10:00:00+06:30"
).getTime();

function updateCountdown() {

    const now = new Date().getTime();
    const distance = weddingDate - now;

    const days = Math.floor(
        distance / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (distance % (1000 * 60 * 60 * 24))
        / (1000 * 60 * 60)
    );

    const minutes = Math.floor(
        (distance % (1000 * 60 * 60))
        / (1000 * 60)
    );

    const seconds = Math.floor(
        (distance % (1000 * 60)) / 1000
    );

    if (distance <= 0) {

        document.querySelector(
            ".countdown-container"
        ).innerHTML = "<h3>Today is our special day! ❤️</h3>";

        return;
    }

    document.getElementById("days").textContent =
        String(days).padStart(2, "0");

    document.getElementById("hours").textContent =
        String(hours).padStart(2, "0");

    document.getElementById("minutes").textContent =
        String(minutes).padStart(2, "0");

    document.getElementById("seconds").textContent =
        String(seconds).padStart(2, "0");
}

updateCountdown();

setInterval(updateCountdown, 1000);


// Close mobile navigation after clicking a link

document.querySelectorAll(".nav-link").forEach(link => {

    link.addEventListener("click", () => {

        const menu = document.getElementById("mainNav");

        if (menu.classList.contains("show")) {

            bootstrap.Collapse
                .getOrCreateInstance(menu)
                .hide();
        }
    });

});
