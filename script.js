
function scrollToDiary() {
    document.getElementById("diary").scrollIntoView({
        behavior: "smooth"
    });
}

function showSecret() {
    const secret = document.getElementById("secret");

    const isHidden =
        getComputedStyle(secret).display === "none";

    secret.style.display = isHidden ? "block" : "none";

    if (isHidden) {
        secret.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    }
}

function openPhoto(image) {
    const viewer = document.getElementById("photoViewer");

    document.getElementById("viewerImage").src = image.src;

    viewer.style.display = "flex";
}

function closePhoto() {
    document.getElementById("photoViewer").style.display = "none";

    document.getElementById("viewerImage").src = "";
}

document.getElementById("photoViewer").addEventListener(
    "click",
    function(event) {
        if (event.target === this) {
            closePhoto();
        }
    }
);

document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        closePhoto();
    }
});

const heartsContainer = document.getElementById("hearts");

const heartSymbols = ["♡", "♥", "❤", "💕"];

function createHeart() {
    const heart = document.createElement("span");

    heart.className = "heart";

    heart.textContent =
        heartSymbols[
            Math.floor(Math.random() * heartSymbols.length)
        ];

    heart.style.left = Math.random() * 100 + "%";

    heart.style.fontSize =
        (Math.random() * 20 + 12) + "px";

    heart.style.animationDuration =
        (Math.random() * 8 + 8) + "s";

    heartsContainer.appendChild(heart);

    setTimeout(function() {
        heart.remove();
    }, 16000);
}

setInterval(createHeart, 800);

const memories = document.querySelectorAll(".memory");

if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(
        function(entries, obs) {

            entries.forEach(function(entry) {

                if (entry.isIntersecting) {

                    entry.target.style.opacity = "1";

                    entry.target.style.transform =
                        "translateY(0)";

                    obs.unobserve(entry.target);
                }

            });

        },
        {
            threshold: 0.15
        }
    );

    memories.forEach(function(memory) {

        memory.style.opacity = "0";

        memory.style.transform = "translateY(30px)";

        memory.style.transition =
            "opacity .8s ease, transform .8s ease";

        observer.observe(memory);

    });

} else {

    memories.forEach(function(memory) {
        memory.style.opacity = "1";
    });

}
