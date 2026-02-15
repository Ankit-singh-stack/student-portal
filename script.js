document.getElementById("predictionForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const attendance = parseFloat(document.getElementById("attendance").value);
    const marks = parseFloat(document.getElementById("marks").value);
    const assignments = parseFloat(document.getElementById("assignments").value);
    const studyHours = parseFloat(document.getElementById("studyHours").value);

    // Basic weighted prediction model
    const score =
        (attendance * 0.25) +
        (marks * 0.35) +
        (assignments * 0.2) +
        (studyHours * 5 * 0.2);

    let performance = "";
    let suggestion = "";

    if (score >= 85) {
        performance = "Excellent Performance 🎉";
        suggestion = "Keep up the great work!";
    } else if (score >= 70) {
        performance = "Good Performance 👍";
        suggestion = "You can improve further with consistent practice.";
    } else if (score >= 50) {
        performance = "Average Performance ⚠️";
        suggestion = "Focus more on studies and assignments.";
    } else {
        performance = "Poor Performance ❌";
        suggestion = "Needs serious improvement and guidance.";
    }

    document.getElementById("score").innerText = "Predicted Score: " + score.toFixed(2);
    document.getElementById("performance").innerText = performance;
    document.getElementById("suggestion").innerText = suggestion;

    document.getElementById("resultCard").style.display = "block";
});
