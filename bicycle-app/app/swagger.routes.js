/**
 * @swagger
 * tags:
 *   - name: Clients
 *     description: Клиенты
 *   - name: Stations
 *     description: Пункты проката
 *   - name: Bicycles
 *     description: Велосипеды
 *   - name: Tariffs
 *     description: Версии тарифов
 *   - name: Rentals
 *     description: Прокаты велосипедов
 *   - name: RentalBicycles
 *     description: Велосипеды в прокате
 * components:
 *   schemas:
 *     Client:
 *       type: object
 *       properties:
 *         client_id: { type: integer, example: 1 }
 *         full_name: { type: string, example: Иван Петров }
 *         phone: { type: string, example: '+70000000000' }
 *         registered_at: { type: string, format: date-time }
 *     Station:
 *       type: object
 *       properties:
 *         station_id: { type: integer, example: 1 }
 *         station_name: { type: string, example: Центральный пункт проката }
 *         address: { type: string, example: 'ул. Центральная, 10' }
 *         opening_hours: { type: string, example: '09:00-21:00' }
 *         phone: { type: string, example: '+70000000000' }
 *     Bicycle:
 *       type: object
 *       properties:
 *         bicycle_id: { type: integer, example: 1 }
 *         inventory_no: { type: string, example: B-001 }
 *         model: { type: string, example: 'Stels Navigator 500' }
 *         bicycle_type: { type: string, example: Горный }
 *         bicycle_status: { type: string, example: AVAILABLE }
 *         station_id: { type: integer, example: 1 }
 *     TariffVersion:
 *       type: object
 *       properties:
 *         tariff_version_id: { type: integer, example: 1 }
 *         tariff_code: { type: string, example: STANDARD }
 *         valid_from: { type: string, format: date-time }
 *         valid_to: { type: string, format: date-time, nullable: true }
 *         hourly_rate: { type: number, example: 150 }
 *     Rental:
 *       type: object
 *       properties:
 *         rental_id: { type: integer, example: 1 }
 *         client_id: { type: integer, example: 1 }
 *         tariff_version_id: { type: integer, example: 1 }
 *         pickup_station_id: { type: integer, example: 1 }
 *         return_station_id: { type: integer, nullable: true, example: 1 }
 *         started_at: { type: string, format: date-time }
 *         planned_end_at: { type: string, format: date-time }
 *         returned_at: { type: string, format: date-time, nullable: true }
 *         rental_status: { type: string, example: CLOSED }
 *         total_amount: { type: number, nullable: true, example: 300 }
 *         paid_at: { type: string, format: date-time, nullable: true }
 *         payment_method: { type: string, nullable: true, example: CARD }
 *     RentalBicycle:
 *       type: object
 *       properties:
 *         rental_id: { type: integer, example: 1 }
 *         bicycle_id: { type: integer, example: 1 }
 *         return_condition: { type: string, nullable: true, example: Исправен }
 *   responses:
 *     ServerError:
 *       description: Ошибка сервера
 *       content:
 *         application/json:
 *           schema: { type: object }
 *
 * /api/clients:
 *   post:
 *     tags: [Clients]
 *     summary: Создать клиента
 *     requestBody:
 *       required: true
 *       content:
 *         application/json: { schema: { $ref: '#/components/schemas/Client' } }
 *     responses: { '200': { description: Клиент создан }, '500': { $ref: '#/components/responses/ServerError' } }
 *   get:
 *     tags: [Clients]
 *     summary: Получить всех клиентов
 *     responses: { '200': { description: Список клиентов } }
 *   delete:
 *     tags: [Clients]
 *     summary: Удалить всех клиентов
 *     responses: { '200': { description: Клиенты удалены } }
 * /api/clients/{id}:
 *   get:
 *     tags: [Clients]
 *     summary: Получить клиента по идентификатору
 *     parameters: [{ name: id, in: path, required: true, schema: { type: integer } }]
 *     responses: { '200': { description: Клиент найден }, '404': { description: Клиент не найден } }
 *   put:
 *     tags: [Clients]
 *     summary: Обновить клиента
 *     parameters: [{ name: id, in: path, required: true, schema: { type: integer } }]
 *     requestBody: { required: true, content: { application/json: { schema: { $ref: '#/components/schemas/Client' } } } }
 *     responses: { '200': { description: Клиент обновлён } }
 *   delete:
 *     tags: [Clients]
 *     summary: Удалить клиента
 *     parameters: [{ name: id, in: path, required: true, schema: { type: integer } }]
 *     responses: { '200': { description: Клиент удалён } }
 * /api/clients/{id}/bicycles:
 *   get:
 *     tags: [Clients]
 *     summary: Получить велосипеды клиента
 *     parameters: [{ name: id, in: path, required: true, schema: { type: integer } }]
 *     responses: { '200': { description: Велосипеды клиента } }
 *
 * /api/stations:
 *   post:
 *     tags: [Stations]
 *     summary: Создать пункт проката
 *     requestBody: { required: true, content: { application/json: { schema: { $ref: '#/components/schemas/Station' } } } }
 *     responses: { '200': { description: Пункт проката создан } }
 *   get:
 *     tags: [Stations]
 *     summary: Получить все пункты проката
 *     responses: { '200': { description: Список пунктов проката } }
 *   delete:
 *     tags: [Stations]
 *     summary: Удалить все пункты проката
 *     responses: { '200': { description: Пункты проката удалены } }
 * /api/stations/{id}:
 *   get:
 *     tags: [Stations]
 *     summary: Получить пункт проката по идентификатору
 *     parameters: [{ name: id, in: path, required: true, schema: { type: integer } }]
 *     responses: { '200': { description: Пункт проката найден } }
 *   put:
 *     tags: [Stations]
 *     summary: Обновить пункт проката
 *     parameters: [{ name: id, in: path, required: true, schema: { type: integer } }]
 *     requestBody: { required: true, content: { application/json: { schema: { $ref: '#/components/schemas/Station' } } } }
 *     responses: { '200': { description: Пункт проката обновлён } }
 *   delete:
 *     tags: [Stations]
 *     summary: Удалить пункт проката
 *     parameters: [{ name: id, in: path, required: true, schema: { type: integer } }]
 *     responses: { '200': { description: Пункт проката удалён } }
 * /api/stations/stats:
 *   get:
 *     tags: [Stations]
 *     summary: Получить пункты проката с количеством велосипедов
 *     parameters: [{ name: status, in: query, required: false, schema: { type: string } }]
 *     responses: { '200': { description: Статистика пунктов проката } }
 *
 * /api/bicycles:
 *   post:
 *     tags: [Bicycles]
 *     summary: Создать велосипед
 *     requestBody: { required: true, content: { application/json: { schema: { $ref: '#/components/schemas/Bicycle' } } } }
 *     responses: { '200': { description: Велосипед создан } }
 *   get:
 *     tags: [Bicycles]
 *     summary: Получить все велосипеды
 *     responses: { '200': { description: Список велосипедов } }
 *   delete:
 *     tags: [Bicycles]
 *     summary: Удалить все велосипеды
 *     responses: { '200': { description: Велосипеды удалены } }
 * /api/bicycles/{id}:
 *   get:
 *     tags: [Bicycles]
 *     summary: Получить велосипед по идентификатору
 *     parameters: [{ name: id, in: path, required: true, schema: { type: integer } }]
 *     responses: { '200': { description: Велосипед найден } }
 *   put:
 *     tags: [Bicycles]
 *     summary: Обновить велосипед
 *     parameters: [{ name: id, in: path, required: true, schema: { type: integer } }]
 *     requestBody: { required: true, content: { application/json: { schema: { $ref: '#/components/schemas/Bicycle' } } } }
 *     responses: { '200': { description: Велосипед обновлён } }
 *   delete:
 *     tags: [Bicycles]
 *     summary: Удалить велосипед
 *     parameters: [{ name: id, in: path, required: true, schema: { type: integer } }]
 *     responses: { '200': { description: Велосипед удалён } }
 * /api/bicycles/top:
 *   get:
 *     tags: [Bicycles]
 *     summary: Получить самые популярные велосипеды
 *     parameters: [{ name: limit, in: query, required: false, schema: { type: integer, default: 5 } }]
 *     responses: { '200': { description: Популярные велосипеды } }
 * /api/bicycles/{id}/stationname:
 *   get:
 *     tags: [Bicycles]
 *     summary: Получить название пункта проката велосипеда
 *     parameters: [{ name: id, in: path, required: true, schema: { type: integer } }]
 *     responses: { '200': { description: Название пункта проката } }
 * /api/bicycles/{id}/station:
 *   get:
 *     tags: [Bicycles]
 *     summary: Получить пункт проката велосипеда
 *     parameters: [{ name: id, in: path, required: true, schema: { type: integer } }]
 *     responses: { '200': { description: Пункт проката } }
 * /api/bicycles/{id}/stationsafe:
 *   get:
 *     tags: [Bicycles]
 *     summary: Получить пункт проката параметризованным запросом
 *     parameters: [{ name: id, in: path, required: true, schema: { type: integer } }]
 *     responses: { '200': { description: Пункт проката } }
 *
 * /api/tariff-versions:
 *   post:
 *     tags: [Tariffs]
 *     summary: Создать версию тарифа
 *     requestBody: { required: true, content: { application/json: { schema: { $ref: '#/components/schemas/TariffVersion' } } } }
 *     responses: { '200': { description: Версия тарифа создана } }
 *   get:
 *     tags: [Tariffs]
 *     summary: Получить все версии тарифов
 *     responses: { '200': { description: Список версий тарифов } }
 *   delete:
 *     tags: [Tariffs]
 *     summary: Удалить все версии тарифов
 *     responses: { '200': { description: Версии тарифов удалены } }
 * /api/tariff-versions/{id}:
 *   get:
 *     tags: [Tariffs]
 *     summary: Получить версию тарифа по идентификатору
 *     parameters: [{ name: id, in: path, required: true, schema: { type: integer } }]
 *     responses: { '200': { description: Версия тарифа найдена } }
 *   put:
 *     tags: [Tariffs]
 *     summary: Обновить версию тарифа
 *     parameters: [{ name: id, in: path, required: true, schema: { type: integer } }]
 *     requestBody: { required: true, content: { application/json: { schema: { $ref: '#/components/schemas/TariffVersion' } } } }
 *     responses: { '200': { description: Версия тарифа обновлена } }
 *   delete:
 *     tags: [Tariffs]
 *     summary: Удалить версию тарифа
 *     parameters: [{ name: id, in: path, required: true, schema: { type: integer } }]
 *     responses: { '200': { description: Версия тарифа удалена } }
 * /api/tariff-versions/{id}/stats:
 *   get:
 *     tags: [Tariffs]
 *     summary: Получить статистику прокатов по версии тарифа
 *     parameters: [{ name: id, in: path, required: true, schema: { type: integer } }]
 *     responses: { '200': { description: Статистика версии тарифа } }
 *
 * /api/rentals:
 *   post:
 *     tags: [Rentals]
 *     summary: Создать прокат
 *     requestBody: { required: true, content: { application/json: { schema: { $ref: '#/components/schemas/Rental' } } } }
 *     responses: { '200': { description: Прокат создан } }
 *   get:
 *     tags: [Rentals]
 *     summary: Получить все прокаты
 *     responses: { '200': { description: Список прокатов } }
 *   delete:
 *     tags: [Rentals]
 *     summary: Удалить все прокаты
 *     responses: { '200': { description: Прокаты удалены } }
 * /api/rentals/{id}:
 *   get:
 *     tags: [Rentals]
 *     summary: Получить прокат по идентификатору
 *     parameters: [{ name: id, in: path, required: true, schema: { type: integer } }]
 *     responses: { '200': { description: Прокат найден } }
 *   put:
 *     tags: [Rentals]
 *     summary: Обновить прокат
 *     parameters: [{ name: id, in: path, required: true, schema: { type: integer } }]
 *     requestBody: { required: true, content: { application/json: { schema: { $ref: '#/components/schemas/Rental' } } } }
 *     responses: { '200': { description: Прокат обновлён } }
 *   delete:
 *     tags: [Rentals]
 *     summary: Удалить прокат
 *     parameters: [{ name: id, in: path, required: true, schema: { type: integer } }]
 *     responses: { '200': { description: Прокат удалён } }
 * /api/rentals/revenue:
 *   get:
 *     tags: [Rentals]
 *     summary: Получить выручку за дату
 *     parameters: [{ name: date, in: query, required: true, schema: { type: string, format: date } }]
 *     responses: { '200': { description: Выручка за дату } }
 *
 * /api/rental-bicycles:
 *   post:
 *     tags: [RentalBicycles]
 *     summary: Добавить велосипед в прокат
 *     requestBody: { required: true, content: { application/json: { schema: { $ref: '#/components/schemas/RentalBicycle' } } } }
 *     responses: { '200': { description: Связь создана } }
 *   get:
 *     tags: [RentalBicycles]
 *     summary: Получить все велосипеды в прокатах
 *     responses: { '200': { description: Список связей } }
 *   delete:
 *     tags: [RentalBicycles]
 *     summary: Удалить все связи прокатов и велосипедов
 *     responses: { '200': { description: Связи удалены } }
 * /api/rental-bicycles/{rental_id}/{bicycle_id}:
 *   get:
 *     tags: [RentalBicycles]
 *     summary: Получить связь проката и велосипеда
 *     parameters:
 *       - { name: rental_id, in: path, required: true, schema: { type: integer } }
 *       - { name: bicycle_id, in: path, required: true, schema: { type: integer } }
 *     responses: { '200': { description: Связь найдена } }
 *   put:
 *     tags: [RentalBicycles]
 *     summary: Обновить связь проката и велосипеда
 *     parameters:
 *       - { name: rental_id, in: path, required: true, schema: { type: integer } }
 *       - { name: bicycle_id, in: path, required: true, schema: { type: integer } }
 *     requestBody: { required: true, content: { application/json: { schema: { $ref: '#/components/schemas/RentalBicycle' } } } }
 *     responses: { '200': { description: Связь обновлена } }
 *   delete:
 *     tags: [RentalBicycles]
 *     summary: Удалить связь проката и велосипеда
 *     parameters:
 *       - { name: rental_id, in: path, required: true, schema: { type: integer } }
 *       - { name: bicycle_id, in: path, required: true, schema: { type: integer } }
 *     responses: { '200': { description: Связь удалена } }
 */
