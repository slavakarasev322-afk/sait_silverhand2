SAMURAI ARCHIVE — ДНИ 5–8
===========================

СТРУКТУРА
---------
index.html             главная страница
styles/style.css       основные стили и CSS-переменные
styles/responsive.css  адаптивность планшета и телефона
scripts/script.js      меню, галерея, форма и активная навигация
assets/                место для локальных изображений, шрифтов и иконок

ЗАПУСК В VSCODIUM
-----------------
1. Распакуйте архив.
2. Откройте папку Samurai_Archive_Days_5-8 через File -> Open Folder.
3. Установите расширение Live Server.
4. Откройте index.html правой кнопкой и выберите Open with Live Server.

Без Live Server можно запустить локальный сервер командой:
python -m http.server 8000
Затем откройте http://localhost:8000

ПРОВЕРКА ПРОЕКТА
----------------
При установленном Node.js выполните в терминале:
npm run check
Команда проверит структуру, локальные подключения, уникальность id,
семантические разделы, ключевые CSS/JS-компоненты и синтаксис JavaScript.
Это дополнительная статическая проверка, а не замена официальных линтеров.
Подробный протокол: docs/QA_Дни_5-8.md

ВАЖНО
-----
- Фотографии и Google Fonts загружаются из интернета. Для них нужно соединение.
- Форма пока содержит YOUR_FORM_ID. Создайте форму на https://formspree.io/,
  скопируйте персональный endpoint и замените action в index.html.
  До этого реальная отправка сообщений не настроена.
- Не публикуйте секретные токены и приватные данные в GitHub.
- Это фан-проект; проверьте права на изображения перед публичным коммерческим использованием.

GIT: ПЕРВЫЙ КОММИТ УЖЕ СОЗДАН
-------------------------------
Локальный Git-репозиторий и первый коммит инициализации созданы.
Коммит: init: setup project structure
Ветка: main

Для просмотра истории выполните в терминале папки проекта:

git log --oneline

Для следующих этапов используйте отдельные коммиты:

После первого коммита можно фиксировать этапы отдельно:
git add index.html
git commit -m "feat: add semantic HTML structure"

git add styles/
git commit -m "feat: style desktop layout"

git add styles/responsive.css
git commit -m "feat: add responsive tablet and mobile styles"

git add scripts/script.js
git commit -m "feat: implement menu gallery and contact form"

ПОДКЛЮЧЕНИЕ GITHUB
------------------
1. Создайте новый публичный репозиторий на GitHub.
2. Скопируйте его HTTPS-адрес.
3. Выполните (подставив свой адрес):

git remote add origin https://github.com/ВАШ_ЛОГИН/ВАШ_РЕПОЗИТОРИЙ.git
git push -u origin main

Для последующих обновлений:
git add .
git commit -m "fix: improve navigation and validation"
git push

ВЕТКА ДЛЯ ГАЛЕРЕИ (дополнительное упражнение)
---------------------------------------------
git switch -c feature/gallery
# внесите изменения в галерею
git add scripts/script.js
git commit -m "feat: improve gallery controls"
git switch main
git merge feature/gallery

ПРОВЕРКА КОДА
-------------
Проверьте сайт вручную на ширине 1440, 1024, 768, 390 и 360 пикселей.
Проверьте клавиатурное управление, меню, галерею и поля формы.
Реальную отправку формы проверяйте только после подключения Formspree.

Для HTML можно использовать расширение HTMLHint, для CSS — Stylelint,
для JavaScript — ESLint. В этом статическом проекте npm-сборка не нужна.

ПРОВЕРКА КАЧЕСТВА КОДА
----------------------
В проект добавлены конфигурации HTMLHint, Stylelint и ESLint.
Перед первым запуском установите зависимости:

npm install

Затем выполните все проверки:

npm run check       — собственная структурная проверка проекта
npm run lint:html   — проверка HTML через HTMLHint
npm run lint:css    — проверка CSS через Stylelint
npm run lint:js     — проверка JavaScript через ESLint
npm run lint        — все три официальных линтера
npm run check:all   — структурная проверка и все линтеры

ПРИМЕЧАНИЕ: если зависимости ещё не установлены, команды линтеров
не запустятся. Для этого необходим доступ npm к реестру пакетов.
