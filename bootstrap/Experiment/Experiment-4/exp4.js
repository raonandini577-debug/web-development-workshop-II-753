
function calculateResult() {
    let n = parseInt(document.getElementById("subject").value);

    if (isNaN(n) || n <= 0 || n > 20) {
        document.getElementById("result").innerHTML =
            "Please enter a valid number of subjects (1-20).";
        return;
    }

    let total = 0;

    for (let i = 0; i < n; i++) {
        let marks = parseFloat(
            prompt("Enter the marks of subject " + (i + 1))
        );

        if (isNaN(marks) || marks < 0 || marks > 100) {
            document.getElementById("result").innerHTML =
                "Invalid marks! Enter marks between 0 and 100.";
            return;
        }

        total += marks;
    }

    let avg = total / n;
    let grade;

    if (avg >= 90) {
        grade = "A+";
    } else if (avg >= 80) {
        grade = "A";
    } else if (avg >= 70) {
        grade = "B+";
    } else if (avg >= 60) {
        grade = "B";
    } else if (avg >= 50) {
        grade = "C";
    } else if (avg >= 33) {
        grade = "D";
    } else {
        grade = "F";
    }

    let result = avg >= 33 ? "Pass" : "Fail";

    document.getElementById("result").innerHTML =
        "Total Marks: " + total + "<br>" +
        "Average Marks: " + avg.toFixed(2) + "<br>" +
        "Grade: " + grade + "<br>" +
        "Result: " + result;
}
