function getParams() {
  const params = new URLSearchParams(window.location.search);

  return {
    bill: parseFloat(params.get("bill")),
    tip: parseFloat(params.get("tip")),
    people: parseInt(params.get("people"))
  };
}

function calculateResults() {
  const { bill, tip, people } = getParams();
  const result = document.getElementById("result");

  // better validation
  if (isNaN(bill) || isNaN(tip) || isNaN(people) || people <= 0) {
    result.innerHTML = "Missing or invalid data.";
    return;
  }

  const tipAmount = (bill * tip) / 100;
  const total = bill + tipAmount;
  const perPerson = total / people;

  result.innerHTML = `
    <p>💵 Bill: $${bill.toFixed(2)}</p>
    <p>💰 Tip: $${tipAmount.toFixed(2)}</p>
    <p>🧾 Total: $${total.toFixed(2)}</p>
    <p>👥 Per Person: $${perPerson.toFixed(2)}</p>
  `;
}

function goBack() {
  window.location.href = "index.html";
}

calculateResults();