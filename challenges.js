function renderDayChallengeList(){
let container = document.getElementById("dayChallengeList");
let html = "";
for(let i=1; i<=30; i++){
  let depositObj = data.dailyDeposits.find(d => d.day === i);
  let isDone = !!depositObj;
  
  html += `
  <div class="flex justify-between items-center bg-slate-900 p-3 rounded-xl border ${isDone ? 'border-emerald-500/50 bg-emerald-950/10' : 'border-slate-800'}">
    <div>
      <span class="font-bold text-slate-200">Day ${i}</span>
      <p class="text-slate-400 text-[11px]">${isDone ? `Deposited: ₹${depositObj.amount} (${depositObj.date})` : 'Pending Online Deposit'}</p>
    </div>
    <div>
      ${isDone ? 
        '<span class="text-emerald-400 font-bold text-xs bg-emerald-500/20 px-3 py-1 rounded-lg">Completed ✅</span>' : 
        '<span class="text-slate-500 text-xs">Waiting Deposit</span>'
      }
    </div>
  </div>`;
}
container.innerHTML = html;
document.getElementById("completedDaysCount").innerText = `${data.dailyDeposits.length} / 30 Days`;
}

function renderChallengesTab(){
let completedCount = data.dailyDeposits ? data.dailyDeposits.length : 0;
let totalSavedFromChallenge = data.dailyDeposits ? data.dailyDeposits.reduce((acc, d) => acc + Number(d.amount), 0) : 0;
let totalCoinsFromChallenge = completedCount * 5;

document.getElementById("challengeProgressText").innerText = `Day ${completedCount} / 30`;
document.getElementById("challengeProgressBar").style.width = `${(completedCount / 30) * 100}%`;
document.getElementById("challengeSavedTotal").innerText = money(totalSavedFromChallenge);
document.getElementById("challengeCoinsEarned").innerText = `${totalCoinsFromChallenge} Coins`;

document.getElementById("readyToConvertAmount").innerText = money(data.savingsBalance);
document.getElementById("conversionBankName").innerText = data.bankLinked ? data.linkedBankName : 'Not Linked (Will add to Wallet)';
}


function openDayChallengeModal(){
  document.getElementById("dayChallengeModal").classList.remove("hidden");
  renderDayChallengeList();
}

function closeDayChallengeModal(){
  document.getElementById("dayChallengeModal").classList.add("hidden");
  renderChallengesTab();
}
window.renderDayChallengeList = renderDayChallengeList;
window.renderChallengesTab = renderChallengesTab;
window.openDayChallengeModal = openDayChallengeModal;
window.closeDayChallengeModal = closeDayChallengeModal;
