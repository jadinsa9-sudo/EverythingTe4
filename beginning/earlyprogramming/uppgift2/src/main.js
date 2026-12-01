let e = document.getElementById("strength");
let r = document.getElementById("showText");
const w = document.getElementById("password");

function checkPassword() {
  const text = w.value;
  let theme = "";
  let result = "";
  let lengths = text.length;
  console.log(lengths);

  // first time using regex, could not be bothered making a for loop
  if (lengths >= 8 && /[^a-zA-Z0-9\s]/.test(text)) {
    result = "strong";
    theme = "green";
  }
  else if (lengths >= 8 && /\d/.test(text)) {
    result = "medium";
    theme = "orange";
  }
  else {
    result = "weak";
    theme = "red";
  };
  e.textContent = "password strength: " + result
  e.style.color = theme;
};

function toggleHidden() {
  if (r.checked) {
    w.type = "text";
  }
  else {
    w.type = "password"
  };
};
