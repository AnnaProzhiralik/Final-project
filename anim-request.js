const iframe = document.querySelector("iframe");

iframe.addEventListener("mouseover", () => {
    iframe.style.transform = "scale(1.05)";
    iframe.style.transition = "0.5s";
});

iframe.addEventListener("mouseout", () => {
    iframe.style.transform = "scale(1)";
});