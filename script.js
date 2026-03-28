function goToResults() {
  const bill = document.getElementById("billAmount").value;
  const tip = document.getElementById("tipPercent").value;
  const people = document.getElementById("peopleCount").value;

  if (!bill || !tip || !people) {
    alert("Please fill in all fields");
    return;
  }

  // Redirect with data in URL
  window.location.href = `results.html?bill=${bill}&tip=${tip}&people=${people}`;
}