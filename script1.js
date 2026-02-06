const lines = [
  { id: "line1", text: "Hi Arjun!!" },
  { id: "line2", text: "I have to admit something..." },
  { id: "line3", text: "there were moments I thought a connection like this wasn't meant for me." },
  { id: "line4", text: "But then you came along" },
  { id: "line5", text: "and it feels like every quite prayer was answered." },
  { id: "line6", text: "Because someone who sees me the way you do, doesn't come into my life by chance." },
  { id: "line7", text: "And somehow, I'm falling for you faster than I expected!!" }
];

let lineIndex = 0;
let charIndex = 0;

function typeLine() {
  if (lineIndex >= lines.length) {
    document.getElementById("actionBtn").style.display = "inline-block";
    return;
  }

  const currentLine = lines[lineIndex];
  const element = document.getElementById(currentLine.id);

  if (charIndex < currentLine.text.length) {
    element.textContent += currentLine.text.charAt(charIndex);
    charIndex++;
    setTimeout(typeLine, 40); // typing speed
  } else {
    charIndex = 0;
    lineIndex++;
    setTimeout(typeLine, 500); // pause between lines
  }
}

// Start typing when page loads
window.onload = typeLine;

// Your existing functions (unchanged)
function ask() {
  document.body.innerHTML = `
    <div style="padding-top: 80px; text-align:center; color:white; font-family:'Comic Sans MS', cursive;">
      <h1>So…</h1>
      <p>I wanted to ask…</p>
     
      <h2 id="proposalText" style="font-size:56px;"></h2>

      
      <button class="btn" onclick="response('HECK YES 😂')">HECK YES!!! ❤️ 😂</button>
    </div>
  `;
  setTimeout(typeProposal, 400);
}

function typeProposal() {
  const text = "Will You Be My Valentine?";
  const el = document.getElementById("proposalText");
  const buttons = document.getElementById("choiceButtons");

  let index = 0;
  el.innerHTML = "";

  const interval = setInterval(() => {
    el.innerHTML += text.charAt(index);
    index++;

    if (index === text.length) {
      clearInterval(interval);
      buttons.style.display = "block"; // show buttons after typing
    }
  }, 80); // typing speed
}


function response(answer) {
  document.body.innerHTML = `
    <div style="padding-top: 80px; text-align:center; color:white; font-family:'Comic Sans MS';">

      <h1>Now that you chose YES</h1>
      <p>Listen to this!!!</p>
      <p>Matalalo chepalenidi ela cheptunna, neekosam ❤️</p>

      <!-- AUDIO SECTION -->
      <div style="margin-top:30px;">
        <button class="audio-btn" onclick="toggleAudio()">▶ Play</button>

        <audio id="loveAudio">
          <source src="assets/audio.m4a" type="audio/mpeg">
          Your browser does not support audio.
        </audio>
      </div>

    </div>
  `;
}

function toggleAudio() {
  const audio = document.getElementById("loveAudio");
  const btn = document.querySelector(".audio-btn");

  if (audio.paused) {
    audio.play();
    btn.textContent = "⏸ Pause";
  } else {
    audio.pause();
    btn.textContent = "▶ Play";
  }
}




