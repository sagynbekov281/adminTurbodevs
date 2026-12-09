// Field types: text/area = translated per language (RU/KY/EN); plain = same for all languages; image = URL or upload
export const LANGS = ['ru', 'ky', 'en'];
export const TABS = { leads: 'Заявки', settings: 'Тексты и контакты', service: 'Услуги', stat: 'О нас: цифры', why: 'Почему мы', callout: 'Почему мы: плашки', stage: 'Этапы', tool: 'Инструменты', plan: 'Тарифы', project: 'Проекты', partner: 'Партнёры', review: 'Отзывы', faq: 'FAQ' };
const f = (k, l, type = 'text') => ({ k, l, type });
export const FIELDS = {
  service: [f('title', 'Название'), f('text', 'Описание', 'area'), f('icon', 'Иконка: mobile, page, building, cart, support, seo (или эмодзи)', 'plain')],
  stat: [f('value', 'Число / значение'), f('label', 'Подпись')],
  why: [f('title', 'Заголовок'), f('text', 'Описание', 'area'), f('icon', 'Иконка: chat, design, code, shield', 'plain')],
  callout: [f('title', 'Заголовок'), f('text', 'Описание', 'area')],
  stage: [f('title', 'Название этапа'), f('text', 'Описание', 'area')],
  tool: [f('name', 'Название', 'plain'), f('logo', 'Логотип', 'image')],
  plan: [f('name', 'Название тарифа'), f('price', 'Цена (как утвердит заказчик)'), f('accent', 'Цвет названия (например #ff8a1f)', 'plain'), f('features', 'Состав работ (каждый пункт с новой строки)', 'area'), f('featured', 'Выделить тариф (напишите «да»)', 'plain')],
  project: [f('title', 'Название'), f('type', 'Тип работы'), f('desc', 'Описание задачи и решения', 'area'), f('image', 'Изображение', 'image'), f('url', 'Ссылка на сайт', 'plain')],
  partner: [f('name', 'Название'), f('logo', 'Логотип', 'image'), f('url', 'Ссылка', 'plain')],
  review: [f('author', 'Автор'), f('role', 'Компания / должность'), f('text', 'Текст отзыва', 'area'), f('photo', 'Фото', 'image')],
  faq: [f('q', 'Вопрос'), f('a', 'Ответ', 'area')]
};
