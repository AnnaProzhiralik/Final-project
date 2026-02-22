document.querySelectorAll("a").forEach(link => {
    link.addEventListener("mouseover", () => {
        link.style.fontSize = "20px";
        link.style.transition = "0.3s";
    });
    link.addEventListener("mouseout", () => {
        link.style.fontSize = "16px";
    });
});