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
