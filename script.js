const noBtn = document.getElementById("noBtn");

noBtn.addEventListener("click", () => {

    const btnWidth = noBtn.offsetWidth;
    const btnHeight = noBtn.offsetHeight;

    const maxX = window.innerWidth - btnWidth;
    const maxY = window.innerHeight - btnHeight;

    const x = Math.random() * maxX - (window.innerWidth / 2);
    const y = Math.random() * maxY - (window.innerHeight / 2);

    noBtn.style.transform = `translate(${x}px, ${y}px)`;
});

function showLove() {
    document.querySelector(".container").style.display = "none";
    document.getElementById("result").style.display = "block";
}
