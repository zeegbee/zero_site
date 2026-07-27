# InvestGuide

Образовательный сайт-дайджест биржевых инструментов для новичков. 15 карточек с объяснением финансовых инструментов простым языком.

![Python](https://img.shields.io/badge/Python-3.9+-3776AB?style=flat-square&logo=python&logoColor=white)
![Flask](https://img.shields.io/badge/Flask-3.x-000000?style=flat-square&logo=flask&logoColor=white)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)

## Демо

```
python app.py
# Открыть http://127.0.0.1:5000
```

## Стек

- **Backend:** Flask (Python)
- **Frontend:** HTML, CSS, JavaScript
- **Шрифт:** Manrope (Google Fonts)
- **Адаптив:** CSS Grid + медиа-запросы

## Возможности

- 15 карточек биржевых инструментов
- Модальные окна с подробным описанием
- Тёмная тема с gradient-эффектами
- Scroll-анимации (Intersection Observer)
- Mouse-tracking glow на карточках
- Ripple-эффект при клике
- Анимация счётчиков статистики
- Параллакс orbs и floating particles
- Полностью адаптивный дизайн (mobile + desktop)

## Карточки

| # | Инструмент | Уровень |
|---|-----------|---------|
| 1 | Акции | Начальный |
| 2 | Облигации | Начальный |
| 3 | ETF-фонды | Начальный |
| 4 | Валюта (Forex) | Средний |
| 5 | Фьючерсы | Средний |
| 6 | Криптовалюта | Средний |
| 7 | Паевые фонды (ПИФы) | Начальный |
| 8 | Опционы | Продвинутый |
| 9 | Золото и commodities | Начальный |
| 10 | ИИС | Начальный |
| 11 | Варранты | Продвинутый |
| 12 | Структурные ноты | Продвинутый |
| 13 | REITs | Начальный |
| 14 | Стейблкоины | Средний |
| 15 | Венчурные фонды | Продвинутый |

## Структура проекта

```
zero_site/
├── app.py                  # Flask-приложение + данные карточек
├── README.md
├── templates/
│   └── index.html          # HTML-шаблон
└── static/
    ├── css/
    │   └── style.css       # Стили, анимации, адаптив
    └── js/
        └── main.js         # Модалки, scroll, частицы
```

## Установка

```bash
# Клонировать репозиторий
git clone https://github.com/username/investguide.git
cd investguide

# Установить зависимости
pip install flask

# Запустить
python app.py
```

## API

| Метод | Путь | Описание |
|-------|------|----------|
| GET | `/` | Главная страница |
| GET | `/api/cards` | JSON со всеми карточками |

## Лицензия

MIT
