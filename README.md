# Plant Care Tracker

Веб-приложение для отслеживания состояния домашних растений и планирования ухода за ними.
Клиентское веб-приложение (React, TypeScript) и локальный REST API на Express для учёта растений, задач по уходу и базовой статистики. Данные API хранятся в JSON в каталоге `server/data/`; изображения растений принимаются через Multer.

---

## Скриншоты интерфейса

![Список растений](docs/screenshots/plants.png)

![Календарь задач](docs/screenshots/calendar.png)

![Профиль](docs/screenshots/profile.png)

---

## Что реализовано

Реализованы:
- карточки растений с информацией и фильтрацией
- календарь задач по уходу
- система задач (добавление, редактирование, удаление)
- профиль пользователя
- базовая статистика состояния растений (частично на мок-данных)
- взаимодействие с REST API

## Технологии

- **клиент:** React 18, TypeScript, Create React App, React Router, Axios, react-calendar, Chart.js / react-chartjs-2
- **сервер:** Node.js, Express, TypeScript (запуск через `ts-node`), CORS, Multer, хранение в JSON-файлах

## Локальный запуск

Одновременно необходимо запустить backend и frontend (порты 3001 и 3000 соответственно).

**Backend** — из каталога `server/`:

```bash
cd server
npm install
npm start
```

Опционально: `npm run dev` для перезапуска при изменениях (nodemon).

**Frontend** — из корня репозитория:

```bash
npm install
npm start
```

Переопределение базового URL API (PowerShell):

```powershell
$env:REACT_APP_API_URL="http://localhost:3001/api"; npm start
```

Для входа в приложение используются учётные записи из `server/data/users.json` (поля email и пароль).

## Структура репозитория

- `src/` — приложение React;
- `server/` — Express-сервер, схема данных и JSON-файлы в `server/data/`;
- `public/` — ресурсы, отдаваемые CRA без обработки.

## Примечание

Проект носит учебный характер; отдельные сценарии могут использовать упрощённую логику или демонстрационные данные.
