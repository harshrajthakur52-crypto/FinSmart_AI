function exchangeCoinsToCash(){
let coinsToEx = Number(document.getElementById("coinsToExchangeInput").value);
if(!coinsToEx || coinsToEx < 10){
alert("Minimum 10 coins required to exchange!");
return;
}
if(coinsToEx > data.coins){
alert("You do not have enough coins!");
return;
}

let cashEquivalent = coinsToEx / 10;
let todayDate = new Date().toISOString().slice(0,10);

data.coins -= coinsToEx;

if(data.bankLinked){
  data.bankBalance += cashEquivalent;
} else {
  data.transactions.push({
    name: `Coin Exchange (${coinsToEx} Coins)`,
    amount: cashEquivalent,
    type: "income",
    category: "Reward Cash",
    date: todayDate
  });
}

save();
document.getElementById("coinsToExchangeInput").value = "";
renderRewardsTab();
renderDashboard();
renderTransactions();
alert(`🎉 Success! Exchanged ${coinsToEx} coins for ${money(cashEquivalent)} added to your ${data.bankLinked ? 'Bank Account' : 'Balance'}.`);
}



function renderRewardsTab(){
document.getElementById("exchangeCoinCount").innerText = data.coins + " Coins";
let cashVal = data.coins / 10;
document.getElementById("exchangeCashValue").innerText = money(cashVal);
}

window.exchangeCoinsToCash = exchangeCoinsToCash;
window.renderRewardsTab = renderRewardsTab;
