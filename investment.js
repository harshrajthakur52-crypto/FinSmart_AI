function openInvestmentModal(){ document.getElementById("investmentModal").classList.remove("hidden"); }
function closeInvestmentModal(){ document.getElementById("investmentModal").classList.add("hidden"); }

function saveInvestment(){
let name = document.getElementById("invName").value.trim();
let category = document.getElementById("invCategory").value;
let invested = Number(document.getElementById("invInvested").value);
let current = Number(document.getElementById("invCurrent").value);

if(!name || !invested || !current){ alert("Please fill all fields."); return; }
data.investments.push({ name, category, invested, current });
save();
closeInvestmentModal();
document.getElementById("invName").value = "";
document.getElementById("invInvested").value = "";
document.getElementById("invCurrent").value = "";
renderInvestments();
alert("Investment holding added!");
}

function executeSelfInvestment(){
let asset = document.getElementById("quickAssetSelect").value;
let amount = Number(document.getElementById("quickInvestAmount").value);
if(!amount || amount <= 0){ alert("Enter valid amount."); return; }

let currentBal = getBalance();
if(amount > currentBal){
  let addAsDemo = confirm(`Insufficient liquid balance (Current Balance: ${money(currentBal)}).\n\nWould you like to automatically add this amount as an Income/Deposit first so you can test investments smoothly?`);
  if(addAsDemo){
    let todayDate = new Date().toISOString().slice(0,10);
    data.transactions.push({
      name: "Auto Deposit for Investment",
      amount: amount,
      type: "income",
      category: "Deposit",
      date: todayDate
    });
  } else {
    return;
  }
}

let todayDate = new Date().toISOString().slice(0,10);
let simulatedCurrent = +(amount * 1.02).toFixed(2);
let category = asset.includes("Fund") ? "Mutual Funds" : (asset.includes("Gold") ? "Gold" : "Stocks");
data.investments.push({ name: asset + " (Direct)", category: category, invested: amount, current: simulatedCurrent });

data.transactions.push({
  name: "Investment: " + asset,
  amount: amount,
  type: "expense",
  category: "Other",
  date: todayDate
});

data.coins += 3;
save();
document.getElementById("quickInvestAmount").value = "";
renderInvestments();
renderDashboard();
renderTransactions();
alert(`🚀 Successfully invested ₹${amount} in ${asset}! Balance updated and transaction recorded.`);
}

// NUEVO: INVESTMENT SE BANK / BALANCE ME CONVERT KARNE KA FEATURE
function withdrawInvestmentToBank(){
  let selectEl = document.getElementById("withdrawAssetSelect");
  let invIndex = selectEl.value;
  let withdrawAmt = Number(document.getElementById("withdrawInvestAmount").value);

  if(invIndex === "" || invIndex === null || !data.investments[invIndex]){
    alert("Kripya withdraw karne ke liye ek valid holding select karein!");
    return;
  }

  let holding = data.investments[invIndex];
  if(!withdrawAmt || withdrawAmt <= 0){
    alert("Kripya sahi withdrawal amount darj karein!");
    return;
  }

  if(withdrawAmt > holding.current){
    alert(`Aapke pas is asset me max ₹${holding.current.toFixed(2)} hi available hain!`);
    return;
  }

  let ratio = withdrawAmt / holding.current;
  holding.invested = +(holding.invested - (holding.invested * ratio)).toFixed(2);
  holding.current = +(holding.current - withdrawAmt).toFixed(2);

  if(holding.current <= 0.01){
    data.investments.splice(invIndex, 1);
  }

  let todayDate = new Date().toISOString().slice(0,10);
  if(data.bankLinked){
    data.bankBalance += withdrawAmt;
  }

  data.transactions.push({
    name: `Withdrawal: ${holding.name} to ${data.bankLinked ? data.linkedBankName : 'Balance'}`,
    amount: withdrawAmt,
    type: "income",
    category: "Investment Return",
    date: todayDate
  });

  save();
  document.getElementById("withdrawInvestAmount").value = "";
  renderInvestments();
  renderDashboard();
  renderTransactions();

  alert(`🎉 Withdrawal Successful!\n\n₹${withdrawAmt} aapke ${data.bankLinked ? data.linkedBankName + ' Bank Account' : 'Main Balance'} me safaltapurvak transfer/convert kar diye gaye hain!`);
}

