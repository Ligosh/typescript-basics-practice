enum PageTheme {
    SoftSlate = "#cbd5e1",
    MintCream = "#e6f4ea",
    SunsetGlow = "#fef3c7"
}

const runBtn = document.getElementById('runBtn') as HTMLButtonElement;
const userNameInput = document.getElementById('userName') as HTMLInputElement;
const userAgeInput = document.getElementById('userAge') as HTMLInputElement;
const userHobbyInput = document.getElementById('userHobby') as HTMLInputElement;
const hobbyExpInput = document.getElementById('hobbyExp') as HTMLInputElement;
const bgThemeSelect = document.getElementById('bgTheme') as HTMLSelectElement;
const resultBox = document.getElementById('result-box') as HTMLDivElement;

function generateGreeting(name: string, age: number, hobby: string, exp: number): string {
    let greeting = `Привіт, ${name}! Тобі ${age} роки. Твоє хобі — ${hobby}. `;

    if (exp > 5) {
        greeting += `Вау, ти справжній експерт у ${hobby}!`;
    } else if (exp >= 1 && exp <= 5) {
        greeting += `Чудово, ти вже маєш досвід у ${hobby}.`;
    } else {
        greeting += "Все попереду! Починати нове хобі — це цікаво.";
    }

    return greeting;
}

runBtn.addEventListener('click', () => {
    const name: string = userNameInput.value.trim() || "Користувач";
    const age: number = parseInt(userAgeInput.value) || 0;
    const hobby: string = userHobbyInput.value.trim() || "код";
    const exp: number = parseInt(hobbyExpInput.value) || 0;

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
    } else if (selectedValue === "MintCream") {
        document.body.style.backgroundColor = PageTheme.MintCream;
    } else if (selectedValue === "SunsetGlow") {
        document.body.style.backgroundColor = PageTheme.SunsetGlow;
    }
});