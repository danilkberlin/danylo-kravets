# Portfolio — Danylo Kravets

Персональное портфолио backend-разработчика. Чистые **HTML + CSS + JavaScript**, без сборки,
без зависимостей, без фреймворков. Открывается как есть и деплоится на GitHub Pages.

---

## Что внутри

| Возможность | Реализация |
|---|---|
| SPA без перезагрузки | собственный hash-роутер (`js/router.js`) |
| Маршруты | `#/` · `#/about` · `#/projects` · `#/project/:id` · `#/contact` · 404 |
| Тема light / dark | переключатель + `localStorage` + учёт системной настройки |
| Два языка DE / EN | словарь `js/i18n.js`, автоопределение по языку браузера |
| Фильтр проектов | фильтрация по тегам, пустое состояние |
| Детали проекта | модалка, привязанная к маршруту `#/project/:id` (ссылкой можно делиться) |
| Форма связи | валидация на JS + отправка через Web3Forms |
| Анимации | fade-up по `IntersectionObserver`, hover, sticky header с blur |
| Доступность | skip-link, `aria-*`, фокус в модалке, закрытие по `Esc`, `prefers-reduced-motion` |

---

## Структура

```
.
├── index.html          каркас: header, main (рендерится из JS), footer, modal root
├── .nojekyll           чтобы GitHub Pages отдавал файлы как есть
├── css/
│   └── style.css       дизайн-токены (light/dark), layout, компоненты, адаптив
├── js/
│   ├── data.js         ← ВСЁ ТВОЁ СОДЕРЖИМОЕ (ссылки, стек, опыт, проекты)
│   ├── i18n.js         ← ВСЕ ТЕКСТЫ на DE и EN
│   ├── router.js       hash-роутер
│   └── app.js          рендер страниц, тема, язык, фильтр, модалка, форма
├── img/
│   ├── portrait.jpg/.webp   портрет в hero-карточке (760×950)
│   ├── about.jpg/.webp      фото с хакатона на странице About (1200×800)
│   ├── og-image.jpg         превью для соцсетей (1200×630)
│   └── source/              ИСХОДНИКИ — сайтом не используются, можно удалить
└── assets/             сюда положи cv.pdf
```

Правило простое: **цифры, названия и ссылки → `data.js`; любой текст → `i18n.js`.**
Трогать `index.html` и `app.js` для наполнения контентом не нужно.

---

## Стаж: живой счётчик

У каждой позиции в `js/data.js → experience` три поля с датами:

```js
start:    '2024-09-01',   // ISO. Даёт и подпись "09.2024", и счётчик
end:      null,           // null — должность ещё идёт
freezeAt: '2027-07-01',   // день, когда счётчик замирает навсегда
```

Как это работает:

- **пока сегодня < `freezeAt`** — в периоде стоит «— Heute / Present», а под ним
  пилюля с пульсирующей точкой: `2 Jahre 2 Monate · 793 Tage`. Число пересчитывается
  при каждом открытии страницы.
- **начиная с `freezeAt`** — счётчик останавливается на `1033 Tage` и больше
  никогда не меняется, а период превращается в `09.2024 — 07.2027`.

Даты считаются в UTC, поэтому переход на летнее время не сдвигает счёт на день.
Если `freezeAt` не нужен (должность без заранее известного конца) — просто убери поле.

### Что происходит после `freezeAt`

Запись перестаёт быть актуальной, поэтому она **заблюривается**, а поверх неё
появляется плашка:

```
                  ⏱
    Diese Angaben werden nicht mehr aktualisiert
  Der Eintrag war gültig bis 01.07.2027 und wurde
            seitdem nicht aktualisiert.

            [ Trotzdem ansehen ]
```

Кнопка снимает блюр, текст на ней меняется на «Wieder unkenntlich machen» —
можно вернуть обратно. Пока блок размыт, он скрыт и от скринридеров
(`aria-hidden`), после раскрытия — снова доступен.

Тексты плашки: `js/i18n.js → stale` (en и de). `{date}` подставляется автоматически.

### Как посмотреть, как это будет выглядеть

Не меняя системное время, добавь к адресу параметр `?today=`:

```
http://localhost:8000/?today=2027-08-01#/about   ← заблюрено, счётчик замер на 1033
http://localhost:8000/?today=2027-06-30#/about   ← ещё идёт, 1032 дня
http://localhost:8000/#/about                    ← реальная дата
```

Параметр влияет только на отображение и ничего не ломает — можно оставить в проде.

### Как добавить должность после Ausbildung

1. В `js/data.js → experience` раскомментируй заготовку `tk-backend` (она уже там лежит)
   и поправь `role`, `start`, `stack`.
2. В `js/i18n.js` добавь блок с тем же `id` в **оба** словаря — `en.experience` и `de.experience`:

```js
'tk-backend': {
  location: 'Berlin, Deutschland',
  context: '',                       // необязательно
  bullets: [
    { label: 'Projekt Simplicity', text: '…' }
  ]
}
```

Сортировать не нужно — записи сами выстраиваются от новой к старой по `start`.
`bullets` принимает и простые строки, и объекты `{ label, text }` (label выводится жирным).

---

## Фотографии

| Файл | Где используется | Откуда |
|---|---|---|
| `img/portrait.*` | hero-карточка на главной | `Danylo - 1.jpg` — студийный портрет |
| `img/about.*` | страница About, рядом с текстом | `Hackout25-2.jpg` — кадр с хакатона, подрезан на тебя |
| `img/og-image.jpg` | превью ссылки в Telegram / LinkedIn / Slack | из того же кадра с хакатона |

