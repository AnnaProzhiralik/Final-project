document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("mouseover", () => {
        link.style.boxShadow = "0px 4px 10px rgba(0,0,0,0.3)";
    });
    link.addEventListener("mouseout", () => {
        link.style.boxShadow = "none";
    });
});