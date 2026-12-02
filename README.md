# Nexcent

Адаптивная вёрстка лендинга Nexcent на HTML и SCSS. Классы следуют БЭМ, а CSS Grid, Flexbox и медиазапросы перестраивают сетку и меню на планшетах и телефонах.

## Запуск

Откройте `index.html` в браузере. Скомпилированный CSS уже включён в репозиторий.

Чтобы собрать CSS после правок в `styles/main.scss`:

```sh
npm ci
npm run build
```

Команда `npm run watch` включает пересборку при изменениях.

Мобильное меню, переключатели первого экрана и диалоги работают на JavaScript. Форма рассылки демонстрирует проверку адреса в браузере. Данные не отправляются и не сохраняются.

## Источники

- [Макет Nexcent — Muntasir Billah, Figma Community](https://www.figma.com/community/file/1222060007934600841)
- [Публичное превью шаблона](https://uikitfree.com/free-agency-responsive-landing-page-for-figma/)
- Графические файлы взяты из [NumCodes/nexcent-landing](https://github.com/NumCodes/nexcent-landing) и сопровождаются [исходным уведомлением MIT](assets/LICENSE-NumCodes.txt).
- Шрифт Inter распространяется по [SIL Open Font License](assets/OFL-Inter.txt).
