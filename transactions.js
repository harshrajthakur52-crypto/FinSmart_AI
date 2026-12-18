function renderTransactions(){
let listEl = document.getElementById("transactionList");

if(data.transactions.length === 0){
listEl.innerHTML = "No transactions yet. Click '+ Add Transaction' to add one.";
return;
}

listEl.innerHTML=data.transactions.slice().reverse().map((t,i)=>{
let actualIndex = data.transactions.length - 1 - i;

return `
<div class="flex justify-between items-center py-3 border-b border-slate-800 text-xs">
<div>
<b>${escapeHTML(t.name)}</b>
<p class="text-slate-400">${escapeHTML(t.category)} • ${t.date || 'Today'}</p>
</div>
<div class="flex items-center gap-4">
<span class="${t.type==="income"?"text-emerald-400":"text-red-400"}">
${t.type==="income"?"+":"-"}${money(t.amount)}
</span>
<button onclick="deleteTransaction(${actualIndex})" class="text-red-400">🗑️</button>
</div>
</div>
`;
}).join("");
}

function openTransaction(){
document.getElementById("transactionModal").classList.remove("hidden");
}

function closeTransaction(){
document.getElementById("transactionModal").classList.add("hidden");
}

function calculateSmartRoundUp(amount, category = "Other") {
let lowerCat = (category || "").toLowerCase();
let diff = 0;

if (amount <= 0) return 0;

if (amount < 100 || lowerCat.includes("tea") || lowerCat.includes("snack") || lowerCat.includes("travel")) {
let mod = amount % 10;
diff = mod === 0 ? 2.00 : (10 - mod);
if (diff > 4) diff = 3.00;
if (diff < 2) diff = 2.00;
} else if (amount >= 100 && amount <= 1000 || lowerCat.includes("food") || lowerCat.includes("grocery") || lowerCat.includes("bill")) {
let mod = amount % 50;
diff = mod === 0 ? 5.00 : (50 - mod);
if (diff > 12) diff = 8.00;
if (diff < 5) diff = 5.00;
} else {
let mod = amount % 100;
diff = mod === 0 ? 15.00 : (100 - mod);
if (diff > 35) diff = 20.00;
if (diff < 15) diff = 15.00;
}

return +diff.toFixed(2);
}

function deleteTransaction(index){
if(confirm("Delete this transaction?")){
data.transactions.splice(index,1);
save();
renderTransactions();
renderDashboard();
renderInvestments();
}
}



function saveTransaction(){
let name=document.getElementById("tName").value.trim();
let amount=Number(document.getElementById("tAmount").value);
let type=document.getElementById("tType").value;
let category=document.getElementById("tCategory").value || "Other";
let todayDate = new Date().toISOString().slice(0,10);

if(!name||!amount||amount<=0){ alert("Please enter valid name and amount."); return; }

let roundUpAdded = 0;
if(type === "expense" && data.roundUpEnabled){
  roundUpAdded = calculateSmartRoundUp(amount, category);
  if(roundUpAdded > 0){
    processAutoInvestmentRoundUp(roundUpAdded);
  }
}

data.transactions.push({ name, amount, type, category, date: todayDate });
data.coins += 1;
save();
closeTransaction();
document.getElementById("tName").value="";
document.getElementById("tAmount").value="";

renderTransactions();
renderDashboard();
renderSaving();
renderRewardsTab();
renderInvestments();

let totalExp = getExpenses();
let progPercent = (totalExp / data.budget) * 100;

let msg = "Transaction added successfully!";
if(roundUpAdded > 0){
  msg += ` \n🪙 Smart Round-Up (${category}): ₹${roundUpAdded} automatically saved & invested into Nifty 50!`;
}

if(progPercent >= 80){
  msg += `\n\n⚠️ BUDGET ALERT: Aapne apne Monthly Budget ka ${Math.round(progPercent)}% kharch kar diya hai!`;
}

alert(msg);
}




window.renderTransactions = renderTransactions;
window.openTransaction = openTransaction;
window.closeTransaction = closeTransaction;
window.calculateSmartRoundUp = calculateSmartRoundUp;
window.deleteTransaction = deleteTransaction;
window.saveTransaction = saveTransaction;
