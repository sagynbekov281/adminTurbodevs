// Field types: text/area = translated per language (RU/KY/EN); plain = same for all languages; image = URL or upload
export const LANGS = ['ru'];   // admin is Russian only now; add 'ky', 'en' here to bring the language tabs back
export const TABS = { leads: 'Заявки', settings: 'Тексты и контакты', service: 'Услуги', stat: 'О нас: цифры', why: 'Почему мы', callout: 'Почему мы: плашки', stage: 'Этапы', tool: 'Инструменты', plan: 'Тарифы', project: 'Проекты', partner: 'Партнёры', review: 'Отзывы', faq: 'FAQ' };
const f = (k, l, type = 'text') => ({ k, l, type });
export const FIELDS = {
  service: [f('title', 'Название'), f('text', 'Описание', 'area'), f('icon', 'React Icons: mobile, page, store, server, headset, seo, automation, register, download, windows, surveillance, access, equipment', 'plain'), f('image', 'Фото услуги', 'image'), f('features', 'Что входит (каждый пункт с новой строки; видно на странице «Услуги»)', 'area')],
  stat: [f('value', 'Число / значение'), f('label', 'Подпись')],
  why: [f('title', 'Заголовок'), f('text', 'Описание', 'area'), f('icon', 'Иконка: chat, design, code, shield, check, building2', 'plain')],
  callout: [f('title', 'Заголовок'), f('text', 'Описание', 'area')],
  stage: [f('title', 'Название этапа'), f('text', 'Краткое описание', 'area'), f('you', 'Что делаете вы (клиент)', 'area'), f('we', 'Что делаем мы', 'area')],
  tool: [f('name', 'Название', 'plain'), f('logo', 'Логотип', 'image')],
  plan: [f('name', 'Название тарифа'), f('price', 'Цена (укажите валюту и единицу: сом/лицензия или сом/час)'), f('accent', 'Цвет названия (например #ff8a1f)', 'plain'), f('features', 'Состав работ (каждый пункт с новой строки)', 'area'), f('featured', 'Выделить тариф (напишите «да»)', 'plain')],
  project: [f('title', 'Название'), f('type', 'Тип работы'), f('desc', 'Описание задачи и решения', 'area'), f('task', 'Задача клиента (в окне проекта)', 'area'), f('solution', 'Решение (в окне проекта)', 'area'), f('tech', 'Технологии (через запятую)', 'plain'),
    f('image', 'Изображение', 'image'), f('url', 'Ссылка на сайт', 'plain'),
    f('partner', 'Партнёр: название как в «Партнёры» (покажется при клике на партнёра)', 'plain'), f('service', 'Услуга: название как в «Услуги» (покажется при клике на услугу)', 'plain')],
  partner: [f('name', 'Название'), f('logo', 'Логотип', 'image'), f('url', 'Ссылка', 'plain')],
  review: [f('author', 'Автор'), f('role', 'Компания / должность'), f('text', 'Текст отзыва', 'area'), f('photo', 'Фото', 'image')],
  faq: [f('q', 'Вопрос'), f('a', 'Ответ', 'area')]
};
