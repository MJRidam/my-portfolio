
(() => {

    const root = document.getElementById("personal-interactive");
    const page = document.body.dataset.personalPage;

    if (!root || !page) return;

    // =================================
    // THOUGHTS: PRIVATE REFLECTION JOURNAL
    // =================================

    function showThoughts() {

        root.innerHTML = `
            <h2 class="pp-heading">Thought Lab</h2>

            <p class="pp-subtitle">
                A couple of things I've learned along the way.
                What do you think about them?
            </p>

            <div class="pp-grid">

                <article class="pp-card">
                    <h3>Community matters</h3>

                    <p>
                        I like Hack Club because it creates
                        a supportive environment where
                        developers can learn and help each other.
                    </p>
                </article>

                <article class="pp-card">
                    <h3>Keep learning</h3>

                    <p>
                        Learning Tailwind CSS helped me
                        understand faster ways to style websites.
                        But learning regular CSS is important too.
                    </p>
                </article>

            </div>

            <div class="pp-card" style="margin-top:20px">

                <h3>Your turn to reflect</h3>

                <p>
                    What's one interesting thing you've learned recently?
                    Write it down and save it privately in this browser.
                </p>

                <textarea
                    id="thought-note"
                    class="pp-input"
                    rows="4"
                    placeholder="Today I learned..."
                ></textarea>

                <button class="pp-button" id="save-thought">
                    Save my reflection
                </button>

                <button class="pp-button" id="clear-thought"
                        style="background:#4b5563">
                    Clear
                </button>

                <p class="pp-status" id="thought-status"
                   aria-live="polite">
                    Your reflection stays in this browser.
                </p>

            </div>
        `;

        const note = document.getElementById("thought-note");
        const status = document.getElementById("thought-status");

        try {
            note.value = localStorage.getItem("thought-reflection") || "";
        } catch (error) {
            status.textContent = "Browser storage is unavailable.";
        }

        document.getElementById("save-thought").addEventListener(
            "click", function () {

                try {
                    localStorage.setItem("thought-reflection", note.value);

                    status.textContent = "Reflection saved!";
                } catch (error) {
                    status.textContent = "Could not save this reflection.";
                }

            }
        );

        document.getElementById("clear-thought").addEventListener(
            "click", function () {

                note.value = "";

                try {
                    localStorage.removeItem("thought-reflection");
                    status.textContent = "Your reflection was cleared.";
                } catch (error) {
                    status.textContent = "Could not clear saved data.";
                }

            }
        );
    }


    // =================================
    // HOBBIES: CHESS, CODING, DRUMMING
    // =================================

    function showHobbies() {

        root.innerHTML = `
            <h2 class="pp-heading">Hobby Playground</h2>

            <p class="pp-subtitle">
                Don't just read about my hobbies.
                Try a few activities!
            </p>

            <div class="pp-grid">

                <article class="pp-card">

                    <h3>Chess Challenge</h3>

                    <p>
                        What is the objective of a chess game?
                    </p>

                    <div id="chess-options">
                        <button class="pp-button"
                                data-answer="wrong">
                            Capture the king
                        </button>

                        <button class="pp-button"
                                data-answer="correct">
                            Checkmate the opponent's king
                        </button>

                        <button class="pp-button"
                                data-answer="wrong">
                            Capture every piece
                        </button>
                    </div>

                    <p id="chess-result"
                       class="pp-status"
                       aria-live="polite">
                        Choose your answer!
                    </p>

                    <button class="pp-button"
                            id="chess-reset"
                            style="background:#4b5563">
                        Try again
                    </button>

                </article>


                <article class="pp-card">

                    <h3>HTML Playground</h3>

                    <p>
                        Write some HTML and see your result!
                    </p>

                    <textarea
                        id="html-code"
                        class="pp-editor"
                        spellcheck="false"
                    ></textarea>

                    <button class="pp-button" id="run-html">
                        Run HTML
                    </button>

                    <iframe
                        id="html-preview"
                        class="pp-preview"
                        sandbox
                        title="HTML code preview"
                    ></iframe>

                </article>


                <article class="pp-card">

                    <h3>Virtual Drum Pad</h3>

                    <p>
                        Click the pads to play some original
                        electronic drum sounds.
                    </p>

                    <div class="pp-drum-buttons">

                        <button class="pp-button"
                                data-drum="kick">
                            Kick
                        </button>

                        <button class="pp-button"
                                data-drum="snare">
                            Snare
                        </button>

                        <button class="pp-button"
                                data-drum="hat">
                            Hi-hat
                        </button>

                    </div>

                    <p id="drum-status"
                       class="pp-status"
                       aria-live="polite">
                        Tap a drum to hear it.
                    </p>

                </article>

            </div>
        `;

        // Chess quiz
        const options = document.querySelectorAll("[data-answer]");
        const chessResult = document.getElementById("chess-result");

        options.forEach(button => {

            button.addEventListener("click", function () {

                if (this.dataset.answer === "correct") {
                    chessResult.textContent =
                        "Correct! The goal is checkmate, not capturing the king. 🎉";
                } else {
                    chessResult.textContent =
                        "Not quite! Try again. Think about checkmate.";
                }

            });

        });

        document.getElementById("chess-reset").addEventListener(
            "click", function () {

                chessResult.textContent = "Choose your answer!";

            }
        );


        // HTML playground
        const editor = document.getElementById("html-code");
        const preview = document.getElementById("html-preview");

        editor.value =
            '<h1>Hello, world!</h1>\n' +
            '<p>I am learning HTML!</p>\n' +
            '<button>My first button</button>';

        function runHTML() {
            preview.srcdoc = editor.value;
        }

        runHTML();

        document.getElementById("run-html").addEventListener(
            "click", runHTML
        );


        // Original electronic drum sounds
        let audioContext = null;

        function playDrum(type) {

            const Audio = window.AudioContext ||
                          window.webkitAudioContext;

            const status = document.getElementById("drum-status");

            if (!Audio) {
                status.textContent = "Audio is not supported by this browser.";
                return;
            }

            try {

                if (!audioContext) {
                    audioContext = new Audio();
                }

                if (audioContext.state === "suspended") {
                    audioContext.resume();
                }

                const now = audioContext.currentTime;

                if (type === "kick") {

                    const oscillator = audioContext.createOscillator();
                    const gain = audioContext.createGain();

                    oscillator.type = "sine";

                    oscillator.frequency.setValueAtTime(150, now);
                    oscillator.frequency.exponentialRampToValueAtTime(
                        45, now + 0.16
                    );

                    gain.gain.setValueAtTime(0.8, now);
                    gain.gain.exponentialRampToValueAtTime(
                        0.001, now + 0.2
                    );

                    oscillator.connect(gain);
                    gain.connect(audioContext.destination);

                    oscillator.start(now);
                    oscillator.stop(now + 0.21);

                } else {

                    const duration = type === "snare" ? 0.2 : 0.07;
                    const buffer = audioContext.createBuffer(
                        1,
                        Math.ceil(audioContext.sampleRate * duration),
                        audioContext.sampleRate
                    );

                    const data = buffer.getChannelData(0);

                    for (let i = 0; i < data.length; i++) {
                        data[i] = Math.random() * 2 - 1;
                    }

                    const source = audioContext.createBufferSource();
                    const filter = audioContext.createBiquadFilter();
                    const gain = audioContext.createGain();

                    source.buffer = buffer;
                    filter.type = "highpass";

                    filter.frequency.value =
                        type === "snare" ? 1200 : 7000;

                    gain.gain.setValueAtTime(
                        type === "snare" ? 0.45 : 0.22, now
                    );

                    gain.gain.exponentialRampToValueAtTime(
                        0.001, now + duration
                    );

                    source.connect(filter);
                    filter.connect(gain);
                    gain.connect(audioContext.destination);

                    source.start(now);
                    source.stop(now + duration);

                }

                status.textContent = "Playing " + type + "! 🎶";

            } catch (error) {
                status.textContent = "Could not play this sound.";
            }
        }

        document.querySelectorAll("[data-drum]").forEach(button => {

            button.addEventListener("click", function () {
                playDrum(this.dataset.drum);
            });

        });

    }


    // =================================
    // FAVORITES: MOOD RECOMMENDER
    // =================================

    function showFavorites() {

        root.innerHTML = `
            <h2 class="pp-heading">Find Your Vibe</h2>

            <p class="pp-subtitle">
                My favorite things include chess, coding,
                drumming and music. Which one fits your mood today?
            </p>

            <div class="pp-grid">

                <button class="pp-button" data-mood="focus">
                    I want to focus
                </button>

                <button class="pp-button" data-mood="create">
                    I want to create
                </button>

                <button class="pp-button" data-mood="relax">
                    I want to relax
                </button>

                <button class="pp-button" data-mood="energy">
                    I need some energy
                </button>

            </div>

            <div class="pp-result"
                 id="favorite-result"
                 aria-live="polite">
                Choose a mood to get a recommendation!
            </div>
        `;

        const recommendations = {

            focus: {
                title: "Chess",
                description:
                    "Try chess! I enjoy the strategy and finding better moves."
            },

            create: {
                title: "Coding",
                description:
                    "Try building something! Coding lets you turn ideas into real projects."
            },

            relax: {
                title: "Music",
                description:
                    "Listen to some music. I enjoy how it can be relaxing and inspiring."
            },

            energy: {
                title: "Drumming",
                description:
                    "Try drumming! Rhythm and coordination make it an energetic activity."
            }

        };

        document.querySelectorAll("[data-mood]").forEach(button => {

            button.addEventListener("click", function () {

                const choice = recommendations[this.dataset.mood];

                document.getElementById("favorite-result").innerHTML =
                    `<strong>${choice.title}</strong><br>${choice.description}`;

            });

        });

    }


    // =================================
    // GOALS: PRACTICE PLAN BUILDER
    // =================================

    function showGoals() {

        root.innerHTML = `
            <h2 class="pp-heading">Goal Builder</h2>

            <p class="pp-subtitle">
                My goals include improving at chess, web development
                and drumming. Choose an area and build your own
                small practice plan inspired by them.
            </p>

            <div class="pp-card">

                <h3>Choose an area to work on</h3>

                <select id="goal-choice" class="pp-input">

                    <option value="web">
                        Web Development
                    </option>

                    <option value="chess">
                        Chess
                    </option>

                    <option value="drums">
                        Drumming
                    </option>

                </select>

                <button class="pp-button" id="generate-plan">
                    Build My Plan
                </button>

                <div id="goal-plan"></div>

            </div>
        `;

        const plans = {

            web: [
                "Choose one small feature for a website.",
                "Build the feature using HTML, CSS or JavaScript.",
                "Test it, fix problems and document what you learned."
            ],

            chess: [
                "Review one of your previous chess games.",
                "Practice recognizing tactical patterns.",
                "Write down one mistake and what you learned from it."
            ],

            drums: [
                "Choose a drum beat or rhythm to learn.",
                "Practice the rhythm slowly and consistently.",
                "Record a practice session and listen for improvements."
            ]

        };

        document.getElementById("generate-plan").addEventListener(
            "click", function () {

                const area = document.getElementById("goal-choice").value;
                const plan = plans[area];
                const storageKey = "goal-plan-" + area;

                let saved = [];

                try {
                    saved = JSON.parse(
                        localStorage.getItem(storageKey) || "[]"
                    );

                    if (!Array.isArray(saved)) saved = [];

                } catch (error) {
                    saved = [];
                }

                const planContainer =
                    document.getElementById("goal-plan");

                planContainer.innerHTML = `
                    <h3 style="margin-top:20px">
                        Your practice checklist
                    </h3>

                    <div class="pp-progress-track">
                        <div class="pp-progress-fill"
                             id="goal-progress"></div>
                    </div>

                    <p class="pp-status" id="goal-progress-text"></p>

                    <div class="pp-checklist">
                        ${plan.map((step, index) => `
                            <label>
                                <input type="checkbox"
                                       class="goal-step"
                                       data-index="${index}"
                                       ${saved.includes(index) ? "checked" : ""}>
                                <span>${step}</span>
                            </label>
                        `).join("")}
                    </div>

                    <p class="pp-status">
                        Your checklist is saved in this browser only.
                    </p>
                `;

                const checkboxes =
                    planContainer.querySelectorAll(".goal-step");

                function updateProgress() {

                    const completed = [...checkboxes]
                        .filter(box => box.checked).length;

                    const percentage =
                        Math.round((completed / plan.length) * 100);

                    document.getElementById("goal-progress").style.width =
                        percentage + "%";

                    document.getElementById("goal-progress-text")
                        .textContent =
                        `${completed} of ${plan.length} steps completed (${percentage}%)`;

                    try {
                        localStorage.setItem(
                            storageKey,
                            JSON.stringify(
                                [...checkboxes]
                                    .filter(box => box.checked)
                                    .map(box => Number(box.dataset.index))
                            )
                        );
                    } catch (error) {
                        // Checklist still works without storage.
                    }
                }

                checkboxes.forEach(box => {
                    box.addEventListener("change", updateProgress);
                });

                updateProgress();

            }
        );

    }


    // =================================
    // LOAD THE CORRECT PAGE
    // =================================

    switch (page) {

        case "thoughts":
            showThoughts();
            break;

        case "hobbies":
            showHobbies();
            break;

        case "favorites":
            showFavorites();
            break;

        case "goals":
            showGoals();
            break;

    }

})();
