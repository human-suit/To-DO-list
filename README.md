# Задачи

Небольшой список задач в браузере. Задачи можно добавлять, отмечать выполненными, фильтровать и удалять. Список и статус выполнения сохраняются в `localStorage` и остаются после перезагрузки страницы.

Проект сделан как самостоятельное приложение по мотивам админки [human-suit/mockServer](https://github.com/human-suit/mockServer): Vite, React и TypeScript, список с созданием и удалением, подтверждение удаления и строгая типизация. Сервер, база данных и лишние клиентские библиотеки здесь не нужны — для списка задач достаточно браузера.

## Технологии

- React 19
- TypeScript
- Vite
- CSS Modules

## Требования

- Node.js 22 или новее
- npm

## Локальный запуск

```bash
npm install
npm run dev
```

Сайт откроется по адресу из терминала, обычно `http://localhost:5173`.

## Production-сборка

```bash
npm run build
npm run preview
```

`npm run build` проверяет типы и собирает статику в папку `dist`. `npm run preview` поднимает эту сборку локально.

Проверка линтером:

```bash
npm run lint
```

## Публикация

Сборка статическая. `base` в `vite.config.ts` равен `./`, поэтому пути к файлам относительные и подходят для GitHub Pages, Netlify и Render без имени репозитория.

### GitHub Pages

1. Залейте проект в GitHub-репозиторий.
2. В репозитории откройте **Settings → Pages**.
3. В разделе **Build and deployment** выберите **Source: GitHub Actions**.
4. Запушьте ветку `main` или `master`.

Файл `.github/workflows/deploy.yml` сам соберёт проект и опубликует папку `dist`. Сайт будет доступен по адресу `https://<user>.github.io/<repo>/`.

### Netlify

1. Импортируйте репозиторий на [Netlify](https://www.netlify.com/).
2. Настройки уже лежат в `netlify.toml`:
   - команда сборки: `npm run build`
   - папка публикации: `dist`
3. Запустите деплой. Можно и вручную: собрать проект и перетащить папку `dist` в Netlify Drop.

### Render

1. На [Render](https://render.com/) создайте **Static Site**.
2. Укажите:
   - **Build Command:** `npm ci && npm run build`
   - **Publish Directory:** `dist`
3. Либо подключите репозиторий с файлом `render.yaml` — в нём те же настройки.

## Что хранится в браузере

Ключ `localStorage`: `demka.todos`.

В нём лежат текст задачи, признак выполнения и время создания. Удалённые задачи в хранилище не возвращаются. Данные не отправляются на сервер.
