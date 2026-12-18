function checkBudgetAlert(expenses){
  if(data.budget <= 0) return;
  let progPercent = (expenses / data.budget) * 100;
  let bannerEl = document.getElementById("budgetAlertBanner");
  let percentTextEl = document.getElementById("bannerPercentText");
  let progBarEl = document.getElementById("budgetProgress");

  if(progPercent >= 80){
    if(bannerEl) {
      bannerEl.classList.remove("hidden");
      if(percentTextEl) {
        percentTextEl.innerText = `${Math.round(progPercent)}%`;
      }
    }
    if(progBarEl) {
      progBarEl.classList.add("warning");
    }
  } else {
    if(bannerEl) bannerEl.classList.add("hidden");
    if(progBarEl) progBarEl.classList.remove("warning");
  }
}

function saveBudget(){
let value=Number(document.getElementById("budgetInput").value);
if(value>0){ data.budget=value; save(); renderDashboard(); alert("Budget target updated!"); }
}

window.checkBudgetAlert = checkBudgetAlert;
window.saveBudget = saveBudget;
