# Women Who AI: редизайн сайта

Редизайн сайта [womenwhoai.space](https://womenwhoai.space/). Все тексты, цифры и ссылки взяты с сайта организации.

Живая версия: [wwai-redesign-concept.vercel.app](https://wwai-redesign-concept.vercel.app)

## Что изменилось

- Короткая главная (первый экран, цифры, карточки разделов) и отдельные страницы: About, Programs, Events, Chapters, Get involved. Адреса на хэше (`#/programs`, `#/join/mentor`), сервер настраивать не нужно.
- Светлая и тёмная тема: переключатель в навигации, по умолчанию как в системе.
- Светлая палитра: `#111113` для текста, `#E21880` для акцента, шрифт Geist.
- Первый экран с каркасным глобусом и отмеченными странами отделений.
- Блок What we do: большая карточка Mentor Network и сетка остальных программ.
- About с путём участницы, ценностями и командой.
- Events с вкладками и фильтрами, Chapters с облётом глобуса по 10 странам, Get involved с 6 вкладками.
- Мобильная версия проверена на ширине 375 px.

## Стек

Vite, React 19, TypeScript, Tailwind CSS v4, Motion, иконки Phosphor. Глобус: d3-geo, topojson-client, world-atlas.

Компоненты взяты с [21st.dev](https://21st.dev/) и переделаны под проект: плавающая навигация, проявление текста при прокрутке, счётчик цифр, крупная подпись в футере, каркасный глобус.

## Запуск

```bash
npm install
npm run dev
```

Сборка: `npm run build`, выкладка: `npx vercel deploy --prod`.
