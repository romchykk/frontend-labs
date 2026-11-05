/* ЛР №5. Варіант 7 (номер у списку 97)
   Завдання 1: варіант = (97 - 1) % 15 + 1 = 7  -> рядки табл. 2: 1, 2, 4, 6, 8
   Завдання 2: варіант = (97 - 1) % 10 + 1 = 7  -> dblClick: рядки через один, починаючи з обраного */

/* ===================== Завдання 1 ===================== */

// Регулярні вирази для кожного поля (Т - текст, Ч - число)
const rules = {
  // ТТТТТТ Т.Т.  -> прізвище з великої літери, пробіл, два ініціали з крапками
  pib: /^[А-ЯІЇЄҐ][а-яіїєґ'’-]+ [А-ЯІЇЄҐ]\.[А-ЯІЇЄҐ]\.$/u,
  // ЧЧ  -> рівно дві цифри
  variant: /^\d{2}$/,
  // (ЧЧЧ)-ЧЧЧ-ЧЧ-ЧЧ
  phone: /^\(\d{3}\)-\d{3}-\d{2}-\d{2}$/,
  // ТТТТ  -> абревіатура з 2-4 великих літер (ФІОТ, ІПСА, ФБМІ ...)
  faculty: /^[А-ЯІЇЄҐ]{2,6}$/u,
  // м. ЧЧЧЧЧЧ  -> "м. " + назва міста з великої літери
  address: /^м\. [А-ЯІЇЄҐ][а-яіїєґ'’-]+$/u
};

const labels = {
  pib: "ПІБ",
  variant: "Варіант",
  phone: "Телефон",
  faculty: "Факультет",
  address: "Адреса"
};

const form = document.getElementById("studentForm");
const message = document.getElementById("formMessage");

form.addEventListener("submit", function (event) {
  event.preventDefault(); // не перезавантажувати сторінку

  const data = {};
  let errors = 0;

  for (const field in rules) {
    const input = document.getElementById(field);
    const row = input.closest(".row");
    const value = input.value.trim();

    if (rules[field].test(value)) {
      row.classList.remove("error");
      data[field] = value;
    } else {
      row.classList.add("error"); // виділяємо рядок з помилкою
      errors++;
    }
  }

  if (errors > 0) {
    message.textContent = "Виправте виділені рядки: формат має відповідати зразку праворуч.";
    return;
  }

  message.textContent = "";
  showInNewWindow(data);
});

// Знімаємо виділення, коли користувач виправляє поле
for (const field in rules) {
  document.getElementById(field).addEventListener("input", function () {
    if (rules[field].test(this.value.trim())) {
      this.closest(".row").classList.remove("error");
    }
  });
}

// Виведення введених даних в окремому вікні
function showInNewWindow(data) {
  const win = window.open("", "result", "width=420,height=380");
  if (!win) {
    message.textContent = "Браузер заблокував нове вікно. Дозвольте спливаючі вікна для цієї сторінки.";
    return;
  }

  let rows = "";
  for (const field in data) {
    rows += `<tr><th>${labels[field]}</th><td>${escapeHtml(data[field])}</td></tr>`;
  }

  win.document.write(`
    <!DOCTYPE html>
    <html lang="uk">
    <head>
      <meta charset="UTF-8">
      <title>Введені дані</title>
      <style>
        body { font-family: "Segoe UI", Arial, sans-serif; padding: 20px; color: #1d2433; }
        h2 { margin-top: 0; color: #1f3a68; }
        table { border-collapse: collapse; width: 100%; }
        th, td { border: 1px solid #c3cad8; padding: 8px 10px; text-align: left; }
        th { background: #eef1f6; width: 40%; }
      </style>
    </head>
    <body>
      <h2>Дані введено правильно</h2>
      <table>${rows}</table>
    </body>
    </html>`);
  win.document.close();
}

function escapeHtml(text) {
  return text.replace(/[&<>"']/g, ch => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[ch]);
}

/* ===================== Завдання 2 ===================== */

const SIZE = 6;
const VARIANT = 7; // клітинка з цим номером реагує на події
const table = document.getElementById("grid");
const palette = document.getElementById("palette");

// Створюємо таблицю 6х6 з числами 1..36 по рядках
let n = 1;
for (let r = 0; r < SIZE; r++) {
  const tr = table.insertRow();
  for (let c = 0; c < SIZE; c++) {
    const td = tr.insertCell();
    td.textContent = n;
    n++;
  }
}

// Знаходимо клітинку з номером варіанта
const target = Array.from(table.querySelectorAll("td"))
  .find(td => Number(td.textContent) === VARIANT);
target.classList.add("target");

function randomColor() {
  const h = Math.floor(Math.random() * 360);
  return `hsl(${h}, 70%, 60%)`;
}

// Наведення -> випадковий колір
target.addEventListener("mouseover", function () {
  this.style.backgroundColor = randomColor();
});

// Click -> колір, обраний з палітри
target.addEventListener("click", function () {
  this.style.backgroundColor = palette.value;
});

// DblClick -> варіант 7: зміна кольору рядків, починаючи з обраного, через один
target.addEventListener("dblclick", function () {
  const startRow = this.parentElement.rowIndex; // рядок обраної клітинки (для 7 це індекс 1)
  const color = palette.value;

  for (let r = startRow; r < table.rows.length; r += 2) {
    for (const cell of table.rows[r].cells) {
      cell.style.backgroundColor = color;
    }
  }
});
