const loginBtn = document.querySelector("button");

loginBtn.addEventListener("click", () => {
    loginBtn.style.backgroundColor = "#28a745";
    loginBtn.innerText = "Вхід виконується...";
    setTimeout(() => {
        loginBtn.innerText = "Успішно!";
    }, 1500);
});