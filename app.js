const tossSides = ["hd", "tl"];
const choices = ["bat", "bowl"];
const playItems = [
  "score",
  "extras",
  "score",
  "score",
  "score",
  "wicket","wicket","wicket",
  "score",
  "extras",
  "score",
  "score",
  "score",
];

const playItemDetails = {
  score: [0, 1, 2, 3, 4, 6],
  wicket: ["bowled", "caught", "run out", "lbw", "stumped"],
  extras: ["wide", "no ball", "bye", "leg bye"],
};

let playerName = null;
let teamId = null;
let isTossWon = null;
let userPlaying = null;
let wickets = 0;
let score = 0;
let target = 0;
let lastPlayerScore = 0;

const nameWrapper = document.getElementById("name-wrapper");
const teamWrapper = document.getElementById("teams-wrapper");
const tossWrapper = document.getElementById("toss-wrapper");
const electedWrapper = document.getElementById("elected-wrapper");
const playWrapper = document.getElementById("play-wrapper");

const nameNextButton = nameWrapper?.querySelector("#next");
const teamNextButton = teamWrapper?.querySelector("#next");
const tossNextButton = tossWrapper?.querySelector("#next");
const electedNextButton = electedWrapper?.querySelector("#next");
const playClickButton = playWrapper?.querySelector("#play");

const wicketSpan = playWrapper?.querySelector("#wickets");
const scoreSpan = playWrapper?.querySelector("#score");
const playTypeSpan = playWrapper?.querySelector("#play-type");
const targetSpan = playWrapper?.querySelector("#target");

// ==========================
// SOUNDS
// ==========================
const clickSound = new Audio("click.mp3");
const selectSound = new Audio("select.mp3");
const tossSound = new Audio("toss.mp3");
const playSound = new Audio("play.mp3");
const cheerSound = new Audio("cheer.mp3");

function playAudio(audio) {
  audio.currentTime = 0;
  audio.play();
}

// ==========================
// NAME SELECTION
// ==========================
function getPlayerName() {
  const nameInput = nameWrapper.querySelector("#name");
  playerName = nameInput.value;
}

function nameNextClickHanlder() {
  getPlayerName();
  nameWrapper.remove();
  alert(`Hello, ${playerName}! Let's play cricket!`);
  teamWrapper.classList.replace("hide", "show");
  playAudio(clickSound);
}
nameNextButton?.addEventListener("click", nameNextClickHanlder);

// ==========================
// TEAM SELECTION
// ==========================
const teams = teamWrapper.getElementsByClassName("team");

function teamClickHandler(event) {
  for (let i = 0; i < teams.length; i++) {
    const team = teams[i];
    team.classList.remove("selected");
  }
  event.currentTarget.classList.add("selected");
  teamId = event.currentTarget.id;
}

for (let i = 0; i < teams.length; i++) {
  const team = teams[i];
  team.addEventListener("click", (event) => {
    playAudio(selectSound);
    teamClickHandler(event);
  });
}

function teamNextClickHanlder() {
  teamWrapper.remove();
  alert(`Hello, ${playerName}! You've selected ${teamId}!`);
  tossWrapper.classList.replace("hide", "show");
  playAudio(clickSound);
}
teamNextButton?.addEventListener("click", teamNextClickHanlder);

// ==========================
// TOSS SELECTION (FIXED DOUBLE ALERT)
// ==========================
let tosses = tossWrapper.getElementsByClassName("toss");

// Remove old listeners by cloning to prevent double alerts
for (let i = 0; i < tosses.length; i++) {
  const toss = tosses[i];
  const newToss = toss.cloneNode(true);
  toss.parentNode.replaceChild(newToss, toss);
}

// Re-select toss buttons after cloning
tosses = tossWrapper.getElementsByClassName("toss");

// Attach single listener
for (let i = 0; i < tosses.length; i++) {
  const toss = tosses[i];
  toss.addEventListener("click", (event) => {
    playAudio(tossSound);

    const tossId = toss.id;
    const tossNumber = Math.round(Math.random());
    const winToss = tossSides[tossNumber];

    if (tossId === winToss) {
      isTossWon = true;
      alert("You won the toss");
    } else {
      isTossWon = false;
      alert("You lost the toss");
    }
  });
}

function electComputerChoice() {
  const choiceNumber = Math.round(Math.random());
  return choices[choiceNumber];
}

