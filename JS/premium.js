function calculate() {
  const term = document.querySelector('input[name="term"]:checked').value;
  const basePrice = 78.59;
  const setupFee = 2.27;
  
  let total = 0;
  let save = 0;
  let termLabel = "";

  // ប្រើ If...Else សម្រាប់គណនាតាមលក្ខខណ្ឌ
  if (term === '3') {
    total = (basePrice * 3) + setupFee;
    save = 0.00;
    termLabel = "3 Months";
  } else if (term === '6') {
    total = (basePrice * 6) + setupFee - 2.22;
    save = 2.22;
    termLabel = "6 Months";
  } else if (term === '12') {
    total = (basePrice * 12) + setupFee - 5.50;
    save = 5.50;
    termLabel = "Year";
  }

  // ធ្វើបច្ចុប្បន្នភាព UI
  document.getElementById('saveDisplay').innerText = "Latest Offer - SAVE $" + save.toFixed(2);
  document.getElementById('totalDisplay').innerText = "$" + total.toFixed(2) + " / " + termLabel;
  document.getElementById('termCost').innerText = "$" + total.toFixed(2);
}