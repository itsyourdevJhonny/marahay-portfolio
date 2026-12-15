/* ============================================================
   A DAY BEHIND THE BADGE — script.js
   VANILLA JS ONLY. No frameworks, no libraries.
   1) Mobile nav  2) Storyboard tabs  3) Video overlay
   4) Interactive 3D Guard — pure Canvas 2D + 3D projection
   ============================================================ */

// ---------- 1. Mobile nav ----------
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");
navToggle.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", open);
  navToggle.textContent = open ? "✕" : "☰";
});
navLinks.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    navLinks.classList.remove("open");
    navToggle.textContent = "☰";
  }),
);

// ---------- 2. Storyboard ----------
const SCENES = [
  {
    emoji: "🛵",
    label: "SEQUENCE 1 • MORNING AT THE GATE",
    title: "Morning at the Gate",
    desc: "The day starts before anyone arrives.",
    panels: [
      "A tricycle speeds past the campus gate while the guard watches from the sidewalk.",
      "The guard stands alone by the stairs, waiting for the campus to wake up.",
      "Top view of his desk — logbook, flashlight, keyboard, coffee. Everything in its place.",
      "The guard sits at his desk inside the guardhouse, checking his station.",
      "Close-up: he looks out the window, focused and alert.",
      "He looks outside — the morning is quiet, but he stays ready.",
      "A student stands alone in front of the closed gate, waiting to enter.",
      "Wide shot: the “I ❤️ NwSSU” landmark — the campus he protects.",
      "The guard lifts the barrier as a tricycle enters the campus.",
    ],
  },
  {
    emoji: "🚪",
    label: "SEQUENCE 2 • GATE DUTY",
    title: "Gate Duty",
    desc: "Every person who enters passes through him first.",
    panels: [
      "The guard waves a tricycle through the gate.",
      "He peeks out from the guardhouse, checking who’s coming next.",
      "He leans on the railing, watching the entrance.",
      "Students walk in groups along the campus street.",
      "Wide shot: the guard watches the road while tricycles and students pass.",
      "A student walks past the “Northwest Samar State University” wall.",
      "Two students walk together, unaware the guard is watching over them.",
      "Overhead shot: students crossing while the guard keeps watch.",
      "The guard stands inside the guardhouse doorway, still on duty.",
    ],
  },
  {
    emoji: "💬",
    label: "SEQUENCE 3 • THE GUARDHOUSE ENCOUNTER",
    title: "The Guardhouse Encounter",
    desc: "A small moment that changes the day.",
    panels: [
      "Students gather at the guard’s desk, talking to him.",
      "A student with pigtails looks shocked while talking to the guard.",
      "The guard listens — two students in front, one student close to camera.",
      "More students arrive at the desk. The guard stays calm.",
      "A male student looks tired and worried while the guard listens.",
      "Close-up: the guard’s uniform from behind — he turns to respond.",
      "The guard turns, surprised by what the student says.",
      "The guard and a student face each other across the desk.",
      "The guard talks to the student while another student listens closely.",
    ],
  },
  {
    emoji: "🤝",
    label: "SEQUENCE 4 • THE CONVERSATION CONTINUES",
    title: "The Conversation Continues",
    desc: "He doesn’t just guard the gate — he listens.",
    panels: [
      "The same student looks worried as she talks to the guard.",
      "The guard answers while the student listens at the desk.",
      "The guard turns to walk away, the student follows.",
      "The student looks sad. The guard stays beside her.",
      "The guard speaks to the student while a boy watches from the side.",
      "A male student reacts, surprised by what the guard says.",
      "The guard faces the student, explaining calmly.",
      "The student looks down, thinking about what he said.",
      "Wide shot: both guards inside the guardhouse, back on post.",
    ],
  },
  {
    emoji: "☀️",
    label: "SEQUENCE 5 • TIME PASSING ON CAMPUS",
    title: "Time Passing on Campus",
    desc: "Morning turns to afternoon. He is still there.",
    panels: [
      "Wide shot of the campus gate and guardhouse.",
      "Time-lapse: sun and clouds moving across the sky.",
      "The sun keeps moving — hours pass on duty.",
      "The guard walks down the campus street, tricycles passing by.",
      "A student walks past the campus gate and wall.",
      "The student continues walking along the stairs and trees.",
      "The student walks alone on the sidewalk.",
      "The student walks toward the building entrance.",
      "Close-up: the guard and student finally face each other.",
    ],
  },
  {
    emoji: "🚶",
    label: "SEQUENCE 6 • HALLWAY PATROL",
    title: "Hallway Patrol",
    desc: "The campus is big. He walks all of it.",
    panels: [
      "The guard talks to a student in the hallway.",
      "He patrols the long, empty hallway alone.",
      "He stops and looks out — surprised by something he sees.",
      "He stands by the window near the “FACULTY” door.",
      "Back view: he walks down the long hallway.",
      "He stands at the railing, watching the floor below.",
      "Wide shot: the guard is small against the big school building.",
      "He walks through a narrow passage between buildings.",
      "Profile shot: he walks and watches, always alert.",
    ],
  },
  {
    emoji: "🏫",
    label: "SEQUENCE 7 • TEACHER EDUCATION BUILDING",
    title: "Teacher Education Building",
    desc: "Same route, same duty, every single day.",
    panels: [
      "Extreme close-up: the guard’s eyes — tired, but focused.",
      "Wide shot: the guard is tiny on the building walkway.",
      "He stands in the hallway, looking to the side.",
      "He walks along the railing, checking the area.",
      "He stands on the walkway, watching the courtyard.",
      "He walks along the balcony railing.",
      "Wide shot: “TEACHER EDUCATION BUILDING.”",
      "Back view: he walks away down the corridor.",
      "He continues patrolling the upper walkway.",
    ],
  },
  {
    emoji: "🌙",
    label: "SEQUENCE 8 • NIGHT FALLS",
    title: "Night Falls",
    desc: "When everyone goes home, his shift isn’t over.",
    panels: [
      "The guard stands in a bright hallway, looking ahead.",
      "He walks along the glass walkway.",
      "Wide shot: the Teacher Education Building under a cloudy sky.",
      "Night shot: moon and stars over the dark campus.",
      "Wide shot: the empty building at night.",
      "Back view: he walks alone down the dark hallway.",
      "Close-up: his face — worried, alert, listening.",
      "Extreme close-up: his eyes move — he hears something.",
      "He keeps walking down the hallway, into the dark.",
    ],
  },
  {
    emoji: "👁️",
    label: "SEQUENCE 9 • THE LAST PATROL",
    title: "The Last Patrol",
    desc: "The last walk. The loneliest part of the day.",
    panels: [
      "Profile shot: the guard looks down the hallway, nervous.",
      "Front shot: he stares ahead, mouth open in shock.",
      "He walks fast down the hallway, boots echoing.",
      "Close-up: his worried face — something is wrong.",
      "Long shot: he walks alone to the end of the hallway.",
      "Peephole / keyhole shot: someone is watching him walk away.",
    ],
  },
];
const tabs = document.querySelectorAll(".tab");
function showScene(i) {
  tabs.forEach((t, idx) => t.classList.toggle("active", idx === i));
  const s = SCENES[i];
  document.getElementById("boardEmoji").textContent = s.emoji;
  const boardImg = document.getElementById("boardImg");
  boardImg.src = "assets/board-" + (i + 1) + ".png";
  boardImg.alt = "Storyboard sheet for " + s.title + " — " + s.label;
  document.getElementById("boardSheetLabel").textContent =
    "Sheet " + (i + 1) + " of 9 — click image to enlarge";
  boardImg.onerror = () => {
    boardImg.style.display = "none";
  };
  boardImg.onload = () => {
    boardImg.style.display = "block";
  };
  document.getElementById("boardLabel").textContent = s.label;
  document.getElementById("boardTitle").textContent = s.title;
  document.getElementById("boardDesc").textContent = s.desc;
  document.getElementById("boardPanels").innerHTML = s.panels
    .map((p, idx) => "<li><b>Panel " + (idx + 1) + "</b> — " + p + "</li>")
    .join("");
}
tabs.forEach((t, i) => t.addEventListener("click", () => showScene(i)));
showScene(0); // load Sequence 1 panels on page load

