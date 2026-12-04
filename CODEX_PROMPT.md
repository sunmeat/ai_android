# Android AI Lab — завдання для Codex

Працюй у репозиторії https://github.com/sunmeat/ai_android. Не обмежуйся планом: реалізуй готовий навчальний мінісайт українською мовою, перевір його та внеси зміни в main (якщо доступ дозволяє). Цільова адреса GitHub Pages: https://sunmeat.github.io/ai_android/. Якщо вже існує прототип, покращуй його, не втрачаючи зміст.

## Аудиторія та педагогіка
Студенти не знають Java, Kotlin, Gradle, Git або Android SDK, але вміють писати промпти в ChatGPT, Claude, Gemini та користуватися Google AI Studio. Навчання від нуля, без вимоги писати код самостійно. Українська мова; англійські назви кнопок та меню залишай поруч з українськими поясненнями. Для кожної операції поясни навіщо вона, де натиснути, що побачити, як перевірити успіх і що робити у разі помилки. Проведи студента через один наскрізний приклад «Мої справи» (Kotlin, Compose, локальні дані, Material 3, без платних API), а потім покажи факультативне додавання функцій ШІ.

## Зміст: 18 розділів
1. Що таке Android-застосунок, APK, AAB, нативний vs веб, застосунок створений ШІ vs застосунок з ШІ. Вибір маленької ідеї, інструменти, витрати.
2. Android Studio Stable: офіційне завантаження, Windows/macOS/Linux, системні вимоги, Setup Wizard, SDK Manager, Platform Tools, Gradle JDK, Git. Не вимагай окремої Java без причини.
3. Google AI Studio Build: Android, не Web; промпт для Kotlin + Compose, preview, ітерації, обмеження хмарного емулятора; якщо Android-режим недоступний, альтернативний сценарій через агента в локальному репозиторії.
4. ZIP-експорт AI Studio, розпакування, відкриття кореня Gradle-проєкту в Studio, Sync. Створення GitHub-репозиторію, .gitignore, Commit, Push, Clone Repository / Get from VCS. Не вигадуй прямий Android GitHub sync: перевір актуальну Android-специфічну документацію. Web-функції не прирівнювати до Android.
5. Фізичний Android: номер збірки, параметри розробника, USB debugging, кабель передачі даних, RSA, драйвер Windows, adb devices, Run, wireless debugging, AI Studio Install on Device якщо підтримується.
6. Емулятор для щасливих власників iPhone: Device Manager, Pixel, образ Android, Google APIs/Google Play, віртуалізація, запуск. APK на iPhone не працює. Хмарний емулятор як альтернатива слабкому ПК.
7. Правки через AI Studio: новий ZIP в окрему папку, Commit перед змінами, порівняння та перенесення файлів без перезапису .git/секретів/ключів; Sync, Run, Commit, Push. Окремо Git Pull, якщо агент змінив GitHub; конфлікти та відкат. Не плутати ZIP і Pull.
8. Діагностика: Build vs Logcat, FATAL EXCEPTION, Caused by, package:mine is:crash, кроки відтворення, промпт для мінімального виправлення, приховування секретів. Таблиця типових помилок.
9. Тестування: ручні тест-кейси, темна тема, поворот, планшет, офлайн, доступність, відмова в дозволі, перезапуск, release build.
10. Функції ШІ: Firebase AI Logic + App Check або власний сервер, інтеграція Gemini, квоти, витрати, ліміти, обробка помилок; секретні ключі ніколи не вбудовувати в APK або GitHub.
11. Безпека і приватність: Manifest, дозволи, SDK, мережеві запити, privacy policy, видалення акаунта, політика AI-generated content та механізм скарг, якщо застосовно. Не вигадуй відповіді декларацій.
12. Підготовка застосунку: applicationId, minSdk, targetSdk, versionName, versionCode, adaptive icon, скриншоти, feature graphic, назва та описи.
13. Release APK/AAB: Build > Generate Signed App Bundle or APK, keystore, alias, пароль, резервна копія, release, шлях до файлів, Play App Signing, upload key vs app signing key. Не комітити ключі. Поясни сумісність підпису для оновлень. APK встановлюється, AAB завантажується до Play.
14. Публікація поза Play: GitHub Releases покроково; itch.io, F-Droid, IzzyOnDroid, альтернативні магазини за актуальними правилами, прямий APK. Порівняй вимоги, оплату, модерацію. Без вимкнення Play Protect. Android developer verification: 30.09.2026 перші 4 країни, 19.11.2026 оголошено збільшення limited distribution до 50 авторизованих пристроїв, без оплати; перевір графік розширення у 2027.
15. Play Console: Personal vs Organization, одноразові $25, ідентифікація, контакти, перевірка реального Android для відповідних нових personal accounts, D-U-N-S для організацій, Create app, Free/Paid, публічні відомості.
16. Усі декларації й Store listing: App access, Ads, Content rating IARC, Target audience, Data safety, privacy policy, account deletion, Advertising ID, foreground service, health/finance/news/government та інші умовні форми. Дай приклад офлайн-застосунку та окремий AI/Firebase-приклад; відповіді тільки після аудиту фактичного коду. Назва 30, короткий опис 80, довгий 4000 символів; іконка 512×512, feature graphic 1024×500; актуальні вимоги скриншотів. Target API 36 для мобільних нових застосунків і оновлень станом на 04.12.2026, перевір винятки.
17. Тестові канали Internal, Closed, Open, Production; для personal accounts після 13.11.2023 — мінімум 12 тестерів opted in безперервно 14 днів, реальне тестування, заявка на production access, модерація, pre-launch report, країни, rollout, статуси. AI Studio internal testing не замінює production.
18. Оновлення після релізу: versionCode++, той самий applicationId та сумісний підпис, тестування поверх старої версії, Android vitals, поетапний rollout оновлення, release notes, виправлення й оновлення декларацій.

