L9-10 Framework
Запуск
npm install
npm start

Структура

- Framework.js - ядро фреймворка
- app.js - приложение с маршрутами
- combine-functions.js - утилиты и рандомайзер
- laboratories.json - данные лабораторий
- experiments.json - данные экспериментов

Маршруты

Лаборатория
GET /laboratories
GET /laboratories/:id
POST /laboratories
PUT /laboratories/:id
PATCH /laboratories/:id
DELETE /laboratories/:id

GET /experiments
GET /experiments/:id
POST /experiments
PUT /experiments/:id
PATCH /experiments/:id
DELETE /experiments/:id

типы данные

Лаборатория (laboratories.json)
- name (string)
- department (string)
- capacity (number)
- isAvailable (boolean)
- equipment (array)
- lastMaintenance (date)
- location (string)

Эксперименты (experiments.json)
- title (string)
- researcher (string)
- durationMonths (number)
- isCompleted (boolean)
- samples (array)
- startDate (date)
- budget (number)

Философы
name (string) - имя философа
school (string) - философская школа
yearsActive (number) - годы активности
isAncient (boolean) - древний философ
works (array) - произведения
birthDate (date) - дата рождения
influence (number) - уровень влияния
Философия
GET /philosophers - получить всех философов
GET /philosophers/:id - получить философа по ID
POST /philosophers - создать нового философа
PUT /philosophers/:id - полностью обновить философа
PATCH /philosophers/:id - частично обновить философа
DELETE /philosophers/:id - удалить философа
GET /books - получить все книги
GET /books/:id - получить книгу по ID
POST /books - создать новую книгу
PUT /books/:id - полностью обновить книгу
PATCH /books/:id - частично обновить книгу
DELETE /books/:id - удалить книгу

Философы
name (string) - имя философа
school (string) - философская школа
yearsActive (number) - годы активности
isAncient (boolean) - древний философ
works (array) - произведения
birthDate (date) - дата рождения
influence (number) - уровень влияния

Книги
title (string) - название книги
author (string) - автор
year (number) - год издания
isTranslated (boolean) - переведена ли
themes (array) - темы
publicationDate (date) - дата публикации
pages (number) - количество страниц