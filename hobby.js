const playBtn = document.getElementById("playBtn");
const audio = document.getElementById("audio");
const words = document.querySelectorAll("#text span");

let isPlaying = false;
let interval;

const timings = [
  1,   // Hello
  1.5,  // everyone,
  2,    // my
  2.25,  // name
  2.50,  // is
  2.75,  // Omar,
  3.25,    // my
  3.50,  // favorite
  3.75,  // hobby
  4,    // is
  5,  // coding,
  6,  // and
  6.50,    // goodbye.
];

playBtn.onclick = function() {
  if (!isPlaying) {
    audio.play();
    playBtn.textContent = "⏸";
    isPlaying = true;

    interval = setInterval(() => {
      const currentTime = audio.currentTime;

      // نشيل كل Highlight
      words.forEach(word => word.classList.remove("highlight"));

      // نحدد الكلمة المناسبة حسب الوقت
      for (let i = 0; i < timings.length; i++) {
        if (currentTime >= timings[i] && (i === timings.length-1 || currentTime < timings[i+1])) {
          words[i].classList.add("highlight");
          break;
        }
      }

    }, 50); // كل 50ms نشيك على الوقت

  } else {
    audio.pause();
    playBtn.textContent = "▶";
    isPlaying = false;
    clearInterval(interval);
  }
};

audio.onended = function() {
  playBtn.textContent = "▶";
  isPlaying = false;
  clearInterval(interval);
  words.forEach(word => word.classList.remove("highlight"));
};

