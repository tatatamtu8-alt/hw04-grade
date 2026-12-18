//grade for a score from 0 to 100

const score = 87;
let grade;

if (score >=91) {
    grade = "A";
}
else if (score >=81) {
    grade = "B";
}
else if (score >=71) {
    grade = "C";
}
else if (score >=51) {
    grade = "D";
}
else {
    grade = "F";
}

const result = score >=51 ? "passed" : "not passed";

console.log ("score:", score);
console.log ("grade:", grade);
console.log ("result:", result);

switch (grade) {
case "A":
    console.log("Excellent!");
    break;
case "B":
    console.log("Great!");
    break;
case "C":
    console.log("Good!");
    break;
case "D":
    console.log("You need more practice!");
    break;
case "F":
    console.log("Failed!");
    break;
default: {
    console.log("invalid grade")
}
