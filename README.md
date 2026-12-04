# Android AI Lab

Україномовний практикум зі створення Android-застосунку за допомогою ШІ. У 18 розділах студенти створюють офлайн-застосунок «Мої справи», тестують його, готують APK/AAB та проходять шлях публікації. Матеріали розраховані на людей, які вже користуються GitHub і Google AI Studio та вперше відкривають Android Studio. Для вправ із Git достатньо її графічного інтерфейсу.

[Відкрити Android AI Lab](https://sunmeat.github.io/ai_android/) · [Windows AI Lab](https://sunmeat.github.io/ai_windows/) · [Firebase AI Lab](https://sunmeat.github.io/ai_android/firebase/)

## Локальний запуск

Відкрийте `index.html` у браузері або запустіть локальний статичний сервер із кореня репозиторію.

```sh
python3 -m http.server 4173
```

Відкрийте [http://localhost:4173/](http://localhost:4173/). HTTP на localhost або HTTPS дає браузеру доступ до Clipboard API. Якщо копіювання обмежене браузером, кнопка виділяє текст для ручного копіювання.

## Файли

- `index.html` містить уроки, джерела й додаткові матеріали. Його можна читати без JavaScript.
- `assets/styles.css` містить теми, адаптивну верстку та стилі фокусу.
- `assets/app.js` забезпечує пошук, навігацію, тему, прогрес, чекліст, копіювання та вибір маршруту.
- `assets/favicon.svg`, `assets/phone.svg` і п’ять навчальних SVG у `assets/` є власними схематичними ілюстраціями.
- `firebase/` — окрема лабораторія Firebase і Vercel, яку публікує той самий GitHub Pages workflow із гілки `main`.
- `.nojekyll` вмикає обслуговування статичних файлів GitHub Pages без Jekyll.

Сайт не має залежностей, етапу компіляції чи бекенду. Тема й позначки зберігаються у браузері. Зовнішні сервіси використовуються тільки за посиланнями для проходження відповідних вправ.

## GitHub Pages

Репозиторій → **Settings → Pages → Build and deployment → Source → Deploy from a branch**. Виберіть **main → /(root) → Save**. Статус перевіряйте в **Actions → pages build and deployment**. [Документація GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

Змінні правила в уроках перевірено станом на 4 грудня 2026 року. Посилання на офіційні джерела розміщено біля відповідних інструкцій.