// ---------- 2b. Storyboard lightbox (click sheet to enlarge) ----------
const lightbox = document.getElementById("boardLightbox");
document.getElementById("boardImg").addEventListener("click", () => {
  const img = document.getElementById("boardImg");
  document.getElementById("lightboxImg").src = img.src;
  document.getElementById("lightboxImg").alt = img.alt;
  document.getElementById("lightboxCaption").textContent =
    document.getElementById("boardTitle").textContent +
    " — " +
    document.getElementById("boardLabel").textContent;
  lightbox.showModal();
});
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) lightbox.close();
});

// ---------- 3. Video ----------
// const video = document.getElementById("filmVideo");
// const overlay = document.getElementById("videoOverlay");
// document.getElementById("playBtn").addEventListener("click", () => {
//   overlay.classList.add("hidden");
//   video.play();
// });
// video.addEventListener("play", () => overlay.classList.add("hidden"));
// video.addEventListener("pause", () => overlay.classList.remove("hidden"));

function rotate([x, y, z]) {
  const cy = Math.cos(rotY),
    sy = Math.sin(rotY),
    cx = Math.cos(rotX),
    sx = Math.sin(rotX);
  let x1 = x * cy + z * sy,
    z1 = -x * sy + z * cy,
    y1 = y;
  let y2 = y1 * cx - z1 * sx,
    z2 = y1 * sx + z1 * cx;
  return [x1, y2, z2];
}
