let result = document.getElementById("result");
let progress = document.getElementById("progressBar");
result.style.color = "green";
progress.style.accentColor = "green";

function DecideGrade() {
  let y = "";
  let theme = "";
  let x = document.getElementById("points");
  let value = x.value;
  progress.value = value;

  if (value < 20) {
    y = "F";
    theme = "red";
  }
  else if (value < 34) {
    y = "E";
    theme = "green";
  }
  else if (value < 44) {
    y = "C";
    theme = "green"
  }
  else if (value < 50) {
    y = "A";
    theme = "green"
  }
  else {
    y = "... how?";
    theme = "purple"
  }
  console.log(value);
  console.log(y);
  result.textContent = y;
  progress.style.accentColor = theme;
  result.style.color = theme;
};
