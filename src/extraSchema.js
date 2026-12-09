// Site-wide texts & contacts (tab "Тексты и контакты"). Empty title = built-in default translation is used.
const f = (k, l, type = 'text') => ({ k, l, type });
export const SETTINGS = [
  f('heroBadgeTag', 'Плашка вверху: метка'), f('heroBadgeText', 'Плашка вверху: текст'), f('heroBadgeLink', 'Плашка вверху: ссылка (/contacts или https://…)', 'plain'), f('heroImage', 'Фон главного экрана', 'image'),
  f('aboutLead', 'О нас: подзаголовок (*слово* — выделить синим)', 'area'), f('aboutP1', 'О нас: абзац 1', 'area'), f('aboutP2', 'О нас: абзац 2', 'area'), f('aboutP3', 'О нас: абзац 3', 'area'), f('aboutBottom', 'О нас: нижний текст', 'area'),
  f('aboutCardValue', 'О нас: синяя карточка — число'), f('aboutCardText', 'О нас: синяя карточка — текст', 'area'), f('plansSub', 'Подзаголовок: тарифы'),
  f('contactAbout', 'Контакты: о компании', 'area'), f('geoLabel', 'Контакты: подпись «Геоданные»'), f('hours', 'График работы', 'plain'), f('mapImage', 'Картинка карты', 'image'), f('formTitle', 'Форма: заголовок', 'area'), f('formSub', 'Форма: подпись', 'area'),
  f('metaTitle', 'SEO: заголовок (пусто = по умолчанию)'), f('metaDesc', 'SEO: описание', 'area'),
  f('heroTitle', 'Главный заголовок'), f('heroSub', 'Подзаголовок', 'area'), f('presentationUrl', 'Ссылка на презентацию', 'plain'),
  f('servicesTitle', 'Заголовок: услуги'), f('aboutTitle', 'Заголовок: о нас'), f('aboutText', 'Текст о компании', 'area'), f('aboutImage', 'Фото «О нас»', 'image'),
  f('projectsTitle', 'Заголовок: проекты'), f('whyTitle', 'Заголовок: почему мы'), f('whyNote', 'Подпись к графике'), f('stagesTitle', 'Заголовок: этапы'),
  f('partnersTitle', 'Заголовок: партнёры'), f('plansTitle', 'Заголовок: тарифы'), f('reviewsTitle', 'Заголовок: отзывы'), f('toolsTitle', 'Заголовок: инструменты'), f('toolsSub', 'Подзаголовок: инструменты'),
  f('faqTitle', 'Заголовок: FAQ'), f('ctaTitle', 'Призыв: заголовок'), f('ctaButton', 'Призыв: кнопка'), f('contactTitle', 'Заголовок: контакты'),
  f('phone', 'Телефон', 'plain'), f('email', 'E-mail', 'plain'), f('address', 'Адрес', 'plain'), f('socials', 'Соцсети: по строке тип|подпись|ссылка (instagram, telegram, whatsapp). Ссылку можно оставить пустой', 'plainarea'),
  f('footer', 'Подвал'), f('consentText', 'Текст согласия у формы', 'area'), f('privacyText', 'Текст политики обработки данных', 'area')
];
