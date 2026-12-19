// grade.js - ქულიდან (0-100) განსაზღვრავს შეფასებას, ჩააბარა თუ არა და მოკლე შეტყობინებას

function gradeReport(score) {
  let grade;

  // ვიწყებთ უმაღლესი შეფასებიდან, რომ ფართო პირობამ ვიწროს ადგილი არ დაიკავოს
  if (score >= 91) {
    grade = "A";
  } else if (score >= 81) {
    grade = "B";
  } else if (score >= 71) {
    grade = "C";
  } else if (score >= 61) {
    grade = "D";
  } else if (score >= 51) {
    grade = "E";
  } else {
    grade = "F";
  }

  // ternary: გამსვლელი ქულა 51-ია
  const status = score >= 51 ? "passed" : "not passed";

  // switch: მოკლე შეტყობინება შეფასების ასოს მიხედვით
  let message;
  switch (grade) {
    case "A":
      message = "Excellent work!";
      break;
    case "B":
      message = "Very good!";
      break;
    case "C":
      message = "Good job.";
      break;
    case "D":
      message = "Satisfactory.";
      break;
    case "E":
      message = "Passed, but review the material.";
      break;
    case "F":
      message = "Please try again.";
      break;
    default:
      message = "Unknown grade.";
      break;
  }

  console.log(`Score ${score}: grade ${grade}, ${status}. ${message}`);
}

// საზღვრების და ჩვეულებრივი ქულების გამოცდა
const testScores = [0, 50, 51, 60, 61, 70, 71, 80, 81, 87, 90, 91, 100];
for (const score of testScores) {
  gradeReport(score);
}