
let degree = prompt(`ادخل مجموعك`);

switch (true) {
  case (degree >= 0 && degree < 50):
    console.log(`filed`);
    break;
  case (degree >= 50 && degree < 65):
    console.log(`bad`);
    break;
  case (degree >= 65 && degree < 75):
    console.log(`good`);
    break;
  case (degree >= 75 && degree < 85):
    console.log(`very good`);
    break;
  case (degree >= 85 && degree <= 100):
    console.log(`exlant`);

    break;
  default:
    console.log(`its not right value`);
}
