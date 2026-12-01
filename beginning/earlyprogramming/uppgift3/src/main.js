const x = document.getElementById("start");
const y = document.getElementById("pointslbl");
const z = document.getElementById("timerlbl");
const c = document.getElementById("highscorelbl");
let timerStarted = false;
let highscore = 0;
let points = 0;
let timer = 10;
let counterid = null;

function start() {
  points = counter(points);
  if (!timerStarted) {
    counterid = setInterval(timedOut, 1000);
    timerStarted = true;
    function timedOut() {
      timer--;
      z.textContent = "timer: " + timer;
      if (timer === 0) {
        if (highscore < points) {
          c.textContent = "highscore: " + points;
          highscore = points;
        }
        console.log("timer ended");
        timer = 10;
        points = 0
        clearInterval(counterid);
        timerStarted = false;
        y.textContent = "points: " + points;
        z.textContent = "timer: " + timer;
      };
    }
  }
};

function counter(intake) {
  intake++;
  y.textContent = "points: " + intake;
  return intake;
}
