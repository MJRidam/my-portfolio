
function createMiniGame() {

    if (document.getElementById("mini-game-launcher")) return;

    document.body.insertAdjacentHTML("beforeend", `
        <button class="mini-game-launcher"
                id="mini-game-launcher"
                aria-expanded="false">
            🎮 Play
        </button>

        <section class="mini-game-panel"
                 id="mini-game-panel"
                 role="dialog"
                 aria-label="Catch the Star game"
                 hidden>

            <div class="mini-game-header">
                <h2>⭐ Catch the Star</h2>

                <button class="mini-game-close"
                        id="mini-game-close"
                        aria-label="Close game">
                    &times;
                </button>
            </div>

            <p class="mini-game-description">
                Catch as many stars as possible in 20 seconds!
            </p>

            <div class="mini-game-stats">

                <div class="mini-game-stat">
                    Score
                    <strong id="mini-game-score">0</strong>
                </div>

                <div class="mini-game-stat">
                    Time
                    <strong id="mini-game-time">20</strong>
                </div>

                <div class="mini-game-stat">
                    Best
                    <strong id="mini-game-best">0</strong>
                </div>

            </div>

            <div class="mini-game-arena" id="mini-game-arena">
                <button class="mini-game-target"
                        id="mini-game-target"
                        aria-label="Catch the star"
                        hidden>
                    ⭐
                </button>
            </div>

            <button class="mini-game-start" id="mini-game-start">
                Start Game
            </button>

            <p class="mini-game-status"
               id="mini-game-status"
               aria-live="polite">
                Ready? Let's play!
            </p>

        </section>
    `);

    const launcher = document.getElementById("mini-game-launcher");
    const panel = document.getElementById("mini-game-panel");
    const closeButton = document.getElementById("mini-game-close");

    const arena = document.getElementById("mini-game-arena");
    const target = document.getElementById("mini-game-target");

    const startButton = document.getElementById("mini-game-start");
    const scoreDisplay = document.getElementById("mini-game-score");
    const timeDisplay = document.getElementById("mini-game-time");
    const bestDisplay = document.getElementById("mini-game-best");
    const status = document.getElementById("mini-game-status");

    let score = 0;
    let timeLeft = 20;
    let best = 0;
    let running = false;
    let timer = null;

    try {
        best = Number(localStorage.getItem("catch-star-best")) || 0;
    } catch (error) {
        best = 0;
    }

    bestDisplay.textContent = best;

    // Open and close game
    launcher.addEventListener("click", function () {

        panel.hidden = !panel.hidden;

        launcher.setAttribute(
            "aria-expanded",
            String(!panel.hidden)
        );

        if (!panel.hidden) {
            closeButton.focus();
        }

    });

    closeButton.addEventListener("click", closeGame);

    function closeGame() {
        panel.hidden = true;
        launcher.setAttribute("aria-expanded", "false");
        launcher.focus();
    }

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && !panel.hidden) {
            closeGame();
        }
    });

    // Move the star randomly
    function moveStar() {

        const maxX = Math.max(0, arena.clientWidth - target.offsetWidth);
        const maxY = Math.max(0, arena.clientHeight - target.offsetHeight);

        const x = Math.random() * maxX;
        const y = Math.random() * maxY;

        target.style.left = x + "px";
        target.style.top = y + "px";
    }

    // Start game
    function startGame() {

        clearInterval(timer);

        score = 0;
        timeLeft = 20;
        running = true;

        scoreDisplay.textContent = score;
        timeDisplay.textContent = timeLeft;

        status.textContent = "Catch those stars!";
        startButton.textContent = "Restart Game";

        target.hidden = false;
        moveStar();

        timer = setInterval(function () {

            timeLeft--;

            timeDisplay.textContent = timeLeft;

            if (timeLeft <= 0) {
                endGame();
            }

        }, 1000);
    }

    // Catch the star
    target.addEventListener("click", function () {

        if (!running) return;

        score++;

        scoreDisplay.textContent = score;

        moveStar();
    });

    // End game
    function endGame() {

        running = false;

        clearInterval(timer);

        target.hidden = true;

        startButton.textContent = "Play Again";

        status.textContent =
            `Time's up! You caught ${score} stars!`;

        if (score > best) {

            best = score;

            bestDisplay.textContent = best;

            try {
                localStorage.setItem("catch-star-best", best);
            } catch (error) {
                // The game still works if storage is unavailable.
            }

            status.textContent += " New personal best! 🏆";
        }
    }

    startButton.addEventListener("click", startGame);

    window.addEventListener("resize", function () {
        if (running) moveStar();
    });
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", createMiniGame);
} else {
    createMiniGame();
}
