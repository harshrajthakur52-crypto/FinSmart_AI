function renderDashboard(){
    document.getElementById("balance").innerText=money(getBalance());
    document.getElementById("coins").innerText=data.coins;
    document.getElementById("savingsCardValue").innerText=money(data.savingsBalance);

    let bankDisplayEl = document.getElementById("bankBalanceDisplay");
    if(data.bankLinked){
        bankDisplayEl.innerText = `Bank Balance: ${money(data.bankBalance)}`;
        bankDisplayEl.className = "text-xs text-emerald-400 mt-3 font-semibold";
    } else {
        bankDisplayEl.innerText = "Bank Not Linked";
        bankDisplayEl.className = "text-xs text-slate-400 mt-3";
    }

    let expenses=getExpenses();
    let left=Math.max(data.budget-expenses,0);

    document.getElementById("budgetValue").innerText=money(data.budget);
    document.getElementById("budgetLeft").innerText=money(left)+" remaining";

    let progPercent = data.budget > 0 ? Math.min(expenses/data.budget*100,100) : 0;
    document.getElementById("budgetProgress").style.width=progPercent+"%";

    checkBudgetAlert(expenses);

    let recent=data.transactions.slice(-5).reverse();
    let recentEl = document.getElementById("recentTransactions");

    if(recent.length === 0){
        recentEl.innerHTML = "No transactions recorded yet.";
    } else {
        recentEl.innerHTML= recent.map((t)=>`
        <div class="flex justify-between py-2 border-b border-slate-800 text-xs">
            <div>
                <b>${escapeHTML(t.name)}</b>
                <p class="text-slate-400">${escapeHTML(t.category)} • ${t.date || 'Today'}</p>
            </div>
            <span class="${t.type==="income"?"text-emerald-400":"text-red-400"}">
                ${t.type==="income"?"+":"-"}${money(t.amount)}
            </span>
        </div>
        `).join("");
    }

    updateChart();
}

window.renderDashboard = renderDashboard;
