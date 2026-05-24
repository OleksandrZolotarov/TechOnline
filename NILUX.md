# NILUX.md

This file provides guidance to Nilux AI when working with code in this repository.

## Project Overview

Проєкт "TechOnline" — це статичний HTML-сайт (інтернет-магазин електроніки), зібраний на шаблоні **"Чертоги Фрілансера" (FLS)**. Використовує **Gulp** + **Webpack** як подвійну систему збірки. Мова проєкту — **українська**.

**Автор шаблону:** Жека Андріканич (Фрілансер по життю)
**Документація шаблону:** https://template.fls.guru/template-docs

## Команди

| Команда | Що робить |
|---|---|
| `npm run dev` | Режим розробки: Gulp + Webpack dev-server (HMR на `dist/`) |
| `npm run build` | Продакшн-збірка (Gulp build --build) |
| `npm run start` | Встановлення залежностей: `npm i --legacy-peer-deps` |
| `npm run devbuild` | Збірка без WebP (`--build --nowebp`) |
| `npm run noimgbuild` | Збірка без оптимізації зображень (`--build --noimgopt`) |
| `npm run sprite` | Генерація SVG-спрайту |
| `npm run fonts` | Перегенерація `scss/fonts/fonts.scss` з локальних шрифтів |
| `npm run deploy` | Збірка + завантаження на FTP |
| `npm run zip` | Збірка + архівація в ZIP |
| `npm run bem` | Генерація BEM-дерева з HTML |

## Архітектура збірки

### Подвійна система: Gulp + Webpack

- **Gulp** відповідає за: HTML (версіонування), CSS (autoprefixer, clean-css, media queries), зображення (webp, оптимізація), шрифти (OTF→TTF→WOFF2), SVG-спрайт, FTP-деплой, ZIP
- **Webpack** відповідає за: JS-бандлінг (entry: `src/js/app.js`), SCSS→CSS, HTML-паршали (`@@include`), обробку JSX/React
- У режимі `dev` Webpack працює через `webpack-dev-server` з HMR; у режимі `build` — через `webpack-stream` всередині Gulp

### Файлова структура

```
src/                    # Вихідні файли
├── *.html              # Сторінки (home.html, index.html, UI.html)
├── html/               # HTML-паршали (_header.htm, _footer.htm, _head.htm, _js.htm)
├── scss/               # SCSS-стилі
│   ├── style.scss      # Головний файл стилів
│   ├── base/           # Базові стилі: null, mixins, forms, menu, spollers, tabs, popup, etc.
│   ├── fonts/          # Стилі шрифтів (автогенерація)
│   ├── libs/           # Стилі бібліотек (swiper, tippy, tailwind)
│   ├── base.scss       # Імпорт компонентів
│   ├── ui.scss         # UI-компоненти (кнопки, картки товарів)
│   ├── header.scss     # Стилі хедера
│   ├── footer.scss     # Стилі футера
│   └── home.scss       # Стилі головної сторінки
├── js/
│   ├── app.js          # Головний файл JS (entry point)
│   ├── files/          # Модулі функціоналу
│   │   ├── functions.js    # Ядро: спойлери, таби, меню, showMore, ripple, cursor, утиліти
│   │   ├── script.js       # Користувацькі скрипти проєкту
│   │   ├── modules.js      # Експорт активних модулів (flsModules)
│   │   ├── forms/forms.js  # Робота з формами
│   │   ├── sliders.js      # Swiper
│   │   ├── gallery.js      # lightgallery
│   │   ├── map.js          # Google Maps
│   │   ├── isotope.js      # Masonry grid
│   │   └── scroll/         # Модулі скролу (simplebar, lazyload, watcher, fullpage, parallax)
│   ├── libs/           # Бібліотеки (popup, select, datepicker, smoothScroll, typed, etc.)
│   ├── react/          # React компоненти (Index.jsx)
│   └── utils/          # Утиліти (constants.js)
├── img/                # Зображення
│   └── UI/             # UI-іконки та елементи
└── components/         # PHP (sendmail)
config/                 # Конфігурації збірки
├── gulp-tasks/         # Gulp-завдання
├── gulp-settings.js    # Шляхи та налаштування
├── gulp-plugins.js     # Плагіни Gulp
├── webpack.dev.js      # Webpack конфіг для dev
├── webpack.prod.js     # Webpack конфіг для prod (з WebP)
├── webpack.devprod.js  # Webpack конфіг для prod (без WebP)
dist/                   # Результат збірки (створюється автоматично)
```

### Життєвий цикл збірки

**Режим розробки (`npm run dev`):**
1. `gulp` → fonts (конвертація шрифтів), gitignore → старт
2. Потім `webpack serve` з dev-конфігом → dev-server на авто-порту
3. Webpack обробляє JS/SCSS/HTML на льоту, сервер читає з `dist/`

**Продакшн-збірка (`npm run build`):**
1. `reset` → очищення `dist/`
2. `fonts` → OTF→TTF→WOFF2 + генерація `fonts.scss`
3. `jsDev` → Webpack: app.js (beautified, не мініфікований)
4. `js` → Webpack: app.min.js (мініфікований, tree-shaking)
5. Паралельно: `html` (версіонування), `css` (groupMediaQueries → autoprefixer → clean-css → мініфікація), `WebP` (конвертація в webp), `imagesOptimize` (imagemin), `copySvg`
6. `gitignore` → копіювання .gitignore в dist

