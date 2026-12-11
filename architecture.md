# Архитектура курсовой работы

## Структура проекта
Проект реализован как монорепозиторий и состоит из двух независимых частей:
1. **`frontend`** — основное клиентское приложение (роли администратора и игрока).
2. **`ui-library`** — библиотека переиспользуемых презентационных компонентов.

## 1. Основное приложение (`frontend`)
**Назначение:** реализация пользовательского интерфейса, управление состоянием (через Context API), маршрутизация и бизнес-логика (проверка ответов, подсчет очков).

### Слои приложения:
1. **Слой представления (Pages):** Компоненты страниц (`LandingPage`, `RoleSelectPage`, `AdminHomePage`, `UserPlayPage` и т.д.). Они связывают компоненты библиотеки с логикой приложения.
2. **Слой состояния (Context):** `QuizContext.tsx` хранит глобальные данные (список викторин, рекорды, имя игрока).
3. **Сервисный слой (Service):** `quizService.ts` инкапсулирует работу с `localStorage`. Отвечает за загрузку, сохранение и валидацию данных.
4. **Модель данных (Types):** `types/index.ts` содержит строгие TypeScript-интерфейсы (`Quiz`, `Question`, `GameMode`, `ScoreRecord`).

### Модель данных:
*   **`Question`**: `{ id, type: 'multiple-choice' | 'free-text', text, options?, correctAnswer }`.
*   **`Quiz`**: `{ id, title, mode: 'multiple-choice' | 'free-text' | 'mixed', questions: Question[] }`.
*   **`ScoreRecord`**: `{ id, player, quizTitle, score, date }`.

### Обработка состояний (Empty / Error)
*   **Empty (Пусто):** Компоненты страниц (например, `UserHomePage`) проверяют длину массива `quizzes` и, если он пуст, отображают заглушку «Викторин пока нет».
*   **Error (Ошибка):** В `quizService` все операции чтения обернуты в `try...catch`. Если данные в LocalStorage повреждены, сервис логирует ошибку, очищает хранилище и возвращает пустой массив (предотвращая падение приложения).

## Структура папок (`frontend`):
```text
frontend/
├── src/
│   ├── context/
│   │   └── QuizContext.tsx      # Глобальное состояние
│   ├── services/
│   │   └── quizService.ts       # Сервисный слой (работа с LocalStorage)
│   ├── components/
│   │   └── Layout.tsx 
│   ├── pages/
│   │   ├── LandingPage.tsx      # Стартовая страница
│   │   ├── RoleSelectPage.tsx   # Вход (Игрок/Админ)
│   │   ├── HowToPlayPage.tsx    # Инструкция
│   │   ├── AdminHomePage.tsx    # Список викторин админа
│   │   ├── AdminEditPage.tsx    # Редактор викторины
│   │   ├── UserHomePage.tsx     # Выбор викторины игроком
│   │   ├── UserPlayPage.tsx     # Прохождение викторины
│   │   └── RecordsPage.tsx      # Таблица рекордов
│   ├── types/
│   │   └── index.ts             # Типы доменной области
│   ├── App.tsx                  # Роутинг
│   └── main.tsx
├── package.json
├── tsconfig.json
├── vite.config.ts
├── eslint.config.js
└── jest.config.ts
```

### Структура роутинга (frontend):
Маршрутизация реализована через react-router-dom v7.

- **/** — LandingPage (стартовая страница).
- **/how-to-play** — Инструкция.
- **/login** — Выбор роли (RoleSelectPage).
- **/admin** — Панель администратора (список викторин).
- **/admin/edit** — Создание новой викторины.
- **/admin/edit/:id** — Редактирование викторины по ID (маршрут с параметром).
- **/user** — Список викторин для игрока (с фильтрацией по режимам).
- **/user/play/:id** — Прохождение конкретной викторины (маршрут с параметром).
- **/records** — Таблица рекордов.
- **"*"** — Страница 404.

## 2. Библиотека общих компонентов (ui-library)
**Назначение:** Переиспользуемые, «глупые» (презентационные) компоненты, не зависящие от бизнес-логики и react-router-dom. Они принимают данные через пропсы и вызывают колбэки (onClick, onAnswer).

### Список компонентов (ui-library):
**Button** — базовая кнопка с вариантами стилизации (primary, secondary, danger).
**Input** — текстовое поле.
**Modal** — всплывающее окно для подтверждения удаления.
**QuestionCard** — карточка вопроса. Отображает текст вопроса, варианты ответов или поле ввода. Принимает колбэк onAnswer(isCorrect).
**Scoreboard** — таблица рекордов. Отображает список игроков, сортирует по очкам, имеет встроенный фильтр по названию викторины.

### Структура папок (ui-library):
```text
ui-library/
├── src/
│   ├── Button/
│   │   └── Button.tsx
│   ├── Input/
│   │   └── Input.tsx
│   ├── Modal/
│   │   └── Modal.tsx
│   ├── QuestionCard/
│   │   └── QuestionCard.tsx
│   ├── Scoreboard/
│   │   └── Scoreboard.tsx
│   ├── types.ts
│   ├── setupTests.ts
│   └── index.ts
├── package.json
├── tsconfig.json
├── vite.config.ts
├── eslint.config.js
└── jest.config.ts
```

## Список используемых библиотек
- **react** (v19.3.1) — UI-библиотека.
- **react-dom** (v19.3.1) — для работы с DOM.
- **react-router-dom** (v7.18.7) — для маршрутизации.
- **vite** (v7.3.8) — сборщик проекта.
- **typescript** (v5.9.3) — типизация.
- **eslint** (v9.39.5) — линтинг.
- **jest** (v30.5.2) — тестирование.
- **@types/jest** (v30.0.0) — типы для Jest.

### Использование библиотеки компонентов
Библиотека подключается к приложению как локальная зависимость через npm workspaces ("ui-library": "file:../ui-library").
Компоненты импортируются стандартным образом:
```tsx
import { Button, QuestionCard, Scoreboard, Layout } from 'ui-library'
```

Для корректной работы TypeScript и Vite настроены paths в tsconfig.json и alias в vite.config.ts, указывающие на исходный код библиотеки.