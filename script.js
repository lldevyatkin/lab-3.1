const title = document.getElementById("main-title");
const text = document.getElementById("description-text");

const changeTitleBtn = document.getElementById("change-title-btn");
const changeColorBtn = document.getElementById("change-color-btn");
const toggleTextBtn = document.getElementById("toggle-text-btn");

const image = document.getElementById("my-image");
const changeImageBtn = document.getElementById("change-image-btn");

let isHidden = false;
let currentImage = 1;

// Смена заголовка
changeTitleBtn.addEventListener("click", () => {
    title.textContent = "Привет, это обновлённая версия меня!";
});

// Смена цвета текста
changeColorBtn.addEventListener("click", () => {
    text.style.color = "#4a90ff";
});

// Показ / скрытие текста
toggleTextBtn.addEventListener("click", () => {
    isHidden = !isHidden;
    text.style.display = isHidden ? "none" : "block";
    toggleTextBtn.textContent = isHidden ? "Показать текст" : "Спрятать текст";
});

// Смена картинки
changeImageBtn.addEventListener("click", () => {
    if (currentImage === 1) {
        image.src = "https://i.pinimg.com/736x/0c/ed/19/0ced194bbf6e1808e2ec6cebee06c9d0.jpg";
        currentImage = 2;
    } else {
        image.src = "https://i.pinimg.com/originals/c2/51/f2/c251f28798401233218e81058d5309b0.jpg";
        currentImage = 1;
    }
});