### Ключові флаги Gulp

- `--build` — продакшн-режим
- `--nowebp` — вимкнути WebP
- `--noimgopt` — вимкнути оптимізацію зображень
- `--rewrite` — перезаписати файл шрифтів

## Стилі (SCSS)

### Головний файл: `src/scss/style.scss`

Імпортує в порядку:
1. `base/mixins` — утиліти (toRem, toEm, adaptiveValue, gridCards, gridContainer)
2. Зовнішні шрифти (Google Fonts Poppins)
3. Змінні проєкту ($fontFamily, $mainColor, брейкпоїнти)
4. `base/null` — обнулення
5. `base` — всі базові компоненти (форми, меню, спойлери, тощо)
6. `ui` — UI компоненти
7. `header`, `footer`, `home` — сторінкові стилі

### Ключові міксини (mixins.scss)

- `toRem($px)` — переведення px в rem
- `toEm($px)` — переведення px в em
- `adaptiveValue($property, $startSize, $minSize)` — clamp-адаптація властивості
- `gridContainer()` — сітка-контейнер на CSS Grid
- `gridCards($type, $min, $max, $gap)` — auto-fit/auto-fill сітка
- `underlineHover($revers)` — анімоване підкреслення

### Адаптив

- Responsive-тип 1 (чуйний контейнер, без брейкпоїнтів контейнера)
- Контейнер: макс 1400px + padding 30px
- Брейкпоїнти: $pc, $tablet (991.98), $mobile (767.98), $mobileSmall (479.98)
- `@include adaptiveValue("font-size", 40, 20)` — автоматичний clamp

## JavaScript

### Архітектура модулів

Усі модулі знаходяться в `src/js/files/` і підключаються з `src/js/app.js`. Ключова особливість — **код потрапляє в бандл тільки якщо викликана відповідна функція**. Webpack tree-shaking видаляє невикористаний код.

**Ядро (`functions.js`):**
- `spollers()` — спойлери/акордеони (data-spollers)
- `tabs()` — таби (data-tabs)
- `menuInit()` — бургер-меню (icon-menu)
- `showMore()` — "показати ще" (data-showmore)
- `rippleEffect()` — ефект хвилі (data-ripple)
- `customCursor()` — кастомний курсор (data-custom-cursor)
- `isWebp()` — перевірка WebP
- `addTouchClass()` — визначення touch-пристроїв
- `addLoadedClass()` — клас loaded після завантаження
- Допоміжні: `_slideUp`, `_slideDown`, `_slideToggle`, `bodyLock`, `bodyUnlock`

**Форми (`files/forms/forms.js`):**
- `formFieldsInit()` — валідація полів
- `formSubmit()` — відправка через AJAX/Fetch
- `formQuantity()` — інкремент/декремент кількості
- `formRating()` — зірковий рейтинг

**Скрол (`files/scroll/scroll.js`):**
- `pageNavigation()` — плавна навігація
- `headerScroll()` — класи для хедера при скролі
- `digitsCounter()` — анімація лічильника

### Data-attr підхід

Більшість модулів керуються через data-атрибути в HTML:
- `data-spollers`, `data-tabs`, `data-showmore`, `data-popup`
- `data-da=".selector, 768"` — динамічний адаптив
- `data-watch` — спостерігач появи елемента
- `data-rating`, `data-quantity`, `data-fp` (fullpage)

## HTML

- Використовує `@@include('html/_header.htm',{})` синтаксис для HTML-паршалів
- Паршали: `_head.htm`, `_header.htm`, `_footer.htm`, `_js.htm`, `_popup.htm`, `_preloader.htm`, `_pagging.htm`
- `@img` — алиас шляху до `src/img/`, автоматично замінюється на `img/` при збірці

## Сніпети (snnipets.txt)

У проєкті є великий набір VS Code-сніпетів для HTML та SCSS. Найважливіші:
- `rating`, `spollers`, `tabs`, `showmore`, `swiper`, `fullpage` — структури компонентів
- `cnt` — обмежуючий контейнер
- `ibg`, `ibga` — зображення з object-fit
- `av` — `@include adaptiveValue()`
- `h hh` — `@media (any-hover: hover)`
- `md1`-`md4` — медіазапити за брейкпоїнтами

## Важливі зауваження

1. **Tailwind CSS** встановлено, але вимкнено. У `postcss.config.js` використовується `@tailwindcss/postcss`, а в SCSS імпорт закоментований.
2. **React** підтримується (JSX, babel/preset-react, React 18), але вимкнено в `app.js` (закоментовано).
3. **WebP** підтримується, але вимкнено в gulp-tasks (коментарі в `css.js` та `html.js`). Можна ввімкнути розкоментувавши.
4. **FTP-налаштування** порожні — треба заповнити в `config/gulp-settings.js`.
5. `gulp-prettier` встановлено, але не використовується в поточних задачах.
6. Немає тестів, лінтера або CI/CD.