function deleteInvestment(index){
if(confirm("Delete holding?")){
data.investments.splice(index, 1);
save();
renderInvestments();
renderDashboard();
}
}

function renderInvestments(){
let listEl = document.getElementById("investmentList");
let withdrawSelectEl = document.getElementById("withdrawAssetSelect");
let totalInv = 0, totalCurr = 0;

if(data.investments.length === 0){
listEl.innerHTML = "No investments added yet.";
if(withdrawSelectEl){
  withdrawSelectEl.innerHTML = '<option value="">No holdings available</option>';
}
document.getElementById("totalInvestedVal").innerText = money(0);
document.getElementById("currentPortfolioVal").innerText = money(0);
document.getElementById("totalPlVal").innerText = money(0);
return;
}

if(withdrawSelectEl){
  withdrawSelectEl.innerHTML = data.investments.map((inv, idx) => `
    <option value="${idx}">${escapeHTML(inv.name)} (Avail: ${money(inv.current)})</option>
  `).join("");
}

listEl.innerHTML = data.investments.map((inv, index) => {
let pl = inv.current - inv.invested;
let plPercent = inv.invested > 0 ? ((pl / inv.invested) * 100).toFixed(2) : 0;
let isProfit = pl >= 0;
totalInv += Number(inv.invested);
totalCurr += Number(inv.current);

return `
<div class="flex justify-between items-center py-3 border-b border-slate-800 text-xs">
<div>
<b>${escapeHTML(inv.name)}</b>
<p class="text-slate-400">${escapeHTML(inv.category)} • Invested: ${money(inv.invested)}</p>
</div>
<div class="text-right flex items-center gap-4">
<div>
<p class="font-bold">Current: ${money(inv.current)}</p>
<p class="${isProfit ? 'text-emerald-400' : 'text-red-400'}">${isProfit ? '+' : ''}${money(pl)} (${plPercent}%)</p>
</div>
<button onclick="deleteInvestment(${index})" class="text-red-400">🗑️</button>
</div>
</div>
`;
}).join("");

let totalPl = totalCurr - totalInv;
let totalPlPercent = totalInv > 0 ? ((totalPl / totalInv) * 100).toFixed(2) : 0;
let isTotalProfit = totalPl >= 0;

document.getElementById("totalInvestedVal").innerText = money(totalInv);
document.getElementById("currentPortfolioVal").innerText = money(totalCurr);
let plEl = document.getElementById("totalPlVal");
plEl.innerText = `${isTotalProfit ? '+' : ''}${money(totalPl)} (${totalPlPercent}%)`;
plEl.className = `text-xl font-bold mt-1 ${isTotalProfit ? 'text-emerald-400' : 'text-red-400'}`;
}


function processAutoInvestmentRoundUp(roundUpAmount){
if(roundUpAmount <= 0) return;
data.savingsBalance = +(data.savingsBalance + roundUpAmount).toFixed(2);

let existingInv = data.investments.find(inv => inv.name === "Nifty 50 Index Fund (Smart Vault)");
let simulatedCurr = +(roundUpAmount * 1.02).toFixed(2);

if(existingInv){
  existingInv.invested = +(existingInv.invested + roundUpAmount).toFixed(2);
  existingInv.current = +(existingInv.current + simulatedCurr).toFixed(2);
} else {
  data.investments.push({
    name: "Nifty 50 Index Fund (Smart Vault)",
    category: "Mutual Funds",
    invested: roundUpAmount,
    current: simulatedCurr
  });
}
}

// Expose investment functions globally
window.openInvestmentModal = openInvestmentModal;
window.closeInvestmentModal = closeInvestmentModal;
window.saveInvestment = saveInvestment;
window.executeSelfInvestment = executeSelfInvestment;
window.withdrawInvestmentToBank = withdrawInvestmentToBank;
window.deleteInvestment = deleteInvestment;
window.renderInvestments = renderInvestments;
window.processAutoInvestmentRoundUp = processAutoInvestmentRoundUp;
