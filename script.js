var value = 0;

var counter = document.getElementById('counter');
var button_increment = document.getElementById('button-increment');
var button_decrement = document.getElementById('button-decrement');
var button_reset = document.getElementById('button-reset');

var sound = document.getElementById('click-sound');

// Increment
button_increment.onclick = function () {
    value++;
    counter.textContent = value;
    sound.play();
};

// Decrement
button_decrement.onclick = function () {
    value--;
    counter.textContent = value;
    sound.play();
};

// Reset
button_reset.onclick = function () {
    value = 0;
    counter.textContent = value;
    sound.play();
};