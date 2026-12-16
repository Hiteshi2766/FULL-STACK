
function SavePassword() {
    constWB = document.getElementById("website").value.trim();
    constUN = document.getElementById("username").value.trim();
    constPW = document.getElementById("password").value.trim();
    constCPS = document.getElementById("confirm-password").value.trim();
}
if(!ws || !un || !pw || !cps) {
    alert("Please fill in all fields.");
    return;
}

if(pw !== cps) {
    alert("Passwords do not match.");
    return;
}

const newPacket = {
    id: Math.random(),
    website: ws,
    username: un,
    password: pw,
    confirmPassword: cps
};

const LocalStorageData = JSON.parse(localStorage.getItem("passwords")) || [];