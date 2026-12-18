let data = JSON.parse(localStorage.getItem("finSmartData_v13")) || {
isLoggedIn: false,
name: "User",
phone: "",
gender: "👦",
budget: 25000,
coins: 0,
savingsBalance: 0,
roundUpEnabled: true,
smsAutoReadEnabled: true,
transactions: [],
investments: [],
bankLinked: false,
linkedBankName: "",
bankBalance: 0,
dailyDeposits: []
};

let myChart = null;


function save(){
localStorage.setItem("finSmartData_v13",JSON.stringify(data));
}

function money(n){
return "₹"+Number(n).toLocaleString("en-IN",{minimumFractionDigits:2});
}

function getExpenses(){
return data.transactions.filter(t=>t.type==="expense").reduce((a,b)=>a+Number(b.amount),0);
}

function showPage(id,button){
document.querySelectorAll(".page").forEach(p=>p.classList.remove("active"));
document.getElementById(id).classList.add("active");
document.querySelectorAll(".nav").forEach(n=>n.classList.remove("active"));
if(button) button.classList.add("active");

if(id==="transactions") renderTransactions();
if(id==="dashboard") renderDashboard();
if(id==="settings") loadSettings();
if(id==="saving") renderSaving();
if(id==="rewards") renderRewardsTab();
if(id==="bank") renderBankTab();
if(id==="investments") renderInvestments();
if(id==="challenges") renderChallengesTab();
}


function getBalance(){
let income=data.transactions.filter(t=>t.type==="income").reduce((a,b)=>a+Number(b.amount),0);
let expense=data.transactions.filter(t=>t.type==="expense").reduce((a,b)=>a+Number(b.amount),0);
let manualBal = income - expense;
return data.bankLinked ? (data.bankBalance + manualBal) : manualBal;
}

function initChart(){
  const ctx = document.getElementById("chart").getContext("2d");
  myChart = new Chart(ctx, {
    type: "doughnut",
    data: {
      labels: ["Food", "Bills", "Shopping", "Travel", "Other"],
      datasets: [{
        data: [0, 0, 0, 0, 0],
        backgroundColor: ["#8b5cf6", "#60a5fa", "#ec4899", "#f59e0b", "#64748b"],
        borderWidth: 1
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: "65%",
      plugins: {
        legend: { labels: { color: "#cbd5e1", font: { size: 10 } } },
        tooltip: {
          callbacks: {
            label: function(context) {
              let label = context.label || '';
              let value = context.raw || 0;
              return ` ${label}: ₹${Number(value).toLocaleString('en-IN', {minimumFractionDigits: 2})}`;
            }
          }
        }
      }
    }
  });
  updateChart();
}

function updateChart(){
  if(!myChart) return;
  let categories = ["Food", "Bills", "Shopping", "Travel", "Other"];
  let totals = [0, 0, 0, 0, 0];

  data.transactions.filter(t => t.type === "expense").forEach(t => {
    let cat = (t.category || "Other").trim().toLowerCase();
    let index = categories.findIndex(c => c.toLowerCase() === cat);
    if(index !== -1){
      totals[index] += Number(t.amount);
    } else {
      totals[4] += Number(t.amount);
    }
  });

  myChart.data.datasets[0].data = totals;
  myChart.update();
}

if(!data.dailyDeposits) data.dailyDeposits = [];

function escapeHTML(text){
return String(text).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#039;");
}

checkLoginState();
document.getElementById("budgetInput").value=data.budget;
initChart();
renderDashboard();
renderSaving();
renderRewardsTab();
renderBankTab();
renderInvestments();
renderChallengesTab();

window.data = data;
window.save = save;
window.money = money;
window.getExpenses = getExpenses;
window.showPage = showPage;
