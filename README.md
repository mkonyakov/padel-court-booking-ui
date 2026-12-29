# padel-court-booking-ui

Лёгкий интерактивный виджет бронирования падел-кортов на чистом HTML / CSS / Vanilla JS (**0 фреймворков, 0 сборщиков, < 8 КБ целиком**).

Живое расширенное демо (с картой лояльности, списанием бонусов и QR-пропуском): [mkonyakov.ru/demo/padel](https://mkonyakov.ru/demo/padel/)

## Возможности

- Выбор корта и свободного временного слота с мгновенным пересчётом.
- **Сплит оплаты на 1, 2 или 4 игроков** с автоматическим расчётом доли каждого участника.
- Генерация события календаря **`.ics`** прямо в браузере (работает в Apple Calendar, Google Calendar, Outlook).
- Поддержка светлой и тёмной темы через CSS Custom Properties и полная адаптивность под мобильные экраны (в том числе Telegram Mini App).

## Запуск

Просто откройте `index.html` в браузере или поднимите любой статический сервер:

```bash
python3 -m http.server 8080
```

## Автор

**Коньяков Матвей Андреевич** · [mkonyakov.ru](https://mkonyakov.ru/) · Telegram [@mkonyakov](https://t.me/mkonyakov) · Habr [@mkonyakov_habr](https://habr.com/ru/users/mkonyakov_habr/)

## Лицензия

MIT
