let start = false;
let speed = 0;
let temp = 0;
// power
function powerUp() {
  start = true;
  speed = 1;
  temp = 16;
}
function powerDown() {
  start = false;
  speed = 0;
  temp = 0;
}
function onoff() {
  if (start == false && speed == 0) {
    powerUp();
    console.log("air conditioner"  +" "+   "fanSpeed is:"+ speed + " "+ " "+ `temp is :` + temp);
  } else if (start == true && speed > 0) {
    powerDown();
    console.log("air conditioner is off:0");
  }
}
// speed
function speedUp() {
  speed++;
  console.log("fan speed is :" + speed);
}
function speedDown() {
  speed = speed - 2;
  console.log("fan speed is :" + speed);
}

function fanSpeed() {
  if (start == true && speed < 3) {
    speedUp();
  } else if (start == true && speed >= 3) {
    speedDown();
  }
}
//temp
function tempUP() {
  temp++;
  console.log("temp speed is" + temp);
}
function tempDown() {
  temp--;
  console.log("temp speed is" + temp);
}
function highTemp() {
  if (start == true && temp < 24) {
    tempUP();
  }
}
function lowTemp() {
  if (start == true && temp > 16) tempDown();
}
