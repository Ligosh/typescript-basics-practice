"use strict";
var PageTheme;
(function (PageTheme) {
    PageTheme["SoftSlate"] = "#cbd5e1";
    PageTheme["MintCream"] = "#e6f4ea";
    PageTheme["SunsetGlow"] = "#fef3c7";
})(PageTheme || (PageTheme = {}));
const runBtn = document.getElementById('runBtn');
const userNameInput = document.getElementById('userName');
const userAgeInput = document.getElementById('userAge');
const userHobbyInput = document.getElementById('userHobby');
const hobbyExpInput = document.getElementById('hobbyExp');
const bgThemeSelect = document.getElementById('bgTheme');
const resultBox = document.getElementById('result-box');
function generateGreeting(name, age, hobby, exp) {
    let greeting = `Привіт, ${name}! Тобі ${age} роки. Твоє хобі — ${hobby}. `;
    if (exp > 5) {
        greeting += `Вау, ти справжній експерт у ${hobby}!`;
    }
    else if (exp >= 1 && exp <= 5) {
        greeting += `Чудово, ти вже маєш досвід у ${hobby}.`;
    }
    else {
        greeting += "Все попереду! Починати нове хобі — це цікаво.";
    }
    return greeting;
}
runBtn.addEventListener('click', () => {
    const name = userNameInput.value.trim() || "Користувач";
    const age = parseInt(userAgeInput.value) || 0;
    const hobby = userHobbyInput.value.trim() || "код";
    const exp = parseInt(hobbyExpInput.value) || 0;
    const finalGreeting = generateGreeting(name, age, hobby, exp);
    const themeNames = Object.keys(PageTheme);
    let enumListHtml = "<p><strong>Всі значення Enum:</strong></p><ul>";
    for (let i = 0; i < themeNames.length; i++) {
        enumListHtml += `<li>Елемент Enum: ${themeNames[i]}</li>`;
    }
    enumListHtml += "</ul>";
    resultBox.innerHTML = `<p>${finalGreeting}</p>${enumListHtml}`;
    resultBox.style.display = "block";
    const selectedValue = bgThemeSelect.value;
    if (selectedValue === "SoftSlate") {
        document.body.style.backgroundColor = PageTheme.SoftSlate;
    }
    else if (selectedValue === "MintCream") {
        document.body.style.backgroundColor = PageTheme.MintCream;
    }
    else if (selectedValue === "SunsetGlow") {
        document.body.style.backgroundColor = PageTheme.SunsetGlow;
    }
});