`IMG_3338.HEIC` **не используется**: формат HEIC браузеры не открывают, плюс
на кадре очки и витрина магазина на фоне — для портфолио не подходит. Файл лежит в `img/source/`.

Что сделано с картинками:
- 23 МБ исходников → **452 КБ** веб-версий
- каждая картинка отдаётся в двух форматах: `<picture>` c **WebP** и запасным **JPEG**
- проставлены `width`/`height` — страница не прыгает при загрузке
- портрет грузится с `fetchpriority="high"`, фото на About — `loading="lazy"`
- если файл картинки пропадёт, в hero вместо битой иконки покажутся инициалы **DK**

Хочешь заменить фото — положи новое под тем же именем, или поправь пути в
`js/data.js → profile.photos`. Размеры там же (`w`/`h`) — их нужно обновить под новое фото.

Папку `img/source/` можно удалить или добавить в `.gitignore`: на сайте она не нужна
и занимает 23 МБ в репозитории.

---

## TODO — что осталось заполнить

Всё перечисленное сейчас помечено в интерфейсе бейджем **Placeholder**, а в коде — комментарием `// TODO`.

### 0. og:image — `index.html`
- [ ] после деплоя заменить `content="img/og-image.jpg"` на полный URL
      (`https://<username>.github.io/<repo>/img/og-image.jpg`) — относительные пути
      большинство соцсетей игнорирует. В файле есть комментарий-напоминание.

### 1. Ссылки и контакты — `js/data.js` → `profile.links`
- [x] `email` — danilkravets19@gmail.com
- [x] `github` — https://github.com/danilkberlin
- [x] `linkedin` — https://www.linkedin.com/in/danylo-kravets-b29233380
- [x] `telegram` — https://t.me/danilkravets
- [ ] `cv` — положи файл в `assets/cv.pdf` (пока файла нет, кнопка «Download CV» вернёт 404)

### 2. Форма обратной связи — `js/data.js` → `profile.web3formsKey`
1. Зайди на <https://web3forms.com>, укажи свою почту, получи **Access Key** (бесплатно, без регистрации).
2. Вставь его вместо `'YOUR_ACCESS_KEY'`.

Пока ключ не вставлен, форма **не притворяется отправленной** — она честно показывает
сообщение «добавь ключ» и пишет предупреждение в консоль.

### 3. Опыт работы — ✅ заполнено
Turbine Kreuzberg, Trainee Software Development · Backend, с 09.2024, Ausbildung до 01.07.2027.
Шесть пунктов по годам обучения + стек из 10 технологий, на EN и DE.
Как добавить следующую должность — см. раздел «Стаж» ниже.

### 4. Проекты — `js/data.js` → `projects` + `js/i18n.js` → `projects.items`
Для каждого из трёх проектов:
- [ ] `title`, `summary`, `role`, `details` (в `i18n.js`, на EN и DE)
- [ ] `tech` — массив технологий
- [ ] `links.repo` / `links.demo` (пустая строка = кнопка не показывается)
- [ ] `tags` — для фильтра; список доступных тегов задаётся в `projectTags` и подписывается в `i18n.js → tags`
- [ ] `placeholder: false`

Добавить четвёртый проект = добавить объект в `projects` и блок с тем же `id` в `i18n.js`.

### 5. Образование — `js/data.js` → `education` + `js/i18n.js` → `education.edu-1`
- [ ] `school`, `degree`, `years`
- [ ] если показывать не нужно — просто сделай `education: []`, секция исчезнет сама

---

## Что уже заполнено твоими данными

- Имя, роль, Берлин, формат работы (remote / office)
- О себе — три твоих тезиса
- Стек: PHP, Java, Python · Laravel, Filament, Spryker · MySQL, PostgreSQL, SQLite, Redis ·
  AWS, Docker, Kubernetes, Jenkins, CI/CD, New Relic, RabbitMQ · MVC, DDD, SOLID, Design Patterns ·
  Git, REST API, Unit / Functional / E2E тесты
- Опыт: Turbine Kreuzberg, Trainee Software Development · Backend, с 09.2024,
  Ausbildung до 01.07.2027, живой счётчик стажа, проект Simplicity
- Языки: украинский и русский — родные, немецкий B2, английский A2
- Фотографии: портрет в hero, кадр с хакатона на About, og-превью
- Контакты: email, GitHub, LinkedIn, Telegram

Грейд (Junior/Middle/Senior) нигде не указан — ты его не определил, и выдумывать его я не стал.
Если захочешь добавить — это `hero.role` в `i18n.js`.

---

## Локальный запуск

Файл можно открыть двойным кликом, но для корректной работы лучше поднять статический сервер:

```bash
python3 -m http.server 8000
# → http://localhost:8000
```

---

## Деплой на GitHub Pages

```bash
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/<username>/<repo>.git
git push -u origin main
```

Дальше: **Settings → Pages → Source: Deploy from a branch → Branch: `main` / `root` → Save.**

Через минуту сайт будет на `https://<username>.github.io/<repo>/`.

Файл `.nojekyll` уже лежит в корне — он отключает обработку Jekyll.
Hash-роутинг (`#/about`) работает на Pages без каких-либо правил редиректа,
поэтому прямые ссылки и F5 на любой странице не ломаются.

---

## Поддержка браузеров

Актуальные Chrome, Firefox, Safari и Edge. Используются `IntersectionObserver`,
`backdrop-filter`, CSS-переменные и `color-mix()`. При отключённых анимациях
(`prefers-reduced-motion`) переходы выключаются автоматически.
