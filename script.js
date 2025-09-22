function computeLoan() {
  const amount = document.getElementById('amount').value;
  const interest_rate = document.getElementById('interest-rate').value; // match HTML id
  const months = document.getElementById('months').value;

  const interest = (amount * (interest_rate * 0.01)) / months;
  let payment = ((amount / months) + interest).toFixed(2);

  // regex to add comma after ever three digits. format the result

  payment = payment.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");

  document.getElementById('payment').innerHTML = `Monthly Payment = $${payment}`;
}