// Function
// Question NO 1
function date() {
    let d = new Date()
    document.writeln(d + "<br><br>");
}

date();

// Question NO 2
function fullName() {
    let firstName = prompt("Enter your first name")
    let lastName = prompt("Enter your last name")
    alert("Hello! " + firstName + " " + lastName)
}

fullName();

// Question NO 3
function num(a,b) {
    return a + b;
}

document.writeln(num(15,30));
document.writeln("<br><br>");

// Question NO 4
function calc(n1, n2, o) {
  let r;

  if (o === "+") {
    r = n1 + n2;
  } 
  else if (o === "-") {
    r = n1 - n2;
  } 
  else if (o === "*") {
    r = n1 * n2;
  } 
  else if (o === "/") {
    r = n1 / n2;
  } 
  else {
    r = "Error";
  }
  return r;
}  

document.writeln(calc(75,30,"-"));
document.writeln("<br><br>");

// Question NO 5
function multiply(c,d) {
    return c * d;
}

document.writeln(multiply(4,4));
document.writeln("<br><br>");

// Question NO 6
function all(e,f,g,h,i,j) {
    return e * f * g * h * i * j;
}

document.writeln(all(6,5,4,3,2,1));
document.writeln("<br><br>");

// Question NO 7
let on = prompt("Enter Smallest Number");
let off = prompt("Enter Largest Number");

function count(on, off) {
  let x = "";

  for (let i = on; i <= off; i++) {
    x += i + " ";
  }
  return x;
}
document.writeln(count(on, off));