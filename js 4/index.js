// ادخل المحافظة
// cairo 10%
// alex 20%
// aswan 50%
// def 5%

let town = prompt(`enter your town`);
let cairo;
let alex;
let aswan;
switch (town) {
  case "cairo":
    document.writeln(`you have a discont 10%`)
    break;
    case "alex":
    document.writeln(`you have a discont 20%`)
    break;
    case "aswan":
document.writeln(`you have a discount 50%`)
break;
default:
document.writeln(`you have a discount 5%`)
break;
}

