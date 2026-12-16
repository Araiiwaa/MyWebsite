
// =====================================
// BATCOMPUTER BOOT SEQUENCE
// =====================================

window.addEventListener("load", () => {

    const bootScreen = document.getElementById("bootScreen");
    const bootText = document.getElementById("bootText");

    const messages = [
        "CONNECTING TO GOTHAM DATABASE...",
        "VERIFYING PERSONNEL ID...",
        "ACCESS GRANTED.",
        "WELCOME, PLENG."
    ];

    let index = 0;

    const bootInterval = setInterval(() => {

        if (index < messages.length) {
            bootText.textContent = messages[index];
            index++;
        } else {
            clearInterval(bootInterval);

            setTimeout(() => {
                bootScreen.classList.add("hidden");
            }, 500);
        }

    }, 450);

});


// =====================================
// HERO TYPING EFFECT
// =====================================

const typingText = document.getElementById("typingText");

const phrases = [
    "Student.",
    "Athlete.",
    "Data enthusiast.",
    "Always learning."
];

let phraseIndex = 0;
let letterIndex = 0;
let deleting = false;

function typeEffect() {

    const currentPhrase = phrases[phraseIndex];

    if (!deleting) {

        typingText.textContent =
            currentPhrase.substring(0, letterIndex + 1);

        letterIndex++;

        if (letterIndex === currentPhrase.length) {
            deleting = true;
            setTimeout(typeEffect, 1400);
            return;
        }

    } else {

        typingText.textContent =
            currentPhrase.substring(0, letterIndex - 1);

        letterIndex--;

        if (letterIndex === 0) {
            deleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
        }

    }

    setTimeout(typeEffect, deleting ? 45 : 90);
}

typeEffect();


// =====================================
// COMIC PHOTO VIEWER
// =====================================

const galleryImages = document.querySelectorAll(".gallery-grid img");

const imageViewer = document.getElementById("imageViewer");
const viewerImage = document.getElementById("viewerImage");
const closeViewer = document.getElementById("closeViewer");

galleryImages.forEach((img) => {

    img.addEventListener("click", () => {

        viewerImage.src = img.src;
        viewerImage.alt = img.alt;

        imageViewer.classList.add("active");

    });

});

function closeGallery() {
    imageViewer.classList.remove("active");
}

closeViewer.addEventListener("click", closeGallery);

imageViewer.addEventListener("click", (event) => {

    if (event.target === imageViewer) {
        closeGallery();
    }

});

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {
        closeGallery();
    }

});

/* =================================
   V3: INTERACTIVE BATCOMPUTER
================================= */

const terminalForm = document.getElementById("terminalForm");
const terminalInput = document.getElementById("terminalInput");
const terminalOutput = document.getElementById("terminalOutput");

function terminalPrint(message, className = "") {
    const line = document.createElement("p");
    line.textContent = message;

    if (className) {
        line.className = className;
    }

    terminalOutput.appendChild(line);
    terminalOutput.scrollTop = terminalOutput.scrollHeight;
}

const terminalCommands = {
    help: [
        "AVAILABLE COMMANDS:",
        "about     - Who is behind this computer?",
        "projects  - View featured projects.",
        "skills    - Display skill categories.",
        "github    - Open the GitHub profile.",
        "cassandra - Search the classified database.",
        "clear     - Clear the terminal."
    ],

    about: [
        "PERSONNEL FILE: ARAIIWAA",
        "Student, athlete, and aspiring data/technology enthusiast.",
        "Interests: sports, programming, data science, and exploration."
    ],

    projects: [
        "PROJECT DATABASE:",
        "Football match prediction",
        "Volleyball performance research",
        "Rohlik sales prediction",
        "Explore the project section for more details."
    ],

    skills: [
        "SKILL TREE:",
        "Programming: Python, Java, HTML, CSS, JavaScript",
        "Data: Machine learning, statistics, visualization",
        "Other: Football, volleyball, leadership"
    ],

    cassandra: [
        "ACCESSING CLASSIFIED DATABASE...",
        "SUBJECT: CASSANDRA CAIN",
        "ALIAS: ORPHAN",
        "STATUS: FILE UNLOCKED."
    ]
};

terminalForm?.addEventListener("submit", function (event) {
    event.preventDefault();

    const command = terminalInput.value.trim().toLowerCase();

    if (!command) return;

    terminalPrint("guest@batcomputer:~$ " + command);

    if (command === "clear") {
        terminalOutput.replaceChildren();
    } else if (command === "github") {
        terminalPrint("Opening GitHub profile...");
        window.open(
            "https://github.com/Araiiwaa",
            "_blank",
            "noopener,noreferrer"
        );
    } else if (terminalCommands[command]) {
        terminalCommands[command].forEach(message => {
            terminalPrint(message);
        });
    } else {
        terminalPrint(
            "COMMAND NOT RECOGNIZED. Type 'help' for available commands."
        );
    }

    terminalInput.value = "";
});

/* =================================
   V3: LIVE GITHUB INTEGRATION
================================= */

const githubUsername = "Araiiwaa";
const githubRepos = document.getElementById("githubRepos");
const githubBio = document.getElementById("githubBio");

async function loadGitHub() {
    if (!githubRepos) return;

    try {
        const headers = {
            Accept: "application/vnd.github+json"
        };

        const [profileResponse, reposResponse] = await Promise.all([
            fetch(`https://api.github.com/users/${githubUsername}`, { headers }),
            fetch(
                `https://api.github.com/users/${githubUsername}/repos?sort=updated&per_page=6`,
                { headers }
            )
        ]);

        if (!profileResponse.ok || !reposResponse.ok) {
            throw new Error("GitHub could not be reached.");
        }

        const profile = await profileResponse.json();
        const repos = await reposResponse.json();

        if (githubBio) {
            githubBio.textContent =
                profile.bio || "Developer profile and public projects.";
        }

        githubRepos.replaceChildren();

        if (repos.length === 0) {
            githubRepos.textContent = "No public repositories found yet.";
            return;
        }

        repos.forEach(repo => {
            const card = document.createElement("article");
            card.className = "repo-card";

            const title = document.createElement("h3");
            title.textContent = repo.name;

            const description = document.createElement("p");
            description.textContent =
                repo.description || "No description provided.";

            const meta = document.createElement("div");
            meta.className = "repo-meta";

            const language = document.createElement("span");
            language.textContent = repo.language || "Other";

            const stars = document.createElement("span");
            stars.textContent = `★ ${repo.stargazers_count}`;

            const link = document.createElement("a");
            link.className = "repo-link";
            link.href = repo.html_url;
            link.target = "_blank";
            link.rel = "noopener noreferrer";
            link.textContent = "VIEW REPOSITORY ↗";

            meta.append(language, stars);
            card.append(title, description, meta, link);
            githubRepos.appendChild(card);
        });

    } catch (error) {
        githubRepos.textContent =
            "Unable to load repositories. Visit github.com/Araiiwaa instead.";
        console.error("GitHub loading error:", error);
    }
}

loadGitHub();

/* =================================
   V3: CASSANDRA CAIN EASTER EGG
================================= */

const secretButton = document.getElementById("secretButton");
const secretMessage = document.getElementById("secretMessage");

secretButton?.addEventListener("click", function () {
    secretMessage.classList.toggle("hidden");

    if (!secretMessage.classList.contains("hidden")) {
        secretButton.textContent = "FILE UNLOCKED ✓";
    } else {
        secretButton.textContent = "ACCESS CLASSIFIED FILE";
    }
});