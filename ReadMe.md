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

Концерты
GET /concerts - получить все концерты
GET /concerts/:id - получить концерт по ID
POST /concerts - создать новый концерт
PUT /concerts/:id - полностью обновить концерт
PATCH /concerts/:id - частично обновить концерт
DELETE /concerts/:id - удалить концерт
GET /artists - получить всех артистов
GET /artists/:id - получить артиста по ID
POST /artists - создать нового артиста
PUT /artists/:id - полностью обновить артиста
PATCH /artists/:id - частично обновить артиста
DELETE /artists/:id - удалить артиста
concerts.json - данные концертов
artists.json - данные артистов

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

Концерты(.json)
title (string) - название концерта
artist (string) - артист
date (date) - дата концерта
venue (string) - место проведения
capacity (number) - вместимость
isSoldOut (boolean) - продан ли
ticketPrice (number) - цена билета
genre (string) - жанр
Артисты(.json)
name (string) - имя артиста
genre (string) - жанр
yearsActive (number) - годы активности
isActive (boolean) - активен ли
albums (array) - альбомы
formedDate (date) - дата основания
members (number) - количество участников