## Додаткові матеріали
Глосарій мінімум 30 термінів; FAQ мінімум 20 питань; чекліст релізу; 15 ідей застосунків різної складності; банк мінімум 30 готових українських промптів (створення, зміни, діагностика, перевірка, аудит, публікація). Шаблон privacy policy з явно позначеними полями, не універсальна юридична гарантія. Інтерактивний помічник вибору маршруту (Android/iPhone, локальна/хмарна збірка, APK/Play). Таблиця витрат, окремо реєстраційний внесок і необов'язкові API/хостинг. Групове тестування студентів без фіктивних відгуків.

## Дизайн та технічні вимоги
Сучасний навчальний інтерфейс, Android-inspired, не копія Google. Адаптивність 320–1920px, світла/темна теми, бічний зміст на desktop, мобільне меню, пошук по всьому тексту, прогрес у localStorage, чеклісти, кнопки копіювання промптів, прямі URL з anchors, доступність клавіатури, видимий focus, prefers-reduced-motion. Власні SVG-схеми для маршруту, ZIP/Git, Logcat, підпису, Play Console. Не вигадуй скриншоти інтерфейсів; використовуй тільки перевірені офіційні зображення з дозволеним використанням або чесно позначені схематичні ілюстрації. Сторінки мають працювати без авторизації, зовнішніх API, платних сервісів і бекенду. Базовий HTML/CSS/JS або Vite з base '/ai_android/' та GitHub Pages workflow. Не використовуй абсолютні локальні шляхи. SEO, favicon, README, .nojekyll для статичного варіанта.

## Джерела та актуальність
Перевір стан на 04.12.2026, не вгадуй. Використовуй:
- https://ai.google.dev/gemini-api/docs/aistudio-build-mode
- https://developer.android.com/studio
- https://developer.android.com/studio/run/device
- https://developer.android.com/studio/run/managing-avds
- https://developer.android.com/studio/debug/logcat
- https://developer.android.com/studio/publish/app-signing
- https://firebase.google.com/docs/ai-logic
- https://developer.android.com/developer-verification
- https://developer.android.com/blog/posts/android-developer-verification-2027
- https://support.google.com/googleplay/android-developer/answer/6112435
- https://support.google.com/googleplay/android-developer/answer/14151465
- https://support.google.com/googleplay/android-developer/answer/11926878
- https://support.google.com/googleplay/android-developer/answer/10787469
- https://support.google.com/googleplay/android-developer/answer/9859455
- https://support.google.com/googleplay/android-developer/answer/13985936
- https://docs.github.com/en/pages
Знайди новіші офіційні Android-специфічні джерела за потреби. Біля змінних правил вкажи дату перевірки, джерело, винятки.

## Приймання
Перевір усі 18 розділів і повноту інструкцій від початку до релізу, українську мову, відсутність плейсхолдерів, пошук, теми, прогрес після перезавантаження, копіювання, мобільну ширину, прямі посилання, доступність, console errors, збірку. За наявності Playwright зроби smoke tests. Виправ дефекти. Опублікуй main, налаштуй GitHub Pages якщо є права та можливість; інакше дай точний шлях Settings > Pages і не стверджуй, що сайт уже доступний. Поверни URL, список файлів, фактичний стан деплою, результати тестів і відомі обмеження.