const game = document.getElementById("game");
const startButton = document.getElementById("start");
const scoreText = document.getElementById("score");
const livesText = document.getElementById("lives");
const message = document.getElementById("message");

const moreMenuBtn = document.getElementById("more-menu-btn");
const moreMenu = document.getElementById("more-menu");
const navLinks = Array.from(document.querySelectorAll("nav > a"));

let score = 0;
let lives = 3;
let spawnTimer;
let moveTimer;
let startTime;

function applyTheme(theme) {
    const isLight = theme === "light";
    document.body.classList.toggle("light", isLight);
    localStorage.setItem("theme", isLight ? "light" : "dark");
}

const savedTheme = localStorage.getItem("theme");
const systemTheme = window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
applyTheme(savedTheme === "light" || savedTheme === "dark" ? savedTheme : systemTheme);

function createAsteroid() {
    const asteroid = document.createElement("img");
    asteroid.src = "MM3D_Moon.webp";
    asteroid.alt = "asteroid";
    asteroid.className = "asteroid";
    asteroid.draggable = false;
    asteroid.style.left = Math.random() * (game.clientWidth - 70) + "px";
    asteroid.style.top = "-70px";

    asteroid.addEventListener("pointerdown", function () {
        asteroid.remove();
        score += 1;
        scoreText.textContent = score;
    });

    asteroid.style.animationDuration = (2 + Math.random() * 4) + "s";
    asteroid.style.animationDirection = Math.random() < 0.5 ? "normal" : "reverse";

    game.appendChild(asteroid);
}

function moveAsteroids() {
    const speed = 2 + (Date.now() - startTime) / 10000;

    document.querySelectorAll("#game .asteroid").forEach(function (asteroid) {
        const top = parseFloat(asteroid.style.top) + speed;
        asteroid.style.top = top + "px";

        if (top > game.clientHeight - 70 && lives > 0) {
            asteroid.remove();
            lives -= 1;
            livesText.textContent = lives;
            if (lives === 0) {
                endGame();
            }
        }
    });
}

function startGame() {
    clearInterval(spawnTimer);
    clearInterval(moveTimer);

    score = 0;
    startTime = Date.now();
    lives = 3;
    scoreText.textContent = score;
    livesText.textContent = lives;
    message.textContent = "";
    game.innerHTML = "";
    startButton.disabled = true;
    spawnTimer = setInterval(createAsteroid, 900);
    moveTimer = setInterval(moveAsteroids, 20);
}

function endGame() {
    clearInterval(spawnTimer);
    clearInterval(moveTimer);
    game.innerHTML = "";
    startButton.disabled = false;
    message.textContent = "Game Over! Your score: " + score;
}

function closeMoreMenu() {
    moreMenu.hidden = true;
    moreMenuBtn.setAttribute("aria-expanded", "false");
}

function syncMoreMenu(activeLink) {
    moreMenu.innerHTML = "";

    navLinks.forEach(function (link) {
        if (link === activeLink) return;

        const clone = link.cloneNode(true);
        clone.classList.remove("current");
        clone.addEventListener("click", function (event) {
            event.preventDefault();
            closeMoreMenu();
            handleNavSelect(link);
        });
        moreMenu.appendChild(clone);
    });

    const themeBtn = document.createElement("button");
    themeBtn.type = "button";
    themeBtn.className = "theme-toggle-btn";

    function updateThemeLabel() {
        const isLight = document.body.classList.contains("light");
        themeBtn.textContent = isLight ? "Dark mode" : "Light mode";
        themeBtn.setAttribute("aria-label", isLight ? "Switch to dark mode" : "Switch to light mode");
        themeBtn.setAttribute("aria-pressed", String(isLight));
    }

    updateThemeLabel();
    themeBtn.addEventListener("click", function (event) {
        event.stopPropagation();
        const nextTheme = document.body.classList.contains("light") ? "dark" : "light";
        applyTheme(nextTheme);
        updateThemeLabel();
    });

    moreMenu.appendChild(themeBtn);
}

function handleNavSelect(link) {
    const id = link.getAttribute("href");

    document.querySelectorAll("main section").forEach(function (section) {
        section.classList.toggle("active", "#" + section.id === id);
    });
    navLinks.forEach(function (item) {
        item.classList.toggle("current", item === link);
    });

    document.body.classList.add("open");
    syncMoreMenu(link);
    closeMoreMenu();

    if (id !== "#play" && startButton.disabled) {
        endGame();
    }
    window.scrollTo(0, 0);
}

startButton.addEventListener("click", startGame);

navLinks.forEach(function (link) {
    link.addEventListener("click", function (event) {
        event.preventDefault();
        handleNavSelect(link);
    });
});

moreMenuBtn.addEventListener("click", function (event) {
    event.stopPropagation();
    const isOpen = !moreMenu.hidden;
    moreMenu.hidden = isOpen;
    moreMenuBtn.setAttribute("aria-expanded", String(!isOpen));
});

document.addEventListener("click", function (event) {
    if (!moreMenu.hidden && !event.target.closest("nav")) {
        closeMoreMenu();
    }
});

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && !moreMenu.hidden) {
        closeMoreMenu();
    }
});
