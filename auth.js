
function checkLoginState(){
if(!data.isLoggedIn){
document.getElementById("loginScreen").classList.remove("hidden");
document.getElementById("loginStep1").classList.remove("hidden");
document.getElementById("loginStep2").classList.add("hidden");
} else {
document.getElementById("loginScreen").classList.add("hidden");
applyUserData();
}
}

function requestLoginOtp(){
let name = document.getElementById("loginName").value.trim();
let phone = document.getElementById("loginPhone").value.trim();
let gender = document.getElementById("loginGender").value;

if(!name || phone.length < 10){
alert("Please enter a valid name and 10-digit mobile number.");
return;
}

window.tempLoginData = { name, phone, gender };
document.getElementById("loginStep1").classList.add("hidden");
document.getElementById("loginStep2").classList.remove("hidden");
document.getElementById("loginOtpInput").value = "";
}

function verifyLoginOtp(){
let otp = document.getElementById("loginOtpInput").value.trim();
if(otp === "1234"){
if(window.tempLoginData){
data.isLoggedIn = true;
data.name = window.tempLoginData.name;
data.phone = window.tempLoginData.phone;
data.gender = window.tempLoginData.gender;
save();
}
document.getElementById("loginScreen").classList.add("hidden");
applyUserData();
renderDashboard();
} else {
alert("Invalid OTP! Please enter 1234.");
}
}

function backToLoginStep1(){
document.getElementById("loginStep2").classList.add("hidden");
document.getElementById("loginStep1").classList.remove("hidden");
}

function applyUserData(){
document.getElementById("headerName").innerText = data.name;
document.getElementById("avatarDisplay").innerText = data.gender || "👦";
}


function toggleProfile(){ document.getElementById("profileMenu").classList.toggle("hidden"); }
function editProfile(){ showPage("settings"); document.getElementById("profileMenu").classList.add("hidden"); }
function logout(){ data.isLoggedIn = false; save(); checkLoginState(); }

window.checkLoginState = checkLoginState;
window.requestLoginOtp = requestLoginOtp;
window.verifyLoginOtp = verifyLoginOtp;
window.backToLoginStep1 = backToLoginStep1;
window.applyUserData = applyUserData;
window.toggleProfile = toggleProfile;
window.editProfile = editProfile;
window.logout = logout;
