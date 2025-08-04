
document.addEventListener('click', () => {
    const music = document.getElementById('myAudio');
    music.volume = 0.3;
    music.play();
}, { once: true });

function openModal() {
    document.getElementById("modal").style.display = "flex";
    updateSlide();
}

function closeModal() {
    document.getElementById("modal").style.display = "none";
}

let currentIndex = 0;

function moveSlide(direction) {
    const slides = document.getElementById("slides");
    const totalSlides = slides.children.length;
    const slideWidth = slides.children[0].clientWidth;

    currentIndex += direction;

    if (currentIndex < 0) currentIndex = totalSlides - 1;
    if (currentIndex >= totalSlides) currentIndex = 0;

    updateSlide();
}

function updateSlide() {
    const slides = document.getElementById("slides");
    const slideWidth = slides.children[0].clientWidth;
    slides.style.transform = `translateX(-${currentIndex * slideWidth}px)`;
}

setInterval(() => {
    if (document.getElementById("modal").style.display === "flex") {
        moveSlide(1);
    }
}, 5000);