const SYMBOLS = "0123456789"+
      "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"+
      "+-=_!@#$%^&*()[]{}\\|;:\'\",.<>/?`~"; // all symbols total to 94, allowing for a maximum base of base-94
let base = 2;
let digit_count = 10;

let digits = []; // array of digits, one for each place
let value = 0; // numerical value of the counter in base 10
let step_amount = 1; // the amount each step increments / decrements

let countInterval = null;
let count_speed = 100;


// makes sure everything starts at zero so the basic format is there
function initialize() {
  digits = [];
  for (let i = 0; i < digit_count; i++) {
  digits[i] = 0;
  }
  update();
}

// self explanatory, updates the counter with any changes
function update() {
  if (value <= 0 || value >= base**digit_count) value = 0;
  for (let i = digit_count-1; i >= 0; i--) {
    let index = getIndex(i+1);
    digits[i] = SYMBOLS[index];
  }
  document.getElementById("digits").textContent = digits.join(' ');
  document.getElementById("base").textContent = "Base-"+base;
  document.getElementById("digit-count").textContent = "Digits: "+digit_count;
  document.getElementById("value").textContent = "Value: "+value;
  document.getElementById("step").textContent = "Step: "+step_amount;
}

// returns the value of the current digit, which also is the index that's used for the symbols array 
function getIndex(p) {
  let n = Math.floor(value / (base**(digit_count-p))); 
  return n % base;
}

// increments / decrements counter value
function step(x) {
  value += x*step_amount;
  update();
}

// step(x) for step_amount variable
function step_step(x) {
  step_amount += x;
  if (step_amount < 1) step_amount = 1;
  update();
}

// step(x) for base variable
function base_step(x) {
  base += x;
  if (base < 2) base = 2;
  else if (base > 94) base = 94;
  update();
}

// step(x) for digit variable
function digit_step(x) {
  digit_count += x;
  if (digit_count < 1) digit_count = 1;
  else if (digit_count > 16) digit_count = 16;
  initialize();
}

// count over time
function count (toggle=true) {
  if (toggle) {
    if (countInterval != null) clearInterval(countInterval);
    countInterval = setInterval(function () {step(1)}, count_speed);
  }
  else clearInterval(countInterval);
}



// reset function
function reset() {
    base = 2;
    digit_count = 10;
    value = 0;
    count(false);
    initialize();
}

