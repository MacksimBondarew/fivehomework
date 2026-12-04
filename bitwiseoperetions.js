//  Какая кнопка мыши зажата (браузер сам даёт маску)
//
// document.addEventListener('mousedown', (e) => {
//     if (e.buttons & 1) console.log('Левая');
//     if (e.buttons & 2) console.log('Правая');
// });
// зажал левую и правую → e.buttons = 3 → выведет обе
// const LEFT = 1, RIGHT = 2, MIDDLE = 4;
//
// const shouldDraw = (buttons) => (buttons & LEFT) !== 0;
//
// console.log(shouldDraw(0)); // false — просто водит мышкой
// console.log(shouldDraw(1)); // true  — зажата левая
// console.log(shouldDraw(3)); // true  — зажаты левая и правая
// console.log(shouldDraw(2)); // false — зажата только правая
// Настройки уведомлений (пример из статьи)

// const EMAIL = 1, SMS = 2, PUSH = 4;
//
// let notify = EMAIL | PUSH;                // 5
// console.log((notify & SMS) !== 0);        // false — SMS выключены
// notify = notify | SMS;                    // включили SMS
// console.log(notify);                      // 7
//
// Бейджи товара («Новинка», «Скидка», «Хит»)
//
// const NEW = 1, SALE = 2, HIT = 4;
//
// const product = { name: 'Кофе', badges: NEW | SALE }; // 3
//
// if (product.badges & NEW) console.log('Новинка');
// if (product.badges & SALE) console.log('Скидка');
// if (product.badges & HIT) console.log('Хит');
// Фильтры-чекбоксы в каталоге
// const WIFI = 1, PARKING = 2, POOL = 4;
//
// const hotels = [
//     { name: 'Hotel A', has: WIFI | PARKING },
//     { name: 'Hotel B', has: WIFI | POOL },
// ];
//
// const selected = WIFI | POOL;             // пользователь отметил Wi-Fi и бассейн
// console.log(hotels.filter((h) => (h.has & selected) === selected).map((h) => h.name));
// ['Hotel B']

// Стиль текста в редакторе (жирный, курсив, подчёркнутый)

// const BOLD = 1, ITALIC = 2, UNDERLINE = 4;
//
// let style = 0;
// style = style ^ BOLD;                     // нажал B
// style = style ^ ITALIC;                   // нажал I
// console.log(style);                       // 3 → жирный + курсив
// style = style ^ BOLD;                     // нажал B ещё раз → выключил
// console.log(style);                       // 2 → только курсив

// С бэкенда приходит одно число вместо массива строк, и кнопки показываются или прячутся по правам.
// const READ = 1, WRITE = 2, DELETE = 4, ADMIN = 8;
//
// const user = READ | WRITE; // 3
// const can = (perms, p) => (perms & p) !== 0;
// const canAll = (perms, mask) => (perms & mask) === mask;
//
// console.log(can(user, WRITE));           // true
// console.log(can(user, DELETE));          // false
// console.log(canAll(user, READ | WRITE)); // true

// Почему быстро: проверка — одна операция вместо roles.includes('write') (поиск по массиву строк).

// Фильтры в URL
//
// const NEW = 1, SALE = 2, IN_STOCK = 4;
//
// // сохранить
// const filter = NEW | IN_STOCK;
// const query = `?f=${filter}`;
// console.log(query); // "?f=5"
//
// // восстановить из ссылки
// const f = Number(new URLSearchParams(query).get('f'));
// console.log({
//     new: (f & NEW) !== 0,          // true
//     sale: (f & SALE) !== 0,        // false
//     inStock: (f & IN_STOCK) !== 0, // true
// });

// Тема и доступность: какие CSS-классы нужны на <body>

// const DARK = 1, BIG_FONT = 2, NO_ANIMATIONS = 4;
//
// const CLASSES = [
//     [DARK, 'dark'],
//     [BIG_FONT, 'big-font'],
//     [NO_ANIMATIONS, 'no-anim'],
// ];
//
// let prefs = 0;
// prefs ^= DARK;            // включил тёмную тему
// prefs ^= NO_ANIMATIONS;   // выключил анимации
//
// const bodyClasses = CLASSES.filter(([flag]) => prefs & flag).map(([, name]) => name);
//
// console.log(prefs);       // 5
// console.log(bodyClasses); // ['dark', 'no-anim']

// Поле формы: показывать ли ошибку
//
// const TOUCHED = 1, INVALID = 2;
//
// function onBlur(state, value) {
//     const touched = state | TOUCHED;   // поле тронули
//     return value.includes('@') ? touched & ~INVALID : touched | INVALID;
// }
//
// const showError = (s) => (s & TOUCHED) !== 0 && (s & INVALID) !== 0;
//
// let email = 0;
//
// email = onBlur(email, 'max.gmail.com');
// console.log(email, showError(email));   // 3 true
//
// email = onBlur(email, 'max@gmail.com');
// console.log(email, showError(email));   // 1 false

// Статус сообщения в чате: отправлено / доставлено / прочитано

// const SENT = 1, DELIVERED = 2, READ = 4;
//
// const getStatus = (s) => {
//     if (s & READ) return 'read';
//     if (s & DELIVERED) return 'delivered';
//     if (s & SENT) return 'sent';
//     return 'pending';
// };
//
// let status = 0;
// console.log(getStatus(status));   // pending
//
// status |= SENT;
// console.log(getStatus(status));   // sent
//
// status |= DELIVERED;
// console.log(getStatus(status));   // delivered
//
// status |= READ;
// console.log(getStatus(status));   // read