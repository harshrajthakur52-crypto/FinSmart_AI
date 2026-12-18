function sendBankOtp(){
let upi = document.getElementById("upiInputId").value.trim();
if(!upi){ alert("Enter your UPI ID."); return; }
alert("OTP sent! (Demo Password: 1234)");
document.getElementById("otpSection").classList.remove("hidden");
}

function verifyBankOtp(){
let otp = document.getElementById("otpInputCode").value.trim();
if(otp === "1234"){
data.bankLinked = true;
data.linkedBankName = document.getElementById("bankSelect").value;
data.bankBalance = 100000;
save();
renderBankTab();
renderDashboard();
renderChallengesTab();
alert("Bank linked successfully! ₹1,00,000 account balance synced.");
} else {
  alert("Invalid OTP! Enter 1234.");
}
}

function renderBankTab(){
let statusEl = document.getElementById("linkedBankStatus");
let balanceEl = document.getElementById("linkedBankBalanceText");
let smsToggleEl = document.getElementById("smsAutoReadToggle");
if(smsToggleEl) smsToggleEl.checked = data.smsAutoReadEnabled;
updateSmsLiveIndicator();
if(data.bankLinked){
statusEl.classList.remove("hidden");
balanceEl.classList.remove("hidden");
statusEl.innerText = `✅ Status: ${data.linkedBankName} linked successfully!`;
balanceEl.innerText = `Account Balance: ${money(data.bankBalance)}`;
} else {
statusEl.classList.add("hidden");
balanceEl.classList.add("hidden");
}
}


function toggleSmsAutoRead(){
data.smsAutoReadEnabled = document.getElementById("smsAutoReadToggle").checked;
save();
updateSmsLiveIndicator();
}

function updateSmsLiveIndicator(){
let dotEl = document.getElementById("smsLiveIndicator");
let statusTextEl = document.getElementById("smsStatusText");
if(!dotEl || !statusTextEl) return;
if(data.smsAutoReadEnabled){
dotEl.className = "live-dot";
statusTextEl.className = "text-xs text-emerald-400 font-normal";
statusTextEl.innerText = "(Active)";
} else {
dotEl.className = "live-dot-off";
statusTextEl.className = "text-xs text-red-400 font-normal";
statusTextEl.innerText = "(Disabled)";
}
}

function testAutoReadSms(){
if(!data.smsAutoReadEnabled){ alert("Please enable SMS Auto-Read first!"); return; }
let smsText = document.getElementById("simulatedSmsInput").value.trim();
if(!smsText){ smsText = "Rs. 450 debited via UPI at Restaurant."; }

let amountMatch = smsText.match(/(?:rs\.?|inr)\s*([\d,]+\.?\d*)/i);
let isCredit = /credit|credited|received|deposited/i.test(smsText);

if(!amountMatch){ alert("Could not detect amount in SMS!"); return; }

let amount = parseFloat(amountMatch[1].replace(/,/g, ''));
let type = isCredit ? "income" : "expense";
let category = isCredit ? "Income" : (smsText.toLowerCase().includes("restaurant") ? "Food" : "Other");
let todayDate = new Date().toISOString().slice(0,10);

let roundUpAdded = 0;
if(type === "expense" && data.roundUpEnabled){
  roundUpAdded = calculateSmartRoundUp(amount, category);
  if(roundUpAdded > 0){
    processAutoInvestmentRoundUp(roundUpAdded);
  }
}

data.transactions.push({
name: "SMS: " + (smsText.length > 22 ? smsText.substring(0, 22) + '...' : smsText),
amount: amount,
type: type,
category: category,
date: todayDate
});

data.coins += 2;
save();
document.getElementById("simulatedSmsInput").value = "";
renderTransactions();
renderDashboard();
renderSaving();
renderRewardsTab();
renderInvestments();

let smsMsg = `📱 SMS Auto-Read Successful! ₹${amount} logged.`;
if(roundUpAdded > 0){
  smsMsg += `\n🪙 Proportional Round-Up: ₹${roundUpAdded} added to Vault!`;
}

let totalExp = getExpenses();
let progPercent = (totalExp / data.budget) * 100;
if(progPercent >= 80){
  smsMsg += `\n\n⚠️ BUDGET WARNING: Aapka total kharcha budget ka ${Math.round(progPercent)}% ho chuka hai!`;
}

alert(smsMsg);
}
// Expose bank functions globally
window.sendBankOtp = sendBankOtp;
window.verifyBankOtp = verifyBankOtp;
window.renderBankTab = renderBankTab;
window.toggleSmsAutoRead = toggleSmsAutoRead;
window.updateSmsLiveIndicator = updateSmsLiveIndicator;
window.testAutoReadSms = testAutoReadSms;