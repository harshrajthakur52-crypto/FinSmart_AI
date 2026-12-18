function renderSaving(){
document.getElementById("savingTotal").innerText=data.savingsBalance.toLocaleString("en-IN",{minimumFractionDigits:2});
let toggleEl = document.getElementById("roundUpToggle");
if(toggleEl) toggleEl.checked = data.roundUpEnabled;
}


function toggleRoundUpSetting(){
data.roundUpEnabled = document.getElementById("roundUpToggle").checked;
save();
alert(data.roundUpEnabled ? "🪙 Smart Round-Up Enabled!" : "Smart Round-Up Disabled.");
}


function addSavingEntry(){
let input=document.getElementById("savingAmountInput");
let amount=Number(input.value);
if(!amount||amount<=0){ alert("Enter valid amount."); return; }

data.savingsBalance = +(data.savingsBalance + amount).toFixed(2);
data.coins += 2;

processAutoInvestmentRoundUp(amount);

save();
input.value="";

renderSaving();
renderRewardsTab();
renderDashboard();
renderInvestments();

alert(`₹${amount} deposited into Vault & successfully invested into Nifty 50 Index Fund!`);
}


function makeDailyOnlineDeposit(){
    let amount = Number(document.getElementById("dailyDepositAmountInput").value);

    if(!amount || amount <= 0){
        alert("Kripya valid online deposit amount darj karein!");
        return;
    }

    let todayDate = new Date().toISOString().slice(0,10);
    let currentDayCount = data.dailyDeposits.length + 1;

    if(currentDayCount > 30){
        alert("Aapka 30-day cycle pehle hi pura ho chuka hai! Aap ab isko bank me convert kar sakte hain ya naya cycle start kar sakte hain.");
        return;
    }

    data.dailyDeposits.push({
        day: currentDayCount,
        amount: amount,
        date: todayDate
    });

    processAutoInvestmentRoundUp(amount);
    data.coins += 5;

    data.transactions.push({
        name: `Daily Online Deposit (Day ${currentDayCount})`,
        amount: amount,
        type: "expense",
        category: "Saving Deposit",
        date: todayDate
    });

    save();
    document.getElementById("dailyDepositAmountInput").value = "";

    renderChallengesTab();
    renderSaving();
    renderRewardsTab();
    renderDashboard();
    renderInvestments();
    renderTransactions();

    alert(`🎉 Day ${currentDayCount} Deposit Successful!\n\n₹${amount} Vault me jama ho gaya aur Nifty 50 me invest ho gaya.\n+5 Reward Coins aapke account me add ho gaye!`);
}



function convertVaultToBank(){
    if(data.savingsBalance <= 0){
        alert("Convert karne ke liye Vault me koi balance nahi hai!");
        return;
    }

    let transferAmount = data.savingsBalance;
    let todayDate = new Date().toISOString().slice(0,10);

    if(data.bankLinked){
        data.bankBalance += transferAmount;
    }

    data.transactions.push({
        name: `30-Day Vault Conversion to ${data.bankLinked ? data.linkedBankName : 'Cash Balance'}`,
        amount: transferAmount,
        type: "income",
        category: "Vault Withdrawal",
        date: todayDate
    });

    data.savingsBalance = 0;
    data.dailyDeposits = [];

    save();

    renderChallengesTab();
    renderSaving();
    renderDashboard();
    renderTransactions();

    alert(`🎉 Successful Conversion!\n\n₹${transferAmount} aapke ${data.bankLinked ? data.linkedBankName + ' Bank Account' : 'Main Balance'} me transfer kar diye gaye hain!\n\nNaya 30-day cycle ab shuru kar sakte hain.`);
}
window.renderSaving = renderSaving;
window.toggleRoundUpSetting = toggleRoundUpSetting;
window.addSavingEntry = addSavingEntry;
window.makeDailyOnlineDeposit = makeDailyOnlineDeposit;
window.convertVaultToBank = convertVaultToBank;
