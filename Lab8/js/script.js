// ===== 1. Зворотний відлік у блоці «Реєструйтеся зараз» =====
const endDate = new Date();
endDate.setDate(endDate.getDate() + 150); // старт набору через 150 днів

function updateCountdown() {
    const secondsLeft = Math.floor((endDate - new Date()) / 1000);

    document.getElementById("cd-days").textContent = Math.floor(secondsLeft / 86400);
    document.getElementById("cd-hours").textContent = Math.floor(secondsLeft / 3600) % 24;
    document.getElementById("cd-mins").textContent = Math.floor(secondsLeft / 60) % 60;
    document.getElementById("cd-secs").textContent = secondsLeft % 60;
}

updateCountdown();
setInterval(updateCountdown, 1000); // оновлюємо щосекунди


// ===== 2. Мобільне меню: закриваємо після кліку на пункт =====
const menuToggle = document.getElementById("menu-toggle");

document.querySelectorAll(".nav a").forEach(function (link) {
    link.addEventListener("click", function () {
        menuToggle.checked = false;
    });
});


// Підсвічування пункту меню того розділу, який зараз на екрані
const menuLinks = document.querySelectorAll(".nav__list > li > .nav__link");

window.addEventListener("scroll", function () {
    let current = menuLinks[0]; // за замовчуванням «Головна»

    // шукаємо останній розділ, до якого вже доїхала прокрутка
    menuLinks.forEach(function (link) {
        const section = document.querySelector(link.getAttribute("href"));
        if (window.scrollY >= section.offsetTop - 150) current = link;
    });

    // у самому низу сторінки підсвічуємо «Контакти»
    if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 5) {
        current = menuLinks[menuLinks.length - 1];
    }

    menuLinks.forEach(function (link) {
        link.classList.toggle("nav__link--active", link === current);
    });
});


// ===== 3. Пошук курсів =====
const searchBox = document.getElementById("search");
const searchInput = document.getElementById("search-input");

// клік на лупу показує або ховає поле пошуку
document.getElementById("search-btn").addEventListener("click", function () {
    menuToggle.checked = false;
    searchBox.classList.toggle("search--open");
    searchInput.focus();
});

// під час введення ховаємо курси, в яких немає введеного тексту
searchInput.addEventListener("input", function () {
    const query = searchInput.value.toLowerCase();
    let found = 0;

    document.querySelectorAll(".course").forEach(function (course) {
        const match = course.textContent.toLowerCase().includes(query);
        course.classList.toggle("course--hidden", !match);
        if (match) found++;
    });

    document.getElementById("search-result").textContent = query ? "Знайдено: " + found : "";
});


// ===== 4. Модальні вікна (тег <dialog>) =====
// кожне посилання з data-dialog="id" відкриває вікно з таким id
document.querySelectorAll("[data-dialog]").forEach(function (link) {
    link.addEventListener("click", function (event) {
        event.preventDefault();
        document.getElementById(link.dataset.dialog).showModal();
    });
});


// ===== 5. Кнопка «Усі події» =====
const eventsButton = document.getElementById("events-toggle");

eventsButton.addEventListener("click", function () {
    const hiddenEvents = document.querySelectorAll(".event--extra");

    hiddenEvents.forEach(function (ev) {
        ev.classList.toggle("event--hidden");
    });

    const isOpen = !hiddenEvents[0].classList.contains("event--hidden");
    eventsButton.textContent = isOpen ? "Згорнути ↑" : "Усі події →";
});


// ===== 6. Форми =====
// Поля перевіряє сам браузер (атрибути required, type="email", pattern).
// Подія submit спрацьовує лише тоді, коли всі поля заповнені правильно.
const registerForm = document.getElementById("register-form");

registerForm.addEventListener("submit", function (event) {
    event.preventDefault(); // не перезавантажувати сторінку

    const name = registerForm.elements.name.value;
    document.getElementById("form-message").textContent = "Дякуємо, " + name + "! Заявку прийнято.";
    registerForm.reset();
});

const subscribeForm = document.getElementById("subscribe-form");

subscribeForm.addEventListener("submit", function (event) {
    event.preventDefault();
    document.getElementById("subscribe-message").textContent = "Ви підписались на розсилку!";
    subscribeForm.reset();
});
