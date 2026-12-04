import abc, { add, PI } from "./math.js";

document.body.innerHTML +=
  "value of PI: " + PI + "<br>" +
  "Addition (5+3): " + add(5, 3) + "<br>" +
  "Multiplication (4*6): " + abc(4, 6);