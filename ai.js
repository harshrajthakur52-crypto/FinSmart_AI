function answerAI(q){
let s = q.toLowerCase();
let todayDate = new Date().toISOString().slice(0,10);

if(/today|aaj/.test(s)){
let todayTrans = data.transactions.filter(t => t.date === todayDate);
if(todayTrans.length === 0){
return `📅 <b>Today's Transactions (${todayDate}):</b><br>No transactions recorded for today yet.`;
}
let listStr = todayTrans.map((t, i) => `<b>${i+1}. ${escapeHTML(t.name)}</b>: <span class="${t.type==='income'?'text-emerald-400':'text-red-400'}">${t.type==='income'?'+':'-'}${money(t.amount)}</span>`).join("<br>");
let totalTodayExp = todayTrans.filter(t=>t.type==='expense').reduce((a,b)=>a+Number(b.amount),0);
return `📅 <b>Today's Activity:</b><br>${listStr}<br><br><b>Spent Today:</b> ${money(totalTodayExp)}`;
}

if(/round up|vault|spare|bachat|challenge/.test(s)){
let completedCount = data.dailyDeposits ? data.dailyDeposits.length : 0;
return `🪙 <b>Savings Status:</b><br>Vault Balance: <b>${money(data.savingsBalance)}</b><br>30-Day Daily Deposit: <b>Day ${completedCount}/30</b> completed!`;
}

if(/invest|kahan|kya kharide|stocks|mutual fund|gold/.test(s)){
return `💡 <b>Safe Investment Tips:</b><br>1. <b>Nifty 50 Index Fund:</b> Best for stable, long-term wealth creation.<br>2. <b>Digital Gold:</b> Safe option for emergency savings.`;
}

if(/transaction|history|kharch/.test(s)){
if(data.transactions.length === 0){ return `📋 No transactions recorded yet.`; }
let listStr = data.transactions.slice(-8).map((t, i) => `<b>${i+1}. ${escapeHTML(t.name)}</b>: <span class="${t.type==='income'?'text-emerald-400':'text-red-400'}">${t.type==='income'?'+':'-'}${money(t.amount)}</span>`).join("<br>");
return `📋 <b>Recent Transactions:</b><br>${listStr}`;
}

return `🤖 <b>FinSmart AI:</b><br>Ask me about today's expenses, smart round-ups, or 30-day savings conversion!`;
}

function sendAI(){
let input=document.getElementById("aiInput");
let q=input.value.trim();
if(!q)return;
let chat=document.getElementById("chat");
chat.innerHTML+=`<div class="text-right"><span class="inline-block bg-emerald-500 text-black p-2.5 rounded-xl text-xs">${escapeHTML(q)}</span></div>`;
input.value="";
setTimeout(()=>{
chat.innerHTML+=`<div class="bg-slate-800 p-3 rounded-xl max-w-xl text-xs">${answerAI(q)}</div>`;
chat.scrollTop=chat.scrollHeight;
},300);
}

function askSuggested(text){ document.getElementById("aiInput").value=text; sendAI(); }

function askMiniAI(){
let input=document.getElementById("miniInput");
let q=input.value.trim();
if(!q)return;
let chat=document.getElementById("miniChat");
chat.innerHTML+=`<div class="text-right"><span class="inline-block bg-emerald-500 text-black p-2 rounded-xl text-xs">${escapeHTML(q)}</span></div>`;
input.value="";
setTimeout(()=>{
chat.innerHTML+=`<div class="bg-slate-800 p-2 rounded-xl text-xs">${answerAI(q)}</div>`;
chat.scrollTop=chat.scrollHeight;
},300);
}
function askMiniSuggested(text){ document.getElementById("miniInput").value=text; askMiniAI(); }


// Expose AI functions globally
window.answerAI = answerAI;
window.sendAI = sendAI;
window.askSuggested = askSuggested;
window.askMiniAI = askMiniAI;
window.askMiniSuggested = askMiniSuggested;