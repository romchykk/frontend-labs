/* ЛР №6. Варіант 17 (номер у списку 97): (97 - 1) % 20 + 1 = 17
   Рядки табл. 2 для варіанта 17: 1, 4, 3, 5, 7
   -> picture, city, cell, country, email */

const API_URL = "https://randomuser.me/api/?results=5";

const loadBtn = document.getElementById("loadBtn");
const statusEl = document.getElementById("status");
const usersEl = document.getElementById("users");

loadBtn.addEventListener("click", loadUsers);

// Отримання даних: fetch повертає Promise, обробляємо його ланцюжком then/catch
function loadUsers() {
  setStatus("Завантаження…", "");
  loadBtn.disabled = true;

  fetch(API_URL)
    .then(response => {
      // fetch не вважає HTTP-помилки (404, 500) помилкою, тому перевіряємо самі
      if (!response.ok) {
        throw new Error(`сервер відповів зі статусом ${response.status}`);
      }
      return response.json(); // перетворення JSON-тексту на об'єкт JS (теж Promise)
    })
    .then(data => {
      renderUsers(data.results);
      setStatus(`Завантажено користувачів: ${data.results.length}`, "ok");
    })
    .catch(error => {
      setStatus(`Не вдалося завантажити дані: ${error.message}. Перевірте інтернет і спробуйте ще раз.`, "error");
    })
    .finally(() => {
      loadBtn.disabled = false;
    });
}

// Виведення карток. Поля відповідають варіанту 17
function renderUsers(users) {
  usersEl.innerHTML = "";

  users.forEach(user => {
    const card = document.createElement("article");
    card.className = "card";

    // 1. picture
    const img = document.createElement("img");
    img.src = user.picture.large;
    img.alt = "Фото користувача";
    card.appendChild(img);

    const list = document.createElement("dl");
    addField(list, "City", user.location.city);       // 4. city
    addField(list, "Cell", user.cell);                // 3. cell
    addField(list, "Country", user.location.country); // 5. country
    addField(list, "E-mail", user.email);             // 7. email
    card.appendChild(list);

    usersEl.appendChild(card);
  });
}

// textContent замість innerHTML: дані із зовнішнього джерела не виконуються як HTML
function addField(list, label, value) {
  const dt = document.createElement("dt");
  dt.textContent = label;
  const dd = document.createElement("dd");
  dd.textContent = value;
  list.append(dt, dd);
}

function setStatus(text, type) {
  statusEl.textContent = text;
  statusEl.className = type;
}
