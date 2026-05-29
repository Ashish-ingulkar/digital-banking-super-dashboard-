const transferForm = document.querySelector("#transferForm");
const paymentResult = document.querySelector("#paymentResult");
const toast = document.querySelector("#toast");
const lockButton = document.querySelector("#lockButton");

const money = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 2600);
}

transferForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const payee = document.querySelector("#payee").value;
  const amount = Number(document.querySelector("#amount").value || 0);
  const transferType = document.querySelector("#transferType").value;

  if (amount <= 0) {
    paymentResult.textContent = "Enter an amount greater than zero to review this payment.";
    return;
  }

  const fee = transferType === "NEFT" ? 4 : 0;
  const total = amount + fee;

  paymentResult.innerHTML = `
    <strong>${transferType} to ${payee}</strong><br>
    Amount ${money.format(amount)} ${fee ? `+ fee ${money.format(fee)}` : "+ no fee"}.
    Confirm with your transfer PIN to send ${money.format(total)}.
  `;

  showToast("Payment reviewed. PIN confirmation is required before money moves.");
});

lockButton.addEventListener("click", () => {
  showToast("Account locked. Biometric login required to continue.");
});
