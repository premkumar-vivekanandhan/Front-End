
let mark = 80;
console.log(mark);

if (mark >= 80 && mark <= 100) {
    console.log("Grade A");
}
else if (mark >= 70 && mark <= 79) {
    console.log("Grade B");
}
else if (mark >= 60 && mark <= 69) {
    console.log("Grade C");
}
else if (mark >= 50 && mark <= 59) {
    console.log("Grade D");
}
else if (mark >= 0 && mark < 50) {
    console.log("Fail");
}
else {
    console.log("Invalid mark");
}

let info = 1;

do {
    if (info % 6 == 0) {
        console.log(info);
    }
    info++;
} while (info <= 100);