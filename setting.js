function loadSettings(){
document.getElementById("nameInput").value=data.name;
document.getElementById("genderInput").value=data.gender || "👦";
}

function saveProfileSettings(){
let name=document.getElementById("nameInput").value.trim();
let gender=document.getElementById("genderInput").value;
if(!name)return;
data.name=name; data.gender=gender; applyUserData(); save(); alert("Profile updated!");
}

function clearData(){
if(confirm("Reset all app data?")){ localStorage.removeItem("finSmartData_v13"); location.reload(); }
}

window.loadSettings = loadSettings;
window.saveProfileSettings = saveProfileSettings;
window.clearData = clearData;