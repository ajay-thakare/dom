let count = 0;

const add = document.getElementById("add");
const sub = document.getElementById("sub");
const clearC = document.getElementById("clearC");
const divCount = document.getElementById("count");
const errdiv = document.getElementById("errdiv");

clearC.disabled = true;

function updateDisplay() {
  divCount.textContent = count;
}

function increment() {
  count++;
  clearC.disabled = false;
  errdiv.textContent = "";
  updateDisplay();
}
function decrement() {
  if (count === 0) {
    errdiv.textContent = "Error: cannot go below 0";
    errdiv.style.color = "red";
  } else {
    count--;
  }

  updateDisplay();
}
function clearCount() {
  count = 0;
  clearC.disabled = true;
  updateDisplay();
}

add.addEventListener("click", increment);
sub.addEventListener("click", decrement);
clearC.addEventListener("click", clearCount);
