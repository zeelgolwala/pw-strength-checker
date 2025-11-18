const password = document.getElementById('password');
const togglepassword = document.getElementById('togglepassword');
const Strengthtext = document.getElementById('Strengthtext');

const ruleLength = document.getElementById('rule-length');
const ruleUppere = document.getElementById('rule-upper');
const ruleNumber = document.getElementById('rule-number');
const ruleSymbol = document.getElementById('rule-symbol');

togglepassword.addEventListener("click", () => {
    const type = password.type === "password" ? "text" : "password";
    password.type = type;
    togglepassword.textContent = type === "password" ? "visibility" : "visibility_off"
});
password.addEventListener("input", () => {
    const val = password.value;
    let strength = 0;

    //rule 1
    if (val.length >= 8) {
        ruleLength.className = "valid";
        ruleLength.textContent = "minimum 8 character";
        strength++;
    } else {
        ruleLength.className = "invalid";
        ruleLength.textContent = "minimum 8 character";
    }

    //rule 2
    if (/[A-Z]/.test(val)) {
        ruleUppere.className = "valid";
        ruleUppere.textContent = "At least one uppar case letter";
        strength++;
    } else {
        ruleUppere.className = "invalid";
        ruleUppere.textContent = "At least one uppar case letter";
    }

    //rule 3
    if (/[0-9]/.test(val)) {
        ruleNumber.className = "valid";
        ruleNumber.textContent = "At least number(0-9)";
        strength++;
    } else {
        ruleNumber.className = "invalid";
        ruleNumber.textContent = "At least number(0-9)";
    }

    //rule 4
    if (/[^A-a-z0-9]/.test(val)) {
        ruleSymbol.className = "valid";
        ruleSymbol.textContent = "At least special character(@#$%^&*)";
        strength++;
    } else {
        ruleSymbol.className = "invalid";
        ruleSymbol.textContent = "At least special character(@#$%^&*)";
    }

    //strength value
    if (val.length === 0) {
        Strengthtext.textContent = "type a password";
        Strengthtext.className = "strength";
    } else if (strength <= 1) {
        Strengthtext.textContent = "weak-password";
        Strengthtext.className = "weak";
    }
    else if (strength <= 2 || strength === 3) {
        Strengthtext.textContent = "medium-password";
        Strengthtext.className = "medium";
    }else{
        Strengthtext.textContent="strong password";
        Strengthtext.className="strong";
    }
});