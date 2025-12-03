let degree = prompt(`enter your degree`);
if (degree >= 0 && degree <= 100) {
  if (degree >= 0 && degree < 50) {
    console.log(`fialed`);
  }
  if (degree >= 50 && degree < 65) {
    console.log(`bad`);
  }
  if (degree >= 65 && degree < 75) {
    console.log(`good`);
  }
  if (degree >= 75 && degree < 85) {
    console.log(`very good`);
  }
  if (degree >= 85 && degree <= 100) {
    console.log(`amayzing`);
  }
} else {
  console.log(`its not right value`);
}