function tossNextClickHanlder() {
  tossWrapper.remove();
  playAudio(clickSound);
  if (isTossWon) {
    electedWrapper.classList.replace("hide", "show");
  } else {
    const computerChoice = electComputerChoice();
    if (computerChoice === "bat") userPlaying = "bowl";
    else userPlaying = "bat";

    playTypeSpan.innerText = userPlaying;
    alert(
      `Computer has elected to ${computerChoice} first. You will ${userPlaying} first.`
    );
    playWrapper.classList.replace("hide", "show");
  }
}

tossNextButton?.addEventListener("click", tossNextClickHanlder);

// ==========================
// ELECTED SELECTION (BAT/BOWL)
// ==========================
const electingChoices = electedWrapper.getElementsByClassName("side");

for (let i = 0; i < electingChoices.length; i++) {
  const choice = electingChoices[i];
  choice.addEventListener("click", (event) => {
    playAudio(selectSound);
    const choiceId = event.currentTarget.id;
    userPlaying = choiceId;
    playTypeSpan.innerText = userPlaying;

    for (let j = 0; j < electingChoices.length; j++) {
      electingChoices[j].classList.remove("selected");
    }
    event.currentTarget.classList.add("selected");
  });
}

function electedNextClickHanlder() {
  electedWrapper.remove();
  alert(`You have elected to ${userPlaying} first.`);
  playWrapper.classList.replace("hide", "show");
  playAudio(clickSound);
}
electedNextButton?.addEventListener("click", electedNextClickHanlder);

// ==========================
// PLAY GAME
// ==========================
function playClickHandler(event) {
  if (!checkIfSpaceClick(event)) return;

  const category = getCategory();
  const playItem = getSubCategory(category);

  switch (category) {
    case "score":
      updateScore(playItem, false);
      break;

    case "wicket":
      updateWickets(playItem);
      break;

    case "extras":
      updateScore(category, true);
      break;
  }

  if (wickets === 10 || (score >= target && target)) {
    stopInnings();
  }
}

playClickButton.addEventListener("click", () => {
  playAudio(playSound);
  hanldePlayClickBtn();
});

function hanldePlayClickBtn() {
  document.addEventListener("keydown", playClickHandlerWithSound);
  alert("Press Spacebar to play the balls");
  playClickButton.remove();
}

function playClickHandlerWithSound(event) {
  if (!checkIfSpaceClick(event)) return;
  playAudio(playSound);
  playClickHandler(event);
}

// ==========================
// GAME LOGIC FUNCTIONS
// ==========================
function updateWickets(wicketType) {
  alert(`Oooo, ${wicketType}`);
  wicketSpan.innerText = ++wickets;
  lastPlayerScore = 0;
}

const originalUpdateScore = updateScore;
function updateScore(currentScore, isExtra) {
  if (isExtra) {
    alert(`Yoyy, ${currentScore}`);
    score += 1;
  } else {
    alert(`Yoyy, ${currentScore}`);
    score += currentScore;
    lastPlayerScore += currentScore;
  }

  scoreSpan.innerText = score;

  // Play cheer every 10 runs or 50+
  if ((!isExtra && lastPlayerScore % 10 === 0) || lastPlayerScore >= 50) {
    playAudio(cheerSound);
  }

  if (lastPlayerScore >= 50) alert("You've scored Fiftyyy");
}

function checkIfSpaceClick(event) {
  return event.code === "Space";
}

function getCategory() {
  const playItemType = Math.floor(Math.random() * playItems.length);
  return playItems[playItemType];
}

function getSubCategory(category) {
  const subItems = playItemDetails[category];
  return subItems[Math.floor(Math.random() * subItems.length)];
}

function stopInnings() {
  if (!target) stopFirstInnings();
  else stopSecondInnings();
}

function stopFirstInnings() {
  alert("Innings End");
  target = score + 1;
  score = 0;
  wickets = 0;
  scoreSpan.innerText = score;
  wicketSpan.innerText = wickets;
  targetSpan.innerText = target;

  userPlaying = userPlaying === "bat" ? "bowl" : "bat";
  playTypeSpan.innerText = userPlaying;
}

function stopSecondInnings() {
  if (userPlaying === "bat") alert("Inning Completed, You won");
  else alert("Inning Finished, You Lost");
}
