# Changelog

All notable changes to this project will be documented in this file. See [standard-version](https://github.com/conventional-changelog/standard-version) for commit guidelines.

## [8.70.0](https://github.com/AdmiralDS/react-ui/compare/v8.69.0...v8.70.0) (2026-12-14)


### Features

* **Tree:** add chevron button props config ([8387678](https://github.com/AdmiralDS/react-ui/commit/8387678c4381648c8504addc999655e944406b5d))


### Bug Fixes

* **PaginationTwo:** [#2199](https://github.com/AdmiralDS/react-ui/issues/2199) optimize navigation for large page counts ([f4ca320](https://github.com/AdmiralDS/react-ui/commit/f4ca32041de2241a9ce3dbad48bae0f6c8476441))
* **PaginationTwo:** prevent navigation to disabled pages from input ([df93bed](https://github.com/AdmiralDS/react-ui/commit/df93bed539cae4d9dc1d8ad2a11c691e251321f1))
* **Select:** prevent native picker on label click ([5843efb](https://github.com/AdmiralDS/react-ui/commit/5843efb81be557294d5a98c4e8c1b9caee67efce))

## [8.69.0](https://github.com/AdmiralDS/react-ui/compare/v8.68.0...v8.69.0) (2026-10-06)


### Features

* add subMenuTrigger prop to MenuButton and related components ([59b0cfd](https://github.com/AdmiralDS/react-ui/commit/59b0cfdb80f097ac0dd3e6fd5b004483b06abe77))
* **Select,TextInput,TimePicker,TreeSelect:** add spinnerPropsConfig ([bc5e794](https://github.com/AdmiralDS/react-ui/commit/bc5e794cc9d00fc3d0066ec5ef947fd977c88602))

## [8.68.0](https://github.com/AdmiralDS/react-ui/compare/v8.67.0...v8.68.0) (2026-09-25)


### Features

* **Field:** expand labelCssMixins by labelWrapper ([c1a4d98](https://github.com/AdmiralDS/react-ui/commit/c1a4d9860ce26ff984171f04c052f7d55a2923ae))


### Bug Fixes

* **GlobalSearch:** add defaultRenderPrefixValue and defaultRenderPrefixOption with pw and jest tests ([3fb4131](https://github.com/AdmiralDS/react-ui/commit/3fb4131a88ecc7a57c50e3b504e1422708d1968f))
* **TabMenu:** не пересоздавать наблюдатели при неизменной видимости вкладок ([b79d193](https://github.com/AdmiralDS/react-ui/commit/b79d1939c6973b44d0b424cab73384a5793ff676))

## [8.67.0](https://github.com/AdmiralDS/react-ui/compare/v8.66.1...v8.67.0) (2026-09-08)


### Features

* **FileItem:** add hover overlay animation ([4166fda](https://github.com/AdmiralDS/react-ui/commit/4166fda8094cd21bbb921cd2f71faa7b949f638f))
* **FileItem:** update fallback icon for rare file types ([0b3feff](https://github.com/AdmiralDS/react-ui/commit/0b3feff0c1437e72794b5918075009d9f57d76f0))
* **Menu:** add click trigger option for multi-level menu submenu opening ([4af3156](https://github.com/AdmiralDS/react-ui/commit/4af3156409d80bde76ab6d4fb6f53b116e48ffd3))
* **Menu:** add click-based multi-level menu navigation support and rename `hasSubmenu` prop to `hasSubMenu` for consistency ([7244a5c](https://github.com/AdmiralDS/react-ui/commit/7244a5c07db5693a53eee00e8ecee2e4ca789131))
* **Scrollbar:** add enableTransformSync prop to control transform-based scroll synchronization ([d7c967c](https://github.com/AdmiralDS/react-ui/commit/d7c967cc06c441e8c4d77690dfc1067c225f7086))
* **TreeSelect:** expand key navigation by Backspace, Home/End and fix focus, preselectedMode ([de95d43](https://github.com/AdmiralDS/react-ui/commit/de95d43ef4ff93c61fc53733d34c137247d1d1dd))


### Bug Fixes

* **ContentSwitcher:** [#2180](https://github.com/AdmiralDS/react-ui/issues/2180) исправлен баг с некорректной размерностью и box-sizing значением ([d539e8e](https://github.com/AdmiralDS/react-ui/commit/d539e8e332b82e8da8f253aa6a52d8e1fff5249b))
* **Hint:** handle non-node related targets ([03f4ad8](https://github.com/AdmiralDS/react-ui/commit/03f4ad8ea4019077f09a3b65f1757ec661cc863e))
* **Select:** avoid duplicate empty native option ([608bbeb](https://github.com/AdmiralDS/react-ui/commit/608bbeb9cb3bd413eb9eb7b74f77790b90958cbd))
* **Select:** hide placeholder for empty string option ([48ef92e](https://github.com/AdmiralDS/react-ui/commit/48ef92e35905e5536426cba6fcfca3433ac46b1b))
* **Select:** render option with empty string value ([429fb93](https://github.com/AdmiralDS/react-ui/commit/429fb937027c594855abfa812e4d8cd38a42aeee))
* **Select:** support empty value in keyboard navigation ([3730890](https://github.com/AdmiralDS/react-ui/commit/3730890266e2b8019b7f8e94f3ebdb01109a5af9))
* **TreeSelect:** remove Backspace key navigation and fix ArrowLeft, ArrowRight, padding styles ([c524675](https://github.com/AdmiralDS/react-ui/commit/c5246750d0d35e4fd1c7272b7eff9971c726dbdb))

### [8.66.1](https://github.com/AdmiralDS/react-ui/compare/v8.66.0...v8.66.1) (2026-07-29)


### Bug Fixes

* **FileInputField, FileInput:** fix skeleton handling without reaching the native DOM ([9349281](https://github.com/AdmiralDS/react-ui/commit/9349281630834e42726d323125faa102aef16650))
* **Pulse:** поправил цвет мигающей обводки status ([324ad4e](https://github.com/AdmiralDS/react-ui/commit/324ad4edcff537d92c307eaac407feace4adc91e))
* **TextArea:** fix displayCopyIcon when TextArea readOnly ([e7fc11f](https://github.com/AdmiralDS/react-ui/commit/e7fc11fe3c7b29682be378fd7b2edbe81d0d3576))
* **TooltipHOC:** prevent tooltip from persisting after mouseleave by using ref instead of state for timer ([5c9058d](https://github.com/AdmiralDS/react-ui/commit/5c9058d645c511cff32d42910a088278dff281a5))
* **TreeSelect:** add basic key navigation and tests ([beec01c](https://github.com/AdmiralDS/react-ui/commit/beec01cde5bf16ad1f5ef5285a1cf2f11e71bd68))

## [8.66.0](https://github.com/AdmiralDS/react-ui/compare/v8.65.0...v8.66.0) (2026-07-07)


### Features

* **PaginationOne:** добавлен режим preselectedModeActive ([1188cf3](https://github.com/AdmiralDS/react-ui/commit/1188cf36b6251f494898ccbc0aa814cf808c8bca))
* **TreeSelect:** добавлена обработка переполнения chip  с использованием IntersectionObserver ([b61959a](https://github.com/AdmiralDS/react-ui/commit/b61959a7de9c194de2a9feb14ac46439d7841b38))
* **TreeSelect:** add min/maxRowCount and chips +N ([df014fc](https://github.com/AdmiralDS/react-ui/commit/df014fc8a6d66651cfac8031c136d5084a6e90d2))


### Bug Fixes

* **InputLine:** fix oninput func ([834d580](https://github.com/AdmiralDS/react-ui/commit/834d580cf8394a7e721fd1e7fd6a0a29f5b074d9))
* **Menu:** remove autoscroll by mouseLeave and add focus to the first elem ([cf2e34a](https://github.com/AdmiralDS/react-ui/commit/cf2e34a18105d5708728d2ee15a533e181a3c1d7))
* **PaginationOne:** увеличение партии рендеринга соседних опции при резком прыжке в конец меню ([5e22df8](https://github.com/AdmiralDS/react-ui/commit/5e22df8a477b8af325da4f0f1bdeeb456c84c3e2))
* **PaginationOne:** add autoscroll and preselect ([a9e7586](https://github.com/AdmiralDS/react-ui/commit/a9e758644f02e8de16778a8566ad7912b37599a0))
* **TreeSelect:** edit ux/ui for disabled/readOnly/isLoading ([e8bfc32](https://github.com/AdmiralDS/react-ui/commit/e8bfc32ed547621578439b50a0ed5e33535b6388))

## [8.65.0](https://github.com/AdmiralDS/react-ui/compare/v8.64.0...v8.65.0) (2026-06-24)


### Features

* **Drawer, Modal:** [#2097](https://github.com/AdmiralDS/react-ui/issues/2097) добавлен параметр preventFocusRestore для блокировки восстановления фокуса при закрытии компонента ([2ceaf7e](https://github.com/AdmiralDS/react-ui/commit/2ceaf7ec6826f5ecde2e63b0be00b5d75769be1b))
* **TooltipHOC:** не открывать тултип на touch-устройстве ([db8fe76](https://github.com/AdmiralDS/react-ui/commit/db8fe76cddcd488483e6ef5d83aa12dbc481660b))


### Bug Fixes

* avoid flags type dependency in phone input ([9b02bf2](https://github.com/AdmiralDS/react-ui/commit/9b02bf2de27cb4739a6b8f13cb95e7f465c11c58))
* **Select:** add gap between chips in multiple select mode ([fbb978a](https://github.com/AdmiralDS/react-ui/commit/fbb978a53d0212e5d9c6277052690f7a794c1ffc))

## [8.64.0](https://github.com/AdmiralDS/react-ui/compare/v8.63.0...v8.64.0) (2026-06-03)


### Features

* **Drawer, Modal:** [#2097](https://github.com/AdmiralDS/react-ui/issues/2097) добавлен параметр preventFocusRestore для блокировки восстановления фокуса при закрытии компонента ([6f1086f](https://github.com/AdmiralDS/react-ui/commit/6f1086f651fcf3d9d329f320f856c2c01599baee))
* **TimePicker:** Добавлено состояние preselected ([eff0a7c](https://github.com/AdmiralDS/react-ui/commit/eff0a7cf4addec5fd211f83155e6634567e451d9))
* **TooltipHOC:** не открывать тултип на touch-устройстве ([eedd35b](https://github.com/AdmiralDS/react-ui/commit/eedd35b884731e4b1c87a66b59b2c3dc1794b0e8))


### Bug Fixes

* **Menu:** Исправлена логика прокрутки к элементу active/preselected в контроллируемом и неконтроллируемом режимах ([72a95b5](https://github.com/AdmiralDS/react-ui/commit/72a95b5166c4611c1a1727444f67e9b7008998c4))
* **Select:** add optimizftion selected options and children ([41cd622](https://github.com/AdmiralDS/react-ui/commit/41cd622ad602f4dae19b5e6a59aa47e4fcd32926))
* **Table:** [#2089](https://github.com/AdmiralDS/react-ui/issues/2089) исправлен баг с выбором задизейбленного элемента из группы строк ([1dd169d](https://github.com/AdmiralDS/react-ui/commit/1dd169d95a6ceeaad9df6a1b31804071f48ad4ab))
* **TabMenuIcon:** перенесен в Deprecated как редкоиспользуемый ([f86b344](https://github.com/AdmiralDS/react-ui/commit/f86b3446f1bc46693eeef454f407c2b38457424c))

## [8.63.0](https://github.com/AdmiralDS/react-ui/compare/v8.62.0...v8.63.0) (2026-05-06)


### Features

* **Drawer:** [#2066](https://github.com/AdmiralDS/react-ui/issues/2066) добавлен параметр appearance для настройки внешнего вида компонента (цвета фона) ([f7e8a0e](https://github.com/AdmiralDS/react-ui/commit/f7e8a0ed39dd25808b650e35358cfae78187f2dd))
* **SideMenu:** в библиотеку добавлен компонент SideMenu ([a5b81e8](https://github.com/AdmiralDS/react-ui/commit/a5b81e83523e373150dbff7fcc820bd9fa89e091))
* **Tree:** add checkStrictly mode ([01cda9a](https://github.com/AdmiralDS/react-ui/commit/01cda9a17985933672ec62d320e577cbf53a3d46))
* **TreeSelect:** добавление статегий отображения выбираемых опций ([331d36f](https://github.com/AdmiralDS/react-ui/commit/331d36f2c02cfa8ede6faedc60910763eb1e33e9))


### Bug Fixes

* **Drawer, Modal:** [#2066](https://github.com/AdmiralDS/react-ui/issues/2066) скорректированы вертикальные паддинги в компонентах согласно дизайн макетам ([99126c8](https://github.com/AdmiralDS/react-ui/commit/99126c8ae958cbef799608e9c68862ae18b3868a))
* **InputLine:** space in value fixed ([8ff31a5](https://github.com/AdmiralDS/react-ui/commit/8ff31a5cffe7bfa9a1f7c158ce89bd8e38e512f5))
* **Select:** fix copying value ([d6e863b](https://github.com/AdmiralDS/react-ui/commit/d6e863bcaf73957c559b7f9d195a6177d76bcdb8))
* **TreeSelect:** исправлено поведение при закрытии последнего ChildChips ([f7ef7bc](https://github.com/AdmiralDS/react-ui/commit/f7ef7bca36f135459261f2cf3a027bfc923e88bc))
* **TreeSelect:** исправлено поведение при закрытии parentChips ([fa293aa](https://github.com/AdmiralDS/react-ui/commit/fa293aaa65c006737c2a7984295152c3b9978a39))

## [8.62.0](https://github.com/AdmiralDS/react-ui/compare/v8.61.0...v8.62.0) (2026-03-27)


### Features

* **Stepper:** add Redo step and pw tests ([5545e03](https://github.com/AdmiralDS/react-ui/commit/5545e0351ab05bf718f7af7659cc5abc8081e530))
* **TooltipHOC:** disable tooltip on touch device ([edf8930](https://github.com/AdmiralDS/react-ui/commit/edf893050c6292bb11786e9a2a23303b393050f4))
* **TreeSelect:** add inputPropsConfig ([8ac9980](https://github.com/AdmiralDS/react-ui/commit/8ac998008089ad3fa5f8ae1a9e9c1be6a9ede020))


### Bug Fixes

* **Accordion:** [#2001](https://github.com/AdmiralDS/react-ui/issues/2001) исправлена ошибка с окрашиванием подписей полей ([629fc25](https://github.com/AdmiralDS/react-ui/commit/629fc25dab9c9688ee3a6ca12bd3db5865a1eca4))
* **Accordion:** обнаружены и исправлены расхождения с дизайн-макетами в части вертикальных отступов ([cd770cf](https://github.com/AdmiralDS/react-ui/commit/cd770cfa4982dc614355c44fa019307b2e194850))
* **colors:** изменено значение цветового токена Special Elevated BG в темной теме ([1682172](https://github.com/AdmiralDS/react-ui/commit/1682172678413a42992a58e8670143ce3798698f))
* **Fields:** Добвлена обработка свойств labelCssMixins, visibleLabelTooltips в комопненты ([edcb444](https://github.com/AdmiralDS/react-ui/commit/edcb44440a339666cc5f06a16a17dd22ff7e3994))
* **MultiInput:** prevent clear icon clicks from focusing input ([0e5103e](https://github.com/AdmiralDS/react-ui/commit/0e5103e816d9c0a9a2a3ec47f95d3cfdced10a7e))
* **MultiInput:** remove clear button key from spread ([f8dd5a4](https://github.com/AdmiralDS/react-ui/commit/f8dd5a4d6b5c801b13148e9982b625c95b0e3eb2))
* **Table:** [#2030](https://github.com/AdmiralDS/react-ui/issues/2030) исправлен баг с иконками drag drop и распределением ширины таблицы в процентах ([154ed8f](https://github.com/AdmiralDS/react-ui/commit/154ed8fcf502ae3858e55458de6e440597fbc32a))

## [8.61.0](https://github.com/AdmiralDS/react-ui/compare/v8.60.0...v8.61.0) (2026-02-27)


### Features

* **Chips:** add permanent enabled Tooltip and fix state readonly ([b5c0d03](https://github.com/AdmiralDS/react-ui/commit/b5c0d035188601757fd17a55289c606cd8b8f4e6))


### Bug Fixes

* **Chips:** [#2025](https://github.com/AdmiralDS/react-ui/issues/2025) исправлена работа колбека onClose, теперь он срабатывает отдельно от основного клика по компоненту ([d149227](https://github.com/AdmiralDS/react-ui/commit/d149227b692bf011665405b4336da071c4b388cf))
* **Fields:** Добвлена обработка свойств labelCssMixins, visibleLabelTooltips в комопненты ([79c8257](https://github.com/AdmiralDS/react-ui/commit/79c82574ef91a0b6c1f0f9045eaba122546b25e5))
* **PaginationOne:** [#1986](https://github.com/AdmiralDS/react-ui/issues/1986) исправлен баг с большим количеством страниц и некорректной работой скролла в выпадающем меню ([2f1aff3](https://github.com/AdmiralDS/react-ui/commit/2f1aff3a7221990772e6e97c863e0c0d4655551d))
* **Table:** [#2017](https://github.com/AdmiralDS/react-ui/issues/2017) исправлен размер иконки drag drop в строках ([0d4ba84](https://github.com/AdmiralDS/react-ui/commit/0d4ba84e12eb0a95e8fe0b9394065c62c219a9b0))
* **Table:** [#2030](https://github.com/AdmiralDS/react-ui/issues/2030) исправлен баг с иконками drag drop и распределением ширины таблицы в процентах ([242ad6f](https://github.com/AdmiralDS/react-ui/commit/242ad6f14347419ef8f1cf143ea9697ac7361ea1))

## [8.60.0](https://github.com/AdmiralDS/react-ui/compare/v8.59.3...v8.60.0) (2026-02-04)


### Features

* **Pulse:** add smoothness to animation ([b397cfe](https://github.com/AdmiralDS/react-ui/commit/b397cfebf65d84a50e6b79a72ea1a9e5b6d932a3))
* **RadioButton:** checked animation fixed ([c3d67d7](https://github.com/AdmiralDS/react-ui/commit/c3d67d725ea586dbabe16423ccbf487d961ed9e1))


### Bug Fixes

* **DateInput:** исправлена обработка кликов вокруг иконки ([e17266c](https://github.com/AdmiralDS/react-ui/commit/e17266c1e0f0692ff9c8f1805718a4595a74fdae))
* **TextButton:** Исправлен размер иконки внутри flex-контейнера ([fc328ea](https://github.com/AdmiralDS/react-ui/commit/fc328eaf9ba7c4f731b6ec07fa4fbb0b215ba629)), closes [#2009](https://github.com/AdmiralDS/react-ui/issues/2009)

### [8.59.3](https://github.com/AdmiralDS/react-ui/compare/v8.59.2...v8.59.3) (2026-01-27)


### Bug Fixes

* **DateInput:** remove closing dropdown by changing month ([e4d3117](https://github.com/AdmiralDS/react-ui/commit/e4d3117659e6478f0f2d64482fe90ffda5d9aa10))
* **NumberInput:** [#1994](https://github.com/AdmiralDS/react-ui/issues/1994) исправлен warning, возникающий из-за параметра key в иконках ([30f307c](https://github.com/AdmiralDS/react-ui/commit/30f307cf1ca8be255ec05780c41619070b5f6ce8))
* **TreeSelect:** сброс данных дерева при отсутствие value ([47b9dce](https://github.com/AdmiralDS/react-ui/commit/47b9dcea1a63f91d05e7993b4e10e800be5dad79))
* **TreeSelect:** fix defaultValue ([2e1d88f](https://github.com/AdmiralDS/react-ui/commit/2e1d88f6152a8fb8b52db26c484827c5cd87b26e))

### [8.59.2](https://github.com/AdmiralDS/react-ui/compare/v8.59.1...v8.59.2) (2026-01-21)


### Bug Fixes

* **DateInput:** исправлено закрытие календаря в режиме range после выбора первой даты ([3ed5fec](https://github.com/AdmiralDS/react-ui/commit/3ed5fecefa8526396a88db4d893f58b199cd3baa))

### [8.59.1](https://github.com/AdmiralDS/react-ui/compare/v8.59.0...v8.59.1) (2026-01-20)


### Bug Fixes

* **Calendar:** исправлена рассинхронизацию месяца и года в режиме range ([06a37fe](https://github.com/AdmiralDS/react-ui/commit/06a37fee42f256fd8184bd05751c484e525c8541))
* **FieldSet:** fix cursor in state disabled ([4da6e59](https://github.com/AdmiralDS/react-ui/commit/4da6e599a4c3a43336e9e60031277488e10eb709))
* **Select:** [#1947](https://github.com/AdmiralDS/react-ui/issues/1947) исправлен баг с неправильной работой параметра alignSelf ([142a631](https://github.com/AdmiralDS/react-ui/commit/142a631a3829a204f6c37a7e5a8398df3ea87f00))
* **Select:** Исправлена ошибка невозомжности установить курсор мышкой внутри поля поиска ([1a04adc](https://github.com/AdmiralDS/react-ui/commit/1a04adc66e892b982c4ccdef6be3234b9c57a8cf))
* **Select:** Исправлена проблема с вводом значения в Select по переключению на поле через Tab ([4878ddf](https://github.com/AdmiralDS/react-ui/commit/4878ddf1c7e8a806a216e1605ce792e5df3a4c71)), closes [#1929](https://github.com/AdmiralDS/react-ui/issues/1929)
* **SelectField:** readOnly style chips fixed ([fde01c2](https://github.com/AdmiralDS/react-ui/commit/fde01c2859c5f2e085069ee8341d6aaa37e3061d))
* **SelectField:** readOnly style chips fixed ([51070e9](https://github.com/AdmiralDS/react-ui/commit/51070e9392615c99f1e87536bb20267219e18742))
* **Select:** focus in select mode searchSelect fixed ([c83eb82](https://github.com/AdmiralDS/react-ui/commit/c83eb822923fc267b343e7bab6ed2450023dbf1c))

## [8.59.0](https://github.com/AdmiralDS/react-ui/compare/v8.58.0...v8.59.0) (2025-12-22)


### Features

* **BreadCrumbs:** add disabled state ([cff2cb9](https://github.com/AdmiralDS/react-ui/commit/cff2cb91dc7177b8883f07b045e939029bd87478))
* **Field:** исправлена логика отображения лейблов ([47dfd85](https://github.com/AdmiralDS/react-ui/commit/47dfd8518b4ffeb439215f9ec3d316b78e59cb1f))
* **TextButton:** Добавлена обработка text overflow, а так же config-функция и cssMixin для текста ([de73ec3](https://github.com/AdmiralDS/react-ui/commit/de73ec3c29839e50b7735f0e37c9bf63664c80b1))


### Bug Fixes

* **TimePicker:** fix align dropdown ([869699a](https://github.com/AdmiralDS/react-ui/commit/869699acb1610f8fabd846152a069a45c8434a85))

## [8.58.0](https://github.com/AdmiralDS/react-ui/compare/v8.57.0...v8.58.0) (2025-11-21)


### Features

* **TreeSelect:** добавлены placeholder [#1915](https://github.com/AdmiralDS/react-ui/issues/1915) и возможность отображения topPanel & bottomPanel [#1925](https://github.com/AdmiralDS/react-ui/issues/1925) ([5abba41](https://github.com/AdmiralDS/react-ui/commit/5abba41b9e64b80ffd5adf7ea00047f694aabd74))

## [8.57.0](https://github.com/AdmiralDS/react-ui/compare/v8.56.0...v8.57.0) (2025-11-06)


### Features

* **DateInput:** добавлена блокировка отработки нативной отмены ([cd1a8d6](https://github.com/AdmiralDS/react-ui/commit/cd1a8d64ab8b549d80b6ba4e7a2964ab6652c954))
* **NumberInput:** добавлена блокировка отработки нативной отмены ([66b7814](https://github.com/AdmiralDS/react-ui/commit/66b781493ea3cb8159a2e5d58714555524a90b38))
* **PhoneNumberInput:** добавлена блокировка отработки нативной отмены ([b860b8c](https://github.com/AdmiralDS/react-ui/commit/b860b8ce3f0e377e5dc1829a6e19a496689a2468))
* **TimeInput:** добавлена блокировка отработки нативной отмены ([f39338a](https://github.com/AdmiralDS/react-ui/commit/f39338a62ad9b0c88c164089deaffc664ae3658c))
* **TimePicker:** добавлена блокировка отработки нативной отмены ([bed2e3d](https://github.com/AdmiralDS/react-ui/commit/bed2e3d8ca619b55111d813833590dc782a60ee6))


### Bug Fixes

* **Menu:** Исправлено срабатывание click у MenuItem в состоянии disabled ([96b3d06](https://github.com/AdmiralDS/react-ui/commit/96b3d064a6386fcc8989ba892af067ea8b0c10ab))
* **TimePicker:** fix infinite loop ([030c6e8](https://github.com/AdmiralDS/react-ui/commit/030c6e80d251f988047f3f2d4a1da278486d1ba8))
* **TimePicker:** fix key issue ([bb009d4](https://github.com/AdmiralDS/react-ui/commit/bb009d4d2d6ec45b9be6e38424dc6ac8585a2e86))

## [8.56.0](https://github.com/AdmiralDS/react-ui/compare/v8.55.0...v8.56.0) (2025-10-15)


### Features

* **TabMenuVertical:** fix height ([0c8f03c](https://github.com/AdmiralDS/react-ui/commit/0c8f03c5adbb5110a96c715e37d2adbfe142f03a))
* **TeaxtArea:** refactor API for autoHeight ([1387db5](https://github.com/AdmiralDS/react-ui/commit/1387db53a8dccfc44884cf0e4c2d9adccd5c98d6))
* **TextArea:** set default minRows to 2 ([5630edc](https://github.com/AdmiralDS/react-ui/commit/5630edcfd2c0babc76cf93011b6eda90d9399ff2))

## [8.55.0](https://github.com/AdmiralDS/react-ui/compare/v8.54.0...v8.55.0) (2025-09-16)


### Features

* **Anchor:** add indent between AnchorItem ([8e5efb8](https://github.com/AdmiralDS/react-ui/commit/8e5efb8afdde136fa211d29ef4c438961690dbb4))


### Bug Fixes

* **Anchor:** fix name indent items ([9c4e579](https://github.com/AdmiralDS/react-ui/commit/9c4e579c2054d3fce7702fa52c67bb637e4cf1ef))
* **FieldSet, CheckboxField:** [#1871](https://github.com/AdmiralDS/react-ui/issues/1871) исправлены padding и типографика у заголовка FieldSet, исправлен margin у CheckboxField ([c1d6036](https://github.com/AdmiralDS/react-ui/commit/c1d6036456b55813c2a1e5139021fdf7866e42bc))
* **TextArea:** исправлена работа компонента в контроллируемом режиме ([09a6606](https://github.com/AdmiralDS/react-ui/commit/09a6606e8de19e3328833643ee22011dea1e426b))

## [8.54.0](https://github.com/AdmiralDS/react-ui/compare/v8.53.0...v8.54.0) (2025-09-03)


### Features

* add propsConfig for some components ([08cd38b](https://github.com/AdmiralDS/react-ui/commit/08cd38b174e6829054dda93200542007a2ea6926))
* **TextArea:** добавлена возможность ручного ресайза по вертикали ([fd9ae54](https://github.com/AdmiralDS/react-ui/commit/fd9ae545c23a356b333d3c30c8f7e1916ef939b8))
* **TextArea:** refactor autoheight property ([46ab89c](https://github.com/AdmiralDS/react-ui/commit/46ab89c3edd2b48a6016dc777173ccce056715cc))


### Bug Fixes

* **DropdownContainer:** добавлен обработчик события pointercancel ([12ccc4c](https://github.com/AdmiralDS/react-ui/commit/12ccc4c71ef913f343b68ccfa0f35cb21cb8749b))
* **DropdownContainer:** Исправлена некорректная работа компонента на touch устройствах ([5eb8a0f](https://github.com/AdmiralDS/react-ui/commit/5eb8a0f3616c41c57a4cf00515628b90fe377b4a))
* **HorizontalTabs:** добавлена прокрутка на выбранную по умолчанию вкладку ([6f31641](https://github.com/AdmiralDS/react-ui/commit/6f31641c7b8797f5f775627d82fc18c42eefda57))
* **TabMenuIcon:** добавлена прокрутка на выбранную по умолчанию вкладку ([da5cd35](https://github.com/AdmiralDS/react-ui/commit/da5cd350f1c58faec4b362f9cada9ee62efb318a))

## [8.53.0](https://github.com/AdmiralDS/react-ui/compare/v8.52.2...v8.53.0) (2025-08-05)


### Features

* **CheckboxField:** change extraTexts size in size S ([b903e5a](https://github.com/AdmiralDS/react-ui/commit/b903e5a8e17d639759c50964a82a3230eeeec22e))
* **DateField:** добавлен additionalLabel ([e2d9d01](https://github.com/AdmiralDS/react-ui/commit/e2d9d01253da2e1f377f3666129b205d12024289))
* **DateTimeField:** добавлены примеры с additionalLabel ([8ac20c4](https://github.com/AdmiralDS/react-ui/commit/8ac20c4da0e4340aff720f76619e44b4ebd6ec34))
* **Field:** добавлен проп additionalLabel ([e0d4ba2](https://github.com/AdmiralDS/react-ui/commit/e0d4ba25ac1610c91c0d49cf0ebb9dccc8e520b7))
* **FileInputField:** добавлен additionalLabel ([e28791e](https://github.com/AdmiralDS/react-ui/commit/e28791e5f7cf4b8172f9400f4456e308e63a15a3))
* **InputExField:** добавлен additionalLabel ([2f0bb23](https://github.com/AdmiralDS/react-ui/commit/2f0bb23e75c74bf803389404c4cca533f1c43f5a))
* **InputField:** добавлен additionalLabel ([29c46fa](https://github.com/AdmiralDS/react-ui/commit/29c46fa4462f81fa84069bad1f82b1aaf3ee5950))
* **InputLine:** add containerPropsConfig ([927ab0d](https://github.com/AdmiralDS/react-ui/commit/927ab0d99c9ceed995057964d2376a44d539afdc))
* **Label:** добавлена разбивка на основную и дополнительную часть внутри лейбла ([55e5c54](https://github.com/AdmiralDS/react-ui/commit/55e5c54b0d8ce3e80ba31199139ea858b7ed3293))
* **MultiInputField:** добавлен additionalLabel ([194089a](https://github.com/AdmiralDS/react-ui/commit/194089a1e463cea46069b9856ac9c7b595f71b39))
* **NumberInputField:** добавлен additionalLabel ([f4aa6bb](https://github.com/AdmiralDS/react-ui/commit/f4aa6bb9520fb78e3e79fba39dcc9ceb9ceb799c))
* **PhoneInputField:** добавлен additionalLabel ([0cf466d](https://github.com/AdmiralDS/react-ui/commit/0cf466d7d0b18f89bab9601962cd57ad95c93344))
* **RadioButton:** change extraTexts size in size S ([6eda9ce](https://github.com/AdmiralDS/react-ui/commit/6eda9ce213ff55035ccd1a5f836d3e581d7bacf1))
* **SelectField:** добавлен additionalLabel ([069d443](https://github.com/AdmiralDS/react-ui/commit/069d4437657993d1f1fd9920a54a378093fdeed0))
* **SliderInputField:** добавлен additionalLabel ([79f457b](https://github.com/AdmiralDS/react-ui/commit/79f457b5bcfdb1919285090c2b4bd1312b680d89))
* **SliderRangeField:** добавлен additionalLabel ([045b940](https://github.com/AdmiralDS/react-ui/commit/045b940759671eb9f0db49e1317f4dc578162536))
* **SuggestField:** добавлен additionalLabel ([cdf42fd](https://github.com/AdmiralDS/react-ui/commit/cdf42fd475b12dfed41780bcd786cfe1950b8517))
* **TextField:** добавлен additionalLabel ([397f836](https://github.com/AdmiralDS/react-ui/commit/397f836bbdadb1b6b1da1833e5172564a2d83b31))
* **TimeField:** добавлен additionalLabel ([031bb0b](https://github.com/AdmiralDS/react-ui/commit/031bb0b7c59734382d3812030800dc9a6b8bf2df))
* **Toggle:** change extraTexts size in size S ([9566ee5](https://github.com/AdmiralDS/react-ui/commit/9566ee5d26dd99aaf24f58e57e9f7817eb361f01))
* **TreeSelectField:** добавлен additionalLabel ([1f3c994](https://github.com/AdmiralDS/react-ui/commit/1f3c994a4109b2359b726b82107512fd4de203c2))


### Bug Fixes

* **HorizontalTabMenuContainer:** исправлен баг уменьшения ширины меню ([94379b7](https://github.com/AdmiralDS/react-ui/commit/94379b70d879c94d5b2f5d56b136ca6d503193f4))
* **Menu:** Добавлена передача свойств maxHeight и rowCount в дочерние меню ([f7da798](https://github.com/AdmiralDS/react-ui/commit/f7da798dfa892215b960a1722ad43c18ab611ea0))
* **select:** отключен перевод фокуса на dropdown и выбор опции пробелом в режиме searchSelect strictMode ([7731e19](https://github.com/AdmiralDS/react-ui/commit/7731e19cd7dcace83b14512408d794feabee8b50))
* **SuggestInput:** pass showTooltip prop ([c433dee](https://github.com/AdmiralDS/react-ui/commit/c433dee19f90e0663e825a38ea9302e0e2d22a05))

### [8.52.2](https://github.com/AdmiralDS/react-ui/compare/v8.52.1...v8.52.2) (2025-06-25)


### Bug Fixes

* **InputLine:** fix type and names, delete trash ([8ac6909](https://github.com/AdmiralDS/react-ui/commit/8ac69091ebda52a8951d8c7b4a04e031c9c7ce4e))
* **Table:** [#1812](https://github.com/AdmiralDS/react-ui/issues/1812) исправлен баг с шириной миниатюры перемещаемой строки, добавлены параметры draggedRowCssMixin, draggedColumnCssMixin ([0aa19a5](https://github.com/AdmiralDS/react-ui/commit/0aa19a52013ed00eec832d9e7666fc91dfb4eb3b))
* **Table:** [#1815](https://github.com/AdmiralDS/react-ui/issues/1815) исправлен баг с фиксацией заголовков групп строк при горизонтальном скролле ([b43884a](https://github.com/AdmiralDS/react-ui/commit/b43884a83e4d56e7edf5f496f075e3d29cff0035))

### [8.52.1](https://github.com/AdmiralDS/react-ui/compare/v8.52.0...v8.52.1) (2025-06-25)

## [8.52.0](https://github.com/AdmiralDS/react-ui/compare/v8.51.0...v8.52.0) (2025-06-19)


### Features

* **Table:** [#1802](https://github.com/AdmiralDS/react-ui/issues/1802) добавлен параметр event в колбеки onRowClick, onRowDoubleClick ([07ec9f3](https://github.com/AdmiralDS/react-ui/commit/07ec9f3c68c3e3be76d710f8d41e9a03538cfdea))

## [8.51.0](https://github.com/AdmiralDS/react-ui/compare/v8.50.0...v8.51.0) (2025-06-10)


### Features

* **Pulse:** [#1797](https://github.com/AdmiralDS/react-ui/issues/1797) добавлен компонент Pulse ([c041b60](https://github.com/AdmiralDS/react-ui/commit/c041b601d23eb8564f443a708db6dac6135e24e3))


### Bug Fixes

* **Select:**  Исправлен баг отображения checkbox при переключении режима multiple ([57c7f0d](https://github.com/AdmiralDS/react-ui/commit/57c7f0d2e2951946676bb6639951f6c2ae3f06b1))
* **TreeSelect:** Испроавлено прокручивание списока вверх при удалении чипса [#1793](https://github.com/AdmiralDS/react-ui/issues/1793) ([97bf390](https://github.com/AdmiralDS/react-ui/commit/97bf3901229aba7ae1b952eff7021afb99d55610))

## [8.50.0](https://github.com/AdmiralDS/react-ui/compare/v8.49.1...v8.50.0) (2025-06-07)


### Features

* **ContentSwitcher:** цвет фона изменен на Opacity/Neutral 8 ([d2cc0c6](https://github.com/AdmiralDS/react-ui/commit/d2cc0c6c8c64b40b1bfc3223e29aa19477338910))


### Bug Fixes

* **DropdownContainer:** onClickOutside works even with other DropdownContainer as children ([778079e](https://github.com/AdmiralDS/react-ui/commit/778079e2a0ec731ab9a9466aad3ba3a8ec3a8210))

### [8.49.1](https://github.com/AdmiralDS/react-ui/compare/v8.49.0...v8.49.1) (2025-06-03)


### Bug Fixes

* **Accordion:** [#1599](https://github.com/AdmiralDS/react-ui/issues/1599) заголовок аккордиона переписан на div элемент для решения проблемы с dom nesting ([7b394e0](https://github.com/AdmiralDS/react-ui/commit/7b394e00dd288fa036d9e12c7446298417d2005c))
* **Field:** fix label selector ([7650659](https://github.com/AdmiralDS/react-ui/commit/765065908de5f29f084995a91b4de76e0e280584))

## [8.49.0](https://github.com/AdmiralDS/react-ui/compare/v8.48.0...v8.49.0) (2025-05-22)


### Features

* **Tag, Tags:** добавлена возможность отключать обводку тэга ([3ff495f](https://github.com/AdmiralDS/react-ui/commit/3ff495fb9ac200bfc0def24b0834c031d1b5528e))
* **TreeSelectField:** Добавлен компонент [#1784](https://github.com/AdmiralDS/react-ui/issues/1784) ([616bf26](https://github.com/AdmiralDS/react-ui/commit/616bf26e97d1c1719d6717912f4cac9d036e5771))


### Bug Fixes

* **PhoneNumberInput:** fix omitting 'value' and 'displayClearIcon' props ([69faac1](https://github.com/AdmiralDS/react-ui/commit/69faac1d5d0c1e5963ab08ce5f3f7711752fbc88))

## [8.48.0](https://github.com/AdmiralDS/react-ui/compare/v8.47.0...v8.48.0) (2025-05-19)


### Features

* **MultiInput:** добавлено свойство clearButtonPropsConfig для настройки кнопки очистки ([5127923](https://github.com/AdmiralDS/react-ui/commit/512792309ebb064aac56c9ccb87aa5cef2e320c4))
* **SliderRange:** [#938](https://github.com/AdmiralDS/react-ui/issues/938) add event parameter in onChange callback ([db005c7](https://github.com/AdmiralDS/react-ui/commit/db005c79a1eabcbe2451952f42bdcc85a0c72b7d))
* **TreeSelect:** Добавлен новый компонент с минимальным набором свойств. ([5a29069](https://github.com/AdmiralDS/react-ui/commit/5a29069f4dc61a7c9239b49c524c4665aea6715e))


### Bug Fixes

* **Select:** click on focus ring while in focus ([376c5ac](https://github.com/AdmiralDS/react-ui/commit/376c5aca09a63250d2b59c98a55a29699e40a9fa))
* **TextArea:** исправлены названия пропсов для передачи в styled контейнер ([9430151](https://github.com/AdmiralDS/react-ui/commit/943015148259b865629bb34f2d6d700544d0604a))

## [8.47.0](https://github.com/AdmiralDS/react-ui/compare/v8.46.0...v8.47.0) (2025-05-12)


### Features

* **NotificationItem:** добавлена возможность отключения обводки ([1c4d9a4](https://github.com/AdmiralDS/react-ui/commit/1c4d9a492693843f8b3107835a177b5de17b337e))

## [8.46.0](https://github.com/AdmiralDS/react-ui/compare/v8.45.1...v8.46.0) (2025-05-06)


### Features

* refactor and add adaptive fill in CardTabMenuHorizontal and TabMenuHorizontal ([5f152b0](https://github.com/AdmiralDS/react-ui/commit/5f152b041ba2caadae63c188c53d737c3fd86537))


### Bug Fixes

* **Checkbox:** [#1760](https://github.com/AdmiralDS/react-ui/issues/1760) доработаны стили состояния indeterminate для случаев disabled и readOnly ([a4dccab](https://github.com/AdmiralDS/react-ui/commit/a4dccab8e66b3692668fdd7f08b0c832b840cf02))
* **TabMenuHorizontalAdaptiveFill:** width underline active tab fixed ([a60be5a](https://github.com/AdmiralDS/react-ui/commit/a60be5a81e0703bffcc3b5fd91ff1b06bf202ee1))

### [8.45.1](https://github.com/AdmiralDS/react-ui/compare/v8.45.0...v8.45.1) (2025-04-23)

## [8.45.0](https://github.com/AdmiralDS/react-ui/compare/v8.44.1...v8.45.0) (2025-04-18)


### Features

* **ContentSwitcher:** add adaptive fill ([d3a4966](https://github.com/AdmiralDS/react-ui/commit/d3a49664c30752169b04d8eecad2de0ebce0c302))
* **Table:** [#1761](https://github.com/AdmiralDS/react-ui/issues/1761) OverflowMenu и иконки одиночных действий вынесены в отдельный столбец, визуально выделяемый тенью ([15829b7](https://github.com/AdmiralDS/react-ui/commit/15829b770a14fa21c3096a2fb6ed2f715ae7a945))

### [8.44.1](https://github.com/AdmiralDS/react-ui/compare/v8.44.0...v8.44.1) (2025-04-14)


### Bug Fixes

* **Select:** Исправлена ошибка в подгрузке данных при scroll, обновлен пример в storybook ([bda6129](https://github.com/AdmiralDS/react-ui/commit/bda61294eefd45a9e0f980c44f980d3ca90bae39)), closes [#1754](https://github.com/AdmiralDS/react-ui/issues/1754)
* **Select:** Исправлена ошибка отображения chip для  размера S ([640bccc](https://github.com/AdmiralDS/react-ui/commit/640bccca87421e3c0a1795e85b2fd7cc951d4f92)), closes [#1757](https://github.com/AdmiralDS/react-ui/issues/1757)

## [8.44.0](https://github.com/AdmiralDS/react-ui/compare/v8.43.0...v8.44.0) (2025-04-08)


### Features

* [#1725](https://github.com/AdmiralDS/react-ui/issues/1725) add secondary in HorizontalTabMenu and VerticalTabMenu ([fdc5516](https://github.com/AdmiralDS/react-ui/commit/fdc5516049e74579186b8cf6b82ad6f170584b02))
* [#1733](https://github.com/AdmiralDS/react-ui/issues/1733) add InputLine ([d9c9abb](https://github.com/AdmiralDS/react-ui/commit/d9c9abba231b092f1673713dcabe8cb6a4a6ef1c))
* **MultiInput:**  Добавлена возможность отображать иконки вначале и конце поля ([01bee40](https://github.com/AdmiralDS/react-ui/commit/01bee4038a0cb944fdc6ab1ae9761eb6b1d12e65)), closes [#1745](https://github.com/AdmiralDS/react-ui/issues/1745)
* Небольшая оптимизация для прогресс-баров ([d89c4a9](https://github.com/AdmiralDS/react-ui/commit/d89c4a91d1db2d3c9f4f973c24e42d50de13f5bb))


### Bug Fixes

* **Menu:** Убран лишний css mixin hideNativeScroll [#1732](https://github.com/AdmiralDS/react-ui/issues/1732) ([8902792](https://github.com/AdmiralDS/react-ui/commit/8902792acc23ab19cb7f83eaa789ec4c4c237a0e))
* **Select:** Исправлена работа свойства MinHeight [#1731](https://github.com/AdmiralDS/react-ui/issues/1731) ([85835f1](https://github.com/AdmiralDS/react-ui/commit/85835f1ba475fe3073c32af5b42ac8a8a94e7103))

## [8.43.0](https://github.com/AdmiralDS/react-ui/compare/v8.42.0...v8.43.0) (2025-04-02)


### Features

* **Table:** [#1671](https://github.com/AdmiralDS/react-ui/issues/1671) добавлен параметр headerPropsConfig для заголовка столбца ([b6bd640](https://github.com/AdmiralDS/react-ui/commit/b6bd64033882d809a20629f1d9cc06025d514d81))


### Bug Fixes

* **HorizontalTabs:** container must have some default positioning ([03636e2](https://github.com/AdmiralDS/react-ui/commit/03636e2c975acee6af99cd12e28cf04fae3d218c))

## [8.42.0](https://github.com/AdmiralDS/react-ui/compare/v8.41.0...v8.42.0) (2025-03-28)


### Features

* **CardTab:** [#1726](https://github.com/AdmiralDS/react-ui/issues/1726) изменен цвет бейджа ([94d2b96](https://github.com/AdmiralDS/react-ui/commit/94d2b96533ce930395da62c1aecb0c5cbb47ac1b))
* **TextArea:** добавлена опция копирования текста ([88fae8e](https://github.com/AdmiralDS/react-ui/commit/88fae8e85b688922d5334a2e5f1a0e5aff5da554))


### Bug Fixes

* **EditMode:** [#1736](https://github.com/AdmiralDS/react-ui/issues/1736) add editButtonPropsConfig ([224be86](https://github.com/AdmiralDS/react-ui/commit/224be869567f54bc686aaa22d3c2213fed2dd783))

## [8.41.0](https://github.com/AdmiralDS/react-ui/compare/v8.40.2...v8.41.0) (2025-03-24)


### Features

* **EditMode:** [#1669](https://github.com/AdmiralDS/react-ui/issues/1669) add propsConfig function for confirm and cancel buttons ([cf1935f](https://github.com/AdmiralDS/react-ui/commit/cf1935f2fa5c7d44ea2022a45dcc3c6040546045))
* **EditModeArea:** [#1669](https://github.com/AdmiralDS/react-ui/issues/1669) add propsConfig function for confirm and cancel buttons ([d23a5fe](https://github.com/AdmiralDS/react-ui/commit/d23a5fe407a445cb1d70a99e96f3785cbfe99a43))
* **Select:** [#1670](https://github.com/AdmiralDS/react-ui/issues/1670) add propsConfig function for clear and open buttons ([96e123e](https://github.com/AdmiralDS/react-ui/commit/96e123e11f3e444bb4f85a29a402531f83125d9c))

### [8.40.2](https://github.com/AdmiralDS/react-ui/compare/v8.40.1...v8.40.2) (2025-03-24)


### Bug Fixes

* **FilterTab:** fix scroll ([90550f6](https://github.com/AdmiralDS/react-ui/commit/90550f6a6a7468656df38478cbba689df97b4b92))

### [8.40.1](https://github.com/AdmiralDS/react-ui/compare/v8.40.0...v8.40.1) (2025-03-21)

## [8.40.0](https://github.com/AdmiralDS/react-ui/compare/v8.39.2...v8.40.0) (2025-03-20)


### Features

* add FilterTabs ([214c09b](https://github.com/AdmiralDS/react-ui/commit/214c09baccfe99b265cbfa778b31d57aece77b2c))


### Bug Fixes

* scroll jump ([5ba3a41](https://github.com/AdmiralDS/react-ui/commit/5ba3a4181ba47182ac89ccc9e08f908888685968))

### [8.39.2](https://github.com/AdmiralDS/react-ui/compare/v8.39.1...v8.39.2) (2025-03-18)


### Bug Fixes

* wrong default settings ([56484f6](https://github.com/AdmiralDS/react-ui/commit/56484f604e707f6562efd6ec312769f9210280f5))

### [8.39.1](https://github.com/AdmiralDS/react-ui/compare/v8.39.0...v8.39.1) (2025-03-18)


### Bug Fixes

* **Menu:** [#1715](https://github.com/AdmiralDS/react-ui/issues/1715) субменю теряет позицию при вертикальном скроле ([6f51358](https://github.com/AdmiralDS/react-ui/commit/6f513584a4dcb4d4d5f4baf875b37a904adece8a))
* **PaginationTwo:** fix typing for siblingCount and boundaryCount ([bf81f46](https://github.com/AdmiralDS/react-ui/commit/bf81f4603aa443a5fc9726c7adb2a0dfc606956f))

## [8.39.0](https://github.com/AdmiralDS/react-ui/compare/v8.38.0...v8.39.0) (2025-03-13)


### Features

* **Carousel:** [#1709](https://github.com/AdmiralDS/react-ui/issues/1709) add propsConfig function for prev/next buttons ([b79720d](https://github.com/AdmiralDS/react-ui/commit/b79720d1955602e4350a0c2448dda817c91e6bc6))
* **NotificationItem:** [#1711](https://github.com/AdmiralDS/react-ui/issues/1711) add propsConfig function for close button ([b4c3452](https://github.com/AdmiralDS/react-ui/commit/b4c345241a2cb97ab9782e0710563440599aea57))


### Bug Fixes

* **Carousel:** [#1698](https://github.com/AdmiralDS/react-ui/issues/1698) исправлен цвет ховера боковых кнопок ([d8316b9](https://github.com/AdmiralDS/react-ui/commit/d8316b97b19e5a32984e44ce32693baf3e8c1167))
* **NotificationItem:** [#1697](https://github.com/AdmiralDS/react-ui/issues/1697) расположение элементов внутри компонента обновлено в соответствии с макетом ([0569c3a](https://github.com/AdmiralDS/react-ui/commit/0569c3abc6fa47f704763b35c8555e135413104e))

## [8.38.0](https://github.com/AdmiralDS/react-ui/compare/v8.37.0...v8.38.0) (2025-03-07)


### Features

* **Modal, Drawer:** [#1672](https://github.com/AdmiralDS/react-ui/issues/1672) add propsConfig function for close button ([7fa325e](https://github.com/AdmiralDS/react-ui/commit/7fa325e2b2838d02a3c54d3371ea7c34febe2d51))


### Bug Fixes

* **MultiInput:** style readOnly fixed ([52be94e](https://github.com/AdmiralDS/react-ui/commit/52be94ec10db34a2b09c71013da4a5ddb9ad6594))

## [8.37.0](https://github.com/AdmiralDS/react-ui/compare/v8.36.0...v8.37.0) (2025-03-07)


### Features

* add MultiInput ([b4bd043](https://github.com/AdmiralDS/react-ui/commit/b4bd043abf07c25d40c3d331e653b12688816750))


### Bug Fixes

* **OptionGroup:** fix warnings and incorrect key and id use ([46baa6c](https://github.com/AdmiralDS/react-ui/commit/46baa6cdd3f001592db349636c05264c6970d7c9))

## [8.36.0](https://github.com/AdmiralDS/react-ui/compare/v8.35.0...v8.36.0) (2025-03-05)


### Features

* **PaginationTwo:** добавлен размер S ([95aee67](https://github.com/AdmiralDS/react-ui/commit/95aee67eafda0d74a57b0d7f8f8947dbaf226ddf))
* **PaginationTwo:** добавлена возможность работать с любым количеством страниц ([5ddef2c](https://github.com/AdmiralDS/react-ui/commit/5ddef2cfe76ab0c264784882d76f5811edaec122))
* **PaginationTwo:** добавлены пропсы siblingCount и boundaryCount ([3bf4e1e](https://github.com/AdmiralDS/react-ui/commit/3bf4e1e4b4a619b6543ccdc4b2302f1ba85814a4))


### Bug Fixes

* **Scrollbars:**  fix wrong scoped css vars use ([10851fb](https://github.com/AdmiralDS/react-ui/commit/10851fb8caceab2100c71646576f1e3e8efe7a9e))
* **Select:** исправлен размер шрифта сообщения, отображаемого при пустом наборе опций ([4c6d1c3](https://github.com/AdmiralDS/react-ui/commit/4c6d1c333423131add0c1674d94066b6d4cecbe9))

## [8.35.0](https://github.com/AdmiralDS/react-ui/compare/v8.34.1...v8.35.0) (2025-02-26)


### Features

* add CurrencyInput ([b6cb8bf](https://github.com/AdmiralDS/react-ui/commit/b6cb8bf220ce0ff53d130b3344a09212af2dc68d))


### Bug Fixes

* change disabled chips hover ([337d7c0](https://github.com/AdmiralDS/react-ui/commit/337d7c0de943cf378d978fb6ea54e96df412facd))
* typings export for select ([68c6066](https://github.com/AdmiralDS/react-ui/commit/68c6066c0cbfc3d1147b3f1a5e951ab0aa9aa412))

### [8.34.1](https://github.com/AdmiralDS/react-ui/compare/v8.34.0...v8.34.1) (2025-02-19)


### Bug Fixes

* disabledCopying warning in NumberInput ([a2aeab0](https://github.com/AdmiralDS/react-ui/commit/a2aeab0b6810259bc5be42df6e95d75841aae49b))
* Warning: A props object containing a "key" prop is being spread into JSX ([e328c79](https://github.com/AdmiralDS/react-ui/commit/e328c79ff8d62d74bc287e38474fefc76a1523a0))

## [8.34.0](https://github.com/AdmiralDS/react-ui/compare/v8.33.1...v8.34.0) (2025-02-11)


### Features

* **PaginationOne:** add configProps for buttons ([a3ed218](https://github.com/AdmiralDS/react-ui/commit/a3ed218a8060260895a72e56c3f656ba516c1831))
* **PaginationOne:** добавлен размер S ([03561c9](https://github.com/AdmiralDS/react-ui/commit/03561c94b6fd39e9bfbb046291d4f03cb985e0af))


### Bug Fixes

* **Select:** Исправлено tooltip не показывается, если компонент readOnly или disabled ([e8a80af](https://github.com/AdmiralDS/react-ui/commit/e8a80af49c074866d03bdb9bd0409f445239a4a4)), closes [#1604](https://github.com/AdmiralDS/react-ui/issues/1604)

### [8.33.1](https://github.com/AdmiralDS/react-ui/compare/v8.33.0...v8.33.1) (2025-02-07)


### Bug Fixes

* **DateInput:** fix bottom panel background color ([990c356](https://github.com/AdmiralDS/react-ui/commit/990c356be261d25515047ff1eec37e2526d702d1))

## [8.33.0](https://github.com/AdmiralDS/react-ui/compare/v8.32.0...v8.33.0) (2025-02-07)


### Features

* **DateInput:** добавлен prop renderBottomPanel ([8a0f74a](https://github.com/AdmiralDS/react-ui/commit/8a0f74a6f8f2437fed70117dfae09597ce808bab))
* **Slider:** [#1632](https://github.com/AdmiralDS/react-ui/issues/1632) добавлена опция включения тултипа ([967f0cd](https://github.com/AdmiralDS/react-ui/commit/967f0cda7eba048ce1c9a96ebd9239cbdf281486))
* **TimeInput:** добавлена возможность установки произвольных промежутков времени ([bd0f9c8](https://github.com/AdmiralDS/react-ui/commit/bd0f9c8cf2f3140f60908600c3f7617c51e5f557))


### Bug Fixes

* **SelectField:** Исправлено появление белых пропусков в списке опций ([d6ddcae](https://github.com/AdmiralDS/react-ui/commit/d6ddcae46f1b6b0d6cf5785ba45a10a84ccfeb78)), closes [#1617](https://github.com/AdmiralDS/react-ui/issues/1617)

## [8.32.0](https://github.com/AdmiralDS/react-ui/compare/v8.31.0...v8.32.0) (2025-02-04)


### Features

* add multiSearchSelect with add choose all button ([39629b6](https://github.com/AdmiralDS/react-ui/commit/39629b64b436c2fe51c93f9d7f6c9645f09a51af))
* **CardTab:** add hideBorder option ([a05a762](https://github.com/AdmiralDS/react-ui/commit/a05a7620b0407995f0aab6d033a462b3298452d9))
* **Divider:** добавлен новый компонент ([c5b5c13](https://github.com/AdmiralDS/react-ui/commit/c5b5c135dd4d77e0ffd063a408f4f20eab16cbdd))
* **Drawer:** [#1628](https://github.com/AdmiralDS/react-ui/issues/1628) отменено ограничение по минимальной ширине компонента ([b3bfcc6](https://github.com/AdmiralDS/react-ui/commit/b3bfcc69f4d29993f6c472d174abc1dc02a6181a))
* **Hint:** [#1630](https://github.com/AdmiralDS/react-ui/issues/1630) добавлен пример с размерами компонента и заданием кастомной ширины ([3e6f79e](https://github.com/AdmiralDS/react-ui/commit/3e6f79e9ab6e44dd81681a3cd140259443bcbda3))
* **Tag:** бэкграунды серого цвета заменены на прозрачности ([1d7f401](https://github.com/AdmiralDS/react-ui/commit/1d7f4013870a43cf03e64d04dd5968557871a4e5))


### Bug Fixes

* **Anchor:** исправлена высота селектора при многострочном отображении ([f9a3b15](https://github.com/AdmiralDS/react-ui/commit/f9a3b15773c95aa76f3a8d47631f83165e8e90dd))
* **Anchor:** прокинуты пропсы offsetTop и bounds ([a45adde](https://github.com/AdmiralDS/react-ui/commit/a45addebe9b538218a3076f76074ed89acd5bc5a))
* **Menu:** Fix hover effect does not disappear when the cursor is moved away from the menu [#1597](https://github.com/AdmiralDS/react-ui/issues/1597) ([a98536f](https://github.com/AdmiralDS/react-ui/commit/a98536fcd7a48a0f4f7167b3f32ef5bbec437a9b))
* **Select:** Исправлено пропадание курсора при выранном значении в режиме Multiple ([5de3ff4](https://github.com/AdmiralDS/react-ui/commit/5de3ff4251caad4e2391842ed50726979408e3b6))

## [8.31.0](https://github.com/AdmiralDS/react-ui/compare/v8.30.1...v8.31.0) (2025-01-29)


### Features

* **Anchor:** добавлен новый компонент Anchor ([da234cd](https://github.com/AdmiralDS/react-ui/commit/da234cd54bc8dde622d0112bf8bbc46a742ae27a))

### [8.30.1](https://github.com/AdmiralDS/react-ui/compare/v8.30.0...v8.30.1) (2025-01-28)


### Bug Fixes

* **Table:** fix problem with column jumping during drag drop ([ef53eab](https://github.com/AdmiralDS/react-ui/commit/ef53eab62d892033568c8009b5aa9357d5604d99))
* **Table:** fix shadow on sticky columns during scroll ([80e6899](https://github.com/AdmiralDS/react-ui/commit/80e689969db09b76decab7cc20bafe448a759912))

## [8.30.0](https://github.com/AdmiralDS/react-ui/compare/v8.29.4...v8.30.0) (2025-01-27)


### Features

* **Badge:** [#1606](https://github.com/AdmiralDS/react-ui/issues/1606) color variant light changed ([f829c97](https://github.com/AdmiralDS/react-ui/commit/f829c977266f4293872e9c70de96145a2fb7d1e5))
* **Table:** [#1549](https://github.com/AdmiralDS/react-ui/issues/1549) зона скролла распространяется теперь на всю таблицу, включая зону заголовков и тело таблицы ([b10c444](https://github.com/AdmiralDS/react-ui/commit/b10c4447b547153e62eaa7a59977d0dc3d8617da))

### [8.29.4](https://github.com/AdmiralDS/react-ui/compare/v8.29.3...v8.29.4) (2025-01-23)


### Bug Fixes

* **PaginationOne:** add virtual scroll option ([bf4b8fe](https://github.com/AdmiralDS/react-ui/commit/bf4b8fe23cfb1d9a2aac8b95f19551d4688740e8))

### [8.29.3](https://github.com/AdmiralDS/react-ui/compare/v8.29.2...v8.29.3) (2025-01-22)


### Bug Fixes

* **DateInput:** [#1616](https://github.com/AdmiralDS/react-ui/issues/1616) переход на следующий символ при вводе не осуществляется ([c3c1b29](https://github.com/AdmiralDS/react-ui/commit/c3c1b2902747a7926084f2d0f312c207fd0d5114))

### [8.29.2](https://github.com/AdmiralDS/react-ui/compare/v8.29.1...v8.29.2) (2025-01-14)


### Bug Fixes

* **ImageViewer:** исправлено обновление активной миниатюры в контроллируемом режиме ([3fa4a3e](https://github.com/AdmiralDS/react-ui/commit/3fa4a3e63ea209eadba7420b616bf5d5228e52bb))
* **Select:** Исправлена ошибка неправильного выбора значений при нажатии на enter ([6a27798](https://github.com/AdmiralDS/react-ui/commit/6a27798ec3a9ef623f872a054004755f4f26c034))

### [8.29.1](https://github.com/AdmiralDS/react-ui/compare/v8.29.0...v8.29.1) (2024-12-20)


### Bug Fixes

* **forwardRef:** correct wrong typings ([3ca7adb](https://github.com/AdmiralDS/react-ui/commit/3ca7adb07f46cdb9eb54ab97a8c84d78d00d4c3b))

## [8.29.0](https://github.com/AdmiralDS/react-ui/compare/v8.28.2...v8.29.0) (2024-12-08)


### Features

* **Carousel:** добавлена прокрутка свайпом ([5be04c0](https://github.com/AdmiralDS/react-ui/commit/5be04c0a08248583e97f05addbcb26a5ba4eef2d))


### Bug Fixes

* **Breadcrumbs:** [#1589](https://github.com/AdmiralDS/react-ui/issues/1589) исправлен баг с неправильным margin, в случае когда в компонент передана только одна крошка ([55b350e](https://github.com/AdmiralDS/react-ui/commit/55b350e014b649582a309c8aaeb9fc396d4d6519))
* **HorizontalTab, CardTab, VerticalTab:** id компонента не должно меняться при каждом ререндере ([15aa950](https://github.com/AdmiralDS/react-ui/commit/15aa950c0126ab90885effb3e59230a51c555a54))

### [8.28.2](https://github.com/AdmiralDS/react-ui/compare/v8.28.1...v8.28.2) (2024-11-28)


### Bug Fixes

* **Hint:** базовые html-атрибуты прокидываются непосредственно на элемент подсказки ([69859b5](https://github.com/AdmiralDS/react-ui/commit/69859b5075a85cab4baea694a08dca67c125824e))

### [8.28.1](https://github.com/AdmiralDS/react-ui/compare/v8.28.0...v8.28.1) (2024-11-22)


### Bug Fixes

* **ModalContent:** [#1583](https://github.com/AdmiralDS/react-ui/issues/1583) на react 17 + typescript 4 необходима дополнительная типизация children ([339a1b3](https://github.com/AdmiralDS/react-ui/commit/339a1b3d110461b3137ec5d9dfc82d4c07fc5896))

## [8.28.0](https://github.com/AdmiralDS/react-ui/compare/v8.27.0...v8.28.0) (2024-11-22)


### Features

* **Select:** Добавлено свойство clearInputValueAfterSelect, отвечающее за очистку поля ввода после выбора элемента. По умолчанию значение true ([2911262](https://github.com/AdmiralDS/react-ui/commit/2911262df127cf6cf5e5c4738b2e455566986dbc)), closes [#1550](https://github.com/AdmiralDS/react-ui/issues/1550)


### Bug Fixes

* **Select:** Исправлена логика отображения опций в состоянии hovered и preselected ([3a18eec](https://github.com/AdmiralDS/react-ui/commit/3a18eec252f1ebcd0277c6f4f356d939b08967da)), closes [#1566](https://github.com/AdmiralDS/react-ui/issues/1566)

## [8.27.0](https://github.com/AdmiralDS/react-ui/compare/v8.26.0...v8.27.0) (2024-11-14)


### Features

* **Table:** [#1568](https://github.com/AdmiralDS/react-ui/issues/1568) добавлены колбеки onColumnDragEnd и onRowDragEnd, срабатывающие при завершении drag drop ([25e5bc6](https://github.com/AdmiralDS/react-ui/commit/25e5bc6b9f3efe40ae35347c634f6b97c338f462))
* **Theme:** [#1577](https://github.com/AdmiralDS/react-ui/issues/1577) в темной теме изменены значения css переменных  Neutral 00 и Neutral 05 ([44b3736](https://github.com/AdmiralDS/react-ui/commit/44b3736c4597613149ff200255df6fa241850eda))
* **theme:** изменен токен 'Opacity/Modal' в светлой теме ([7a06839](https://github.com/AdmiralDS/react-ui/commit/7a068390f92bde15e80d47885b949c8447b903ba))
* **TooltipHOC:** добавлен dimension для Tooltip ([081be87](https://github.com/AdmiralDS/react-ui/commit/081be87b2e163e0f9e31b9f2da58188ab2b5abe0))


### Bug Fixes

* **ImageViewer:** исправлена анимация ([fe6ef32](https://github.com/AdmiralDS/react-ui/commit/fe6ef32a83e4bb0f8787825ceea30f7f9dcb7458))
* **ImageViewer:** при зуме колесиком мыши страница внизу не должна прокручиваться ([e0b69c6](https://github.com/AdmiralDS/react-ui/commit/e0b69c6e1fb98dff20747773e80fc9457e5699c6))
* **ImageViewer:** размер тултипов изменен на S ([3f6b5cb](https://github.com/AdmiralDS/react-ui/commit/3f6b5cbaa67baacb4b6f2eca7cdf6462a3133dfe))

## [8.26.0](https://github.com/AdmiralDS/react-ui/compare/v8.25.4...v8.26.0) (2024-11-01)


### Features

* **Chips:** добавлен вариант с Badge и кнопкой Close ([d5b9751](https://github.com/AdmiralDS/react-ui/commit/d5b97510864ef0a872d35797c65b108209d15b4f))
* **ImageViewer:** добавлен новый компонент ([20bb501](https://github.com/AdmiralDS/react-ui/commit/20bb50151c1db03531903f791230d233e190c446))
* **theme:** в темной теме изменены токены Neutral 00 и Neutral 05 ([4b63780](https://github.com/AdmiralDS/react-ui/commit/4b637803b9d0ef345b5c876decd298a30df1011b))


### Bug Fixes

* **Toggle:** fix slider position ([a3e9af0](https://github.com/AdmiralDS/react-ui/commit/a3e9af0982a77b69f697661cf84d1714a4163fb6))

### [8.25.4](https://github.com/AdmiralDS/react-ui/compare/v8.25.3...v8.25.4) (2024-10-30)


### Bug Fixes

* **Menu:** [#1555](https://github.com/AdmiralDS/react-ui/issues/1555) срабатывает автоскролл при ховере над задизейбленной опцией ([fec09c3](https://github.com/AdmiralDS/react-ui/commit/fec09c3b9b5800cd15bcce70e1b86fff21fe4a57))
* **TextArea:** [#1556](https://github.com/AdmiralDS/react-ui/issues/1556) кнопка очистки должна быть видимой только при заполненном поле ([7bb09a5](https://github.com/AdmiralDS/react-ui/commit/7bb09a51b72a9c29003669bc21d1ae510ea68fc6))

### [8.25.3](https://github.com/AdmiralDS/react-ui/compare/v8.25.2...v8.25.3) (2024-10-28)


### Bug Fixes

* **BadgeDot:** [#1552](https://github.com/AdmiralDS/react-ui/issues/1552) исправлен баг с отсутствием размеров у компонента ([51733f7](https://github.com/AdmiralDS/react-ui/commit/51733f77abb292f1958f647488e92d2706e512b0))

### [8.25.2](https://github.com/AdmiralDS/react-ui/compare/v8.25.1...v8.25.2) (2024-10-22)


### Bug Fixes

* **Modal:** [#1545](https://github.com/AdmiralDS/react-ui/issues/1545) контейнер модалки должен быть максимальной ширины, даже если он пустой ([3cfa981](https://github.com/AdmiralDS/react-ui/commit/3cfa981d354065363da27279502475e4a8469004))

### [8.25.1](https://github.com/AdmiralDS/react-ui/compare/v8.25.0...v8.25.1) (2024-10-18)

## [8.25.0](https://github.com/AdmiralDS/react-ui/compare/v8.24.2...v8.25.0) (2024-10-15)


### Features

* **NumberInput:** [#1540](https://github.com/AdmiralDS/react-ui/issues/1540) добавлена возможность скрытия пробелов после префикса и перед суффиксом ([1d6947f](https://github.com/AdmiralDS/react-ui/commit/1d6947fab99db68f415d5ed1cea1977940533b32))


### Bug Fixes

* **Menu:** [#1539](https://github.com/AdmiralDS/react-ui/issues/1539) дважды проходит клик по MenuItemWithCheckbox ([9596c4c](https://github.com/AdmiralDS/react-ui/commit/9596c4cc3bede4ab9566c531629ed676facb339c))

### [8.24.2](https://github.com/AdmiralDS/react-ui/compare/v8.24.1...v8.24.2) (2024-10-11)


### Bug Fixes

* **Table:** [#1451](https://github.com/AdmiralDS/react-ui/issues/1451) исправлен баг с возникающими скачками при drag and drop столбцов ([e68113e](https://github.com/AdmiralDS/react-ui/commit/e68113ebde7ce877f3419071cf64d330cdceacf5))

### [8.24.1](https://github.com/AdmiralDS/react-ui/compare/v8.24.0...v8.24.1) (2024-10-04)


### Bug Fixes

* [#1514](https://github.com/AdmiralDS/react-ui/issues/1514) убран референс на глобальный объект window ([d85af45](https://github.com/AdmiralDS/react-ui/commit/d85af452d9054482313b2f369208431f065eb78e))
* **CharacterCounter:** [#1534](https://github.com/AdmiralDS/react-ui/issues/1534) если коэффициэнт появления индикатора установлен в 0, то индикатор должен быть всегда видимым ([7d1a938](https://github.com/AdmiralDS/react-ui/commit/7d1a938259f8d049343d8baa22f6e54825dddbea))
* **Table:** [#1519](https://github.com/AdmiralDS/react-ui/issues/1519) дефолтное значение для filterMenuAlignSelf изменено на auto ([6babc98](https://github.com/AdmiralDS/react-ui/commit/6babc98078cac204ebf6864f286f3830dd22faa3))
* **Table:** [#1519](https://github.com/AdmiralDS/react-ui/issues/1519) фоновый цвет серых хедера и строк таблицы изменён на группу Neutral ([41c7dbb](https://github.com/AdmiralDS/react-ui/commit/41c7dbb068de2c52ff449bf1b3d04b65843e33ca))

## [8.24.0](https://github.com/AdmiralDS/react-ui/compare/v8.23.0...v8.24.0) (2024-10-02)


### Features

* **List:** [#1414](https://github.com/AdmiralDS/react-ui/issues/1414) добавлены компоненты OrderedList и UnorderedList ([f78a68e](https://github.com/AdmiralDS/react-ui/commit/f78a68e52b3b8b1c2d2da3589298b271f38c054e))
* **List:** [#1521](https://github.com/AdmiralDS/react-ui/issues/1521) добавлена возможность кастомизации маркеров через параметр markerCssMixin ([e8b3bd0](https://github.com/AdmiralDS/react-ui/commit/e8b3bd0efd784c6d22b2f5d01bc649c328870ff8))
* **Select:** Добавлена опциональная возможность ограниченная высоты компонента состоянии multiple ([7c607f8](https://github.com/AdmiralDS/react-ui/commit/7c607f871ea369c47896552bc072f276d328d709)), closes [#1305](https://github.com/AdmiralDS/react-ui/issues/1305)
* **Select:** Добавлена опциональная возможность отображения выбранных опций вверху списка для режима multiple ([7351a3b](https://github.com/AdmiralDS/react-ui/commit/7351a3be52aacdd4b4bbef037f29fab413d25354)), closes [#1484](https://github.com/AdmiralDS/react-ui/issues/1484)
* **Tree:** Не реагирует на изменения, если в дочерних элементах есть чекбокс со статусом disabled ([c3b58eb](https://github.com/AdmiralDS/react-ui/commit/c3b58eb450d473deb2816280bffe164eeb3649d7)), closes [#1523](https://github.com/AdmiralDS/react-ui/issues/1523)

## [8.23.0](https://github.com/AdmiralDS/react-ui/compare/v8.22.0...v8.23.0) (2024-09-23)


### Features

* **Typography:** добавлен миксин для стандартных HTML тэгов ([eb3416a](https://github.com/AdmiralDS/react-ui/commit/eb3416a2cb718fea3f7f98b1494c5a2d9f35fcfa))


### Bug Fixes

* **Menu:** [#1515](https://github.com/AdmiralDS/react-ui/issues/1515) выпадающее меню иногда позиционируется неверно ([bbe8766](https://github.com/AdmiralDS/react-ui/commit/bbe8766ccf05b0ff1d8cb368e4993af09c7145bf))
* **Menu:** [#1516](https://github.com/AdmiralDS/react-ui/issues/1516) перестал работать параметр menuMaxHeight ([c04ab70](https://github.com/AdmiralDS/react-ui/commit/c04ab70367d9265a8eb612fc785dc95356f8fc5a))

## [8.22.0](https://github.com/AdmiralDS/react-ui/compare/v8.21.0...v8.22.0) (2024-09-19)


### Features

* **Button:** обновлено состояние Loading ([309047f](https://github.com/AdmiralDS/react-ui/commit/309047fb9e9683852cedca6ba8e77a82c2fb32d5))
* **DateInput:** обновлено состояние Loading ([870e716](https://github.com/AdmiralDS/react-ui/commit/870e71686296bf97ea99222e0ec5273111f8bf61))
* **FileItem:** обновлено состояние disabled ([9e4fc91](https://github.com/AdmiralDS/react-ui/commit/9e4fc91fa96b48b43c6293db088951413b7a1285))
* **PhoneNumberInput:** обновлено состояние Loading ([25a4857](https://github.com/AdmiralDS/react-ui/commit/25a485776a41eb71360cc005190c6a6b049b976c))
* **Select:** обновлено состояние Loading ([e62ecdc](https://github.com/AdmiralDS/react-ui/commit/e62ecdcbff462a1c9fb512025557f85bcfbf7e78))
* **TextInput:** обновлено состояние Loading ([16f2bfa](https://github.com/AdmiralDS/react-ui/commit/16f2bfa9d116b907ac7b9c8d32ad0f8824e8b4e9))


### Bug Fixes

* **FileInput:** [#1510](https://github.com/AdmiralDS/react-ui/issues/1510) не фильтрует список файлов при Drag&Drop ([9a66922](https://github.com/AdmiralDS/react-ui/commit/9a66922e55d116e44d870ff155aa6ac33674201c))
* **NumberInput:** [#1500](https://github.com/AdmiralDS/react-ui/issues/1500) блокируются кнопки +- при иннициализации компонента ([f6b25fa](https://github.com/AdmiralDS/react-ui/commit/f6b25fa4e708b445ea4cb3554e47641a6df438f5))
* **NumberInput:** [#1505](https://github.com/AdmiralDS/react-ui/issues/1505) добавлен createInputHandler ([1dd3c49](https://github.com/AdmiralDS/react-ui/commit/1dd3c49a5920adfb4510d307ed83ea6a2c2b8cdf))
* **Three:** [#1507](https://github.com/AdmiralDS/react-ui/issues/1507) чекбокс не отцентрирован вертикально ([61057b6](https://github.com/AdmiralDS/react-ui/commit/61057b6a669d363690e39197753238573795e294))
* **TreeNode:** обновлено состояние disabled ([fdca896](https://github.com/AdmiralDS/react-ui/commit/fdca896d72a110ae6606cb177f2ae60d082b873c))

## [8.21.0](https://github.com/AdmiralDS/react-ui/compare/v8.20.0...v8.21.0) (2024-09-17)


### Features

* **Menu:** [#1501](https://github.com/AdmiralDS/react-ui/issues/1501) добавить возможность отключать выбор опции через нажатие на пробел или Enter ([aa1d374](https://github.com/AdmiralDS/react-ui/commit/aa1d37439e826a7abbefc2438f160e55348ea5f5))
* **PhoneNumberInput:** Добавлен функционал placeholder для компонента ([83f6010](https://github.com/AdmiralDS/react-ui/commit/83f60109d714ed44556ecb7cb53d2bddd2e775f4)), closes [#1483](https://github.com/AdmiralDS/react-ui/issues/1483)
* **Table:** [#1480](https://github.com/AdmiralDS/react-ui/issues/1480) фоновый цвет серых хедера и строк таблицы изменён на группу Opacity ([8e0bb6b](https://github.com/AdmiralDS/react-ui/commit/8e0bb6b25d8e49929f465c9bf34c161109b63d24))


### Bug Fixes

* **DateInput:** [#1495](https://github.com/AdmiralDS/react-ui/issues/1495) некорректное поведение при попытке набора буквы ([6ba2be6](https://github.com/AdmiralDS/react-ui/commit/6ba2be6204f2a5517b0b998801515a079fc110e9))
* **IconButton:** [#1497](https://github.com/AdmiralDS/react-ui/issues/1497) исправлен баг с невидимыми иконками в сторибуке ([3060fdf](https://github.com/AdmiralDS/react-ui/commit/3060fdf31602fa537a52528a84105b378f7dbd20))

## [8.20.0](https://github.com/AdmiralDS/react-ui/compare/v8.19.0...v8.20.0) (2024-09-13)


### Features

* **Chips:** фоновый цвет при appearance=filled изменен на группу Opacity ([13306db](https://github.com/AdmiralDS/react-ui/commit/13306db45c639080a2377b3aad32f789071a3628))
* **Theme:** добавлен новый токен "Opacity Neutral 4%" ([bb2430c](https://github.com/AdmiralDS/react-ui/commit/bb2430ca827d8ebdd60c85305db97e66743c8f67))
* **Theme:** обновлены токены палитры в группах Neutral и Special ([317fee9](https://github.com/AdmiralDS/react-ui/commit/317fee9e43e2210ff990df38e3f563d2b8b1ac9a))


### Bug Fixes

* **Chips:** исправлены размеры при appearance=outlined ([3872c4d](https://github.com/AdmiralDS/react-ui/commit/3872c4d313c24b603d1bb30425ba4a8be7feaf83))

## [8.19.0](https://github.com/AdmiralDS/react-ui/compare/v8.18.1...v8.19.0) (2024-09-12)


### Features

* **Carousel:** добавлен новый компонент ([f76d679](https://github.com/AdmiralDS/react-ui/commit/f76d679e9df74c53853c8c40a680c53921d0f2a4))
* **DropdownContainer:** [#1359](https://github.com/AdmiralDS/react-ui/issues/1359) добавлены варианты позиционирования дропдауна для случаев с ограниченным размером экрана и скроллом ([f488246](https://github.com/AdmiralDS/react-ui/commit/f4882461b23b42dd331f305447057bdacf16a353))
* **Scrollbar:** добавлен Scrollbar в Menu ([5481ec6](https://github.com/AdmiralDS/react-ui/commit/5481ec6cef6b7b16244fb4378962dece4c3151d5))


### Bug Fixes

* **Scrollbar:** native Safari scrollbar still visible ([3faceb7](https://github.com/AdmiralDS/react-ui/commit/3faceb7779f7b0836989024cbdf98ef23975fe28))
* **Select:** Исправлены несоответствия дизайну по результатам дизайн-ревью ([225e684](https://github.com/AdmiralDS/react-ui/commit/225e6846022ee6601fabf20252d960e3d5d3015c)), closes [#1461](https://github.com/AdmiralDS/react-ui/issues/1461)
* **TabMenuHorizontal, CardTabMenuHorizontal, TabMenuIcon:** add resize observer for hidden container ([1410c15](https://github.com/AdmiralDS/react-ui/commit/1410c152ae1b7f26b9ccab9bfd31c6c23bf762f6))

### [8.18.1](https://github.com/AdmiralDS/react-ui/compare/v8.18.0...v8.18.1) (2024-09-04)


### Bug Fixes

* **Menu:** Исправлена ошибка открытия и позиционирования дочернего меню при наведении мышки. ([481ebe4](https://github.com/AdmiralDS/react-ui/commit/481ebe40a49623991d110f070d77092f5759d587))
* **PaginationOne:** [#1474](https://github.com/AdmiralDS/react-ui/issues/1474) исправлен размер кнопок со стрелками ([b29b74a](https://github.com/AdmiralDS/react-ui/commit/b29b74a50d4812fdf8d576d9d7476dd514912fea))

## [8.18.0](https://github.com/AdmiralDS/react-ui/compare/v8.17.0...v8.18.0) (2024-09-03)


### Features

* **SegmentedControl:** [#1432](https://github.com/AdmiralDS/react-ui/issues/1432) добавлен новый компонент SegmentedControl ([c3610ae](https://github.com/AdmiralDS/react-ui/commit/c3610aef9bd35688412eba2c442fed33b2f218d2))


### Bug Fixes

* **FileInput:** [#1459](https://github.com/AdmiralDS/react-ui/issues/1459) панели выбранных файлов должны быть одного размера по ширине ([2469eee](https://github.com/AdmiralDS/react-ui/commit/2469eee5efc107db8d4f5392a4f14d08c0c378a8))
* **Hint:** [#1471](https://github.com/AdmiralDS/react-ui/issues/1471) иногда не отображается иконка хинта ([6b5d6fd](https://github.com/AdmiralDS/react-ui/commit/6b5d6fd7f67becf0f5c08a1e5edd2bb9363e3578))

## [8.17.0](https://github.com/AdmiralDS/react-ui/compare/v8.16.0...v8.17.0) (2024-08-30)


### Features

* **Multibutton:** добавлен пропс disabledMainButton для избирательного запрещения только MainButton ([afd8150](https://github.com/AdmiralDS/react-ui/commit/afd815012334158bea48f64065aefc234b25dc97))


### Bug Fixes

* **GlobalSearch:**  [#1464](https://github.com/AdmiralDS/react-ui/issues/1464) hover в меню не должен приводить к изменению значения в поле ввода ([5638d53](https://github.com/AdmiralDS/react-ui/commit/5638d53d300a643266044f50a2cf6ba2a5fdf2da))
* **Table:** [#1438](https://github.com/AdmiralDS/react-ui/issues/1438) исправлено поведение горизонтального скролла при смене количества столбцов ([e3b42c6](https://github.com/AdmiralDS/react-ui/commit/e3b42c69177cb03b15db5e156bdd60c0696aa19f))
* typings of any ([7f9301e](https://github.com/AdmiralDS/react-ui/commit/7f9301ed5ce69dcda9513fae72ce96b64be9fcb4))

## [8.16.0](https://github.com/AdmiralDS/react-ui/compare/v8.15.0...v8.16.0) (2024-08-22)


### Features

* **DateInput, NumberInput, SuggestInput, TextArea, TimeInput:** icons помечен deprecated, добавлен iconsAfter ([2eb1245](https://github.com/AdmiralDS/react-ui/commit/2eb124538ba6f8c47c38a155466749d9027c8d78))
* **InputEx:** добавлена функция включения иконки слева ([67bd518](https://github.com/AdmiralDS/react-ui/commit/67bd518630a6484f6363cbe881fc107752ffa90b))
* **TextInput:** добавлена функция включения иконки слева ([cda2ef8](https://github.com/AdmiralDS/react-ui/commit/cda2ef88b619b3ac85712216b35bcf9dbe72740b))


### Bug Fixes

* **MultiButton:** [#1444](https://github.com/AdmiralDS/react-ui/issues/1444) исправлен баг с неправильной шириной разделителя между кнопками ([c5dd15c](https://github.com/AdmiralDS/react-ui/commit/c5dd15cdd7863f650623708380d6034999f6ad75))
* **Spinner:** [#1448](https://github.com/AdmiralDS/react-ui/issues/1448) некоректное отображение в styled-components v5 ([803d170](https://github.com/AdmiralDS/react-ui/commit/803d170986002bbd498ed026eb1a0cd46d88005a))

## [8.15.0](https://github.com/AdmiralDS/react-ui/compare/v8.14.0...v8.15.0) (2024-08-20)


### Features

* **CarouselSlider:** добавлен новый компонент ([7f59649](https://github.com/AdmiralDS/react-ui/commit/7f59649eb7d0b0f88602334b27dcd869ef28199a))


### Bug Fixes

* **PaginationOne:** номер страницы синхронизирован с выпадающим меню ([cafb476](https://github.com/AdmiralDS/react-ui/commit/cafb476cc02ca48c5fc528e7221a6e81aa473e23))
* **TextInput:**  [#1442](https://github.com/AdmiralDS/react-ui/issues/1442)  запрет на выделение текста при установке пропсы disableCopying ([555e91d](https://github.com/AdmiralDS/react-ui/commit/555e91d290f25b6ba4a491369eb3045ab808c505))

## [8.14.0](https://github.com/AdmiralDS/react-ui/compare/v8.13.0...v8.14.0) (2024-08-16)


### Features

* **CardTabMenuHorizontal:** добавлен пример с боковыми отступами ([32e5611](https://github.com/AdmiralDS/react-ui/commit/32e56110a770eb3c33a9422a5f576372715b481d))
* **Menu:** rowCount используется только для определения количества отображаемых в меню опций ([a41a808](https://github.com/AdmiralDS/react-ui/commit/a41a808ec8261fa80e3dcc30509e771c8d1d6273))

## [8.13.0](https://github.com/AdmiralDS/react-ui/compare/v8.12.0...v8.13.0) (2024-08-12)


### Features

* **ActionBar:** add new component ([5257f13](https://github.com/AdmiralDS/react-ui/commit/5257f13501103c6fc3fd4862a07bbb8f1257aec7))
* **ButtonGroup:** [#1358](https://github.com/AdmiralDS/react-ui/issues/1358) добавлен компонент ButtonGroup ([dda87a2](https://github.com/AdmiralDS/react-ui/commit/dda87a28f3115172d9c705e62dd30c9ed4d2cf45))

## [8.12.0](https://github.com/AdmiralDS/react-ui/compare/v8.11.0...v8.12.0) (2024-08-08)


### Features

* **IconButtonGroup:** [#1357](https://github.com/AdmiralDS/react-ui/issues/1357) add component IconButtoGroup ([93969c8](https://github.com/AdmiralDS/react-ui/commit/93969c8071733eec709e47c852b59be2bd61def5))

## [8.11.0](https://github.com/AdmiralDS/react-ui/compare/v8.10.2...v8.11.0) (2024-08-05)


### Features

* **Avatar:** добавлен вариант XXS ([8f3ba00](https://github.com/AdmiralDS/react-ui/commit/8f3ba005925cd87c41a34ba47e901c229ff3f6d1))
* **TabCloseIconButton:** добавлен коллбэк на закрытие вкладки ([77f5c08](https://github.com/AdmiralDS/react-ui/commit/77f5c0886c75327e9534eaac45f00cb06ef760e0))


### Bug Fixes

* **AvatarGroup, AvatarActivityGroup:** размер добавлен в зависимости ([f7c26a7](https://github.com/AdmiralDS/react-ui/commit/f7c26a7de5c2c277adf462156f22e4cdb753e5f8))
* **TabMenuVertical:** обновление вкладок после удаления ([6e7e26d](https://github.com/AdmiralDS/react-ui/commit/6e7e26df32c3c3b9df3385f498c2612473296ae3))

### [8.10.2](https://github.com/AdmiralDS/react-ui/compare/v8.10.1...v8.10.2) (2024-07-30)


### Bug Fixes

* **Select:**  [#1422](https://github.com/AdmiralDS/react-ui/issues/1422) Select - в состоянии readonly не должен редактироваться через клавиатуру ([ac98241](https://github.com/AdmiralDS/react-ui/commit/ac9824176c18b2f8f5c2a5f0afcf0b0aeaff48ab))

### [8.10.1](https://github.com/AdmiralDS/react-ui/compare/v8.10.0...v8.10.1) (2024-07-24)

## [8.10.0](https://github.com/AdmiralDS/react-ui/compare/v8.9.0...v8.10.0) (2024-07-23)


### Features

* **CardTabMenuHorizontal:** добавлена возможность добавления и удаления вкладок ([24f2f56](https://github.com/AdmiralDS/react-ui/commit/24f2f56a0de5b17fbae3810a7a9e479efbea3985))
* **TabMenuHorizontal:** добавлена возможность добавления и удаления вкладок ([934bbfc](https://github.com/AdmiralDS/react-ui/commit/934bbfce80f6b6a304d85e61c11a7b114f660289))
* **TabMenuVertical:** добавлена возможность добавления и удаления вкладок ([580afa9](https://github.com/AdmiralDS/react-ui/commit/580afa96ff3a09dd0647d9db030176432e7e098b))


### Bug Fixes

* **Table:** [#1346](https://github.com/AdmiralDS/react-ui/issues/1346) исправлено поведение OverflowMenu при скролле - если кнопка меню при скролле становится невидима, то меню должно закрыться ([e82d0b4](https://github.com/AdmiralDS/react-ui/commit/e82d0b46478e81e5190848ba200ad4ebda66c431))

## [8.9.0](https://github.com/AdmiralDS/react-ui/compare/v8.8.0...v8.9.0) (2024-07-16)


### Features

* **CardTabMenuHorizontal:** добавлен вариант CardTabMenuHorizontal ([cbf4dd0](https://github.com/AdmiralDS/react-ui/commit/cbf4dd00016fac1c87dfab126b0f629c3d68f0e4))
* **Tree:** добавлены обработчики событий onCheckedChange и onExpandedChange ([2b5002a](https://github.com/AdmiralDS/react-ui/commit/2b5002ad6d1a7aeee60307277e95fba9a6d092d2)), closes [#1401](https://github.com/AdmiralDS/react-ui/issues/1401)

## [8.8.0](https://github.com/AdmiralDS/react-ui/compare/v8.7.0...v8.8.0) (2024-07-12)


### Features

* **DropMenu:** параметр alignMenuRef помечен как Deprecated ([04c854f](https://github.com/AdmiralDS/react-ui/commit/04c854f8d4f348c968b8855875f2e67b9ce786c7))
* **GlobalSearch:** параметр alignDropRef помечен как Deprecated ([e4f49ea](https://github.com/AdmiralDS/react-ui/commit/e4f49ea8f10d1530c5e35ff34a182c850765f675))
* **InputEx:** параметр alignDropRef помечен как Deprecated ([eb873be](https://github.com/AdmiralDS/react-ui/commit/eb873be3346a0a5381d3839f350431a4126bad12))
* **MenuButton:** удален проп displayAsSquare ([0dd4cf7](https://github.com/AdmiralDS/react-ui/commit/0dd4cf736bca2cf0a2326b7b896c4fe39a4fb342))
* **Select:** параметр portalTargetRef помечен как Deprecated ([744f3ce](https://github.com/AdmiralDS/react-ui/commit/744f3ce19f8158ca8ef04e44e901e1071f3bf584))
* **SuggestInput:** параметр portalTargetRef помечен как Deprecated ([e601b6e](https://github.com/AdmiralDS/react-ui/commit/e601b6e4d110d1c4f821a6e2be9faf52596ffc88))


### Bug Fixes

* **Table:** [#1387](https://github.com/AdmiralDS/react-ui/issues/1387) исправлен баг с морганием ExpandedRow ([ee25ccf](https://github.com/AdmiralDS/react-ui/commit/ee25ccf5297eb1ef139e30574a45ab7fe61f6533))

## [8.7.0](https://github.com/AdmiralDS/react-ui/compare/v8.6.0...v8.7.0) (2024-07-09)


### Features

* **Button:** добавлен вариант tertiary ([e46057e](https://github.com/AdmiralDS/react-ui/commit/e46057eff6cb14510c9120699e2c7079dd2e0ef1))
* **Colors:** добавлены новые токены Opacity ([ff34e28](https://github.com/AdmiralDS/react-ui/commit/ff34e28609ba5f3b148a8545600e7b9503be5951))
* **Flex:** добавлена возможность введения необходимых значений свойств rowGap и columnGap ([ac69427](https://github.com/AdmiralDS/react-ui/commit/ac69427bf2d739dc54fd91131250430c7283878d))
* **MenuButton:** добавлен вариант tertiary ([9ffe459](https://github.com/AdmiralDS/react-ui/commit/9ffe4598975a84853426b4bdb4914d1c1f5d2835))
* **MultiButton:** добавлен вариант tertiary ([98415f1](https://github.com/AdmiralDS/react-ui/commit/98415f1c6ec5b70fcc5837eaee4a26688912cb58))
* **PaginationOne:**  use Button tertiary instead of custom ([7fde055](https://github.com/AdmiralDS/react-ui/commit/7fde0557d61b6d903ea8b9e3dfe18e336d997fb5))


### Bug Fixes

* **Field:** исправлена ширина label при displayInline ([442f91e](https://github.com/AdmiralDS/react-ui/commit/442f91ebd9732043603fbd665360ca235b90de42))
* **Table:** [#1376](https://github.com/AdmiralDS/react-ui/issues/1376) исправлен тип курсора в заголовках таблицы ([4646372](https://github.com/AdmiralDS/react-ui/commit/46463729a1a92f31503dc99f7811d4acbcfa3e90))
* **TextInput:** [#1310](https://github.com/AdmiralDS/react-ui/issues/1310) focus should stay in input on clear button click ([d57ca64](https://github.com/AdmiralDS/react-ui/commit/d57ca6427e39a5a8f338263a93653f856b746479))

## [8.6.0](https://github.com/AdmiralDS/react-ui/compare/v8.5.0...v8.6.0) (2024-07-03)


### Features

* **Colors:** добавлены новые токены Opacity ([1c21ea1](https://github.com/AdmiralDS/react-ui/commit/1c21ea152987167738b92f42507cc21c91aa8e43))
* **Table:** [#845](https://github.com/AdmiralDS/react-ui/issues/845) добавлен функционал виртуального скролла для строк с динамической высотой ([11ce091](https://github.com/AdmiralDS/react-ui/commit/11ce0915a00eafd14360179d569c7dd839add9b1))

## [8.5.0](https://github.com/AdmiralDS/react-ui/compare/v8.4.8...v8.5.0) (2024-07-02)


### Features

* **TabMenuHorizontal,HorizontalTabs,TabMenuVertical,TabMenuIcon:** добавлены новые компоненты TabMenu ([2a92b42](https://github.com/AdmiralDS/react-ui/commit/2a92b4243c0c1302926728103fa0d6778aeba95c))
* **TabMenu:** компонент помечен как deprecated ([d7fadf6](https://github.com/AdmiralDS/react-ui/commit/d7fadf68c79ab9fd718949d34eb0a86c37298dbe))

### [8.4.8](https://github.com/AdmiralDS/react-ui/compare/v8.4.7...v8.4.8) (2024-07-01)


### Bug Fixes

* **SuggestField:** [#1362](https://github.com/AdmiralDS/react-ui/issues/1362) не показывается счётчик введённых символов ([72065f4](https://github.com/AdmiralDS/react-ui/commit/72065f4af98dc3968a32e67c2cdfce7dde6d9130))
* **SuggestInput:** [#1368](https://github.com/AdmiralDS/react-ui/issues/1368) в контролируемом режиме onChange не срабатывает ([b41301b](https://github.com/AdmiralDS/react-ui/commit/b41301b5a66f1e791762f6fdfc1e07c1f450d2e7))

### [8.4.7](https://github.com/AdmiralDS/react-ui/compare/v8.4.6...v8.4.7) (2024-06-21)

### [8.4.6](https://github.com/AdmiralDS/react-ui/compare/v8.4.5...v8.4.6) (2024-06-14)


### Bug Fixes

* **Table:** [#1343](https://github.com/AdmiralDS/react-ui/issues/1343) изменено именование css переменных внутри таблицы, описано правило маппинга данных в документации ([f5b6b54](https://github.com/AdmiralDS/react-ui/commit/f5b6b5416d9fc82ec520ae720819b7ead79daab1))

### [8.4.5](https://github.com/AdmiralDS/react-ui/compare/v8.4.4...v8.4.5) (2024-06-07)

### [8.4.4](https://github.com/AdmiralDS/react-ui/compare/v8.4.3...v8.4.4) (2024-06-07)


### Bug Fixes

*  [#1344](https://github.com/AdmiralDS/react-ui/issues/1344) перестали отображаться иконки фильтров ([34b9f02](https://github.com/AdmiralDS/react-ui/commit/34b9f0250c7123b0c6041b4d30981b5c25b8eada))

### [8.4.3](https://github.com/AdmiralDS/react-ui/compare/v8.4.2...v8.4.3) (2024-06-06)


### Bug Fixes

* **Breadcrumbs:** [#1349](https://github.com/AdmiralDS/react-ui/issues/1349) исправлен баг с отображением мобильной версии компонента ([9e55beb](https://github.com/AdmiralDS/react-ui/commit/9e55bebd6dfae6e688102694079e8d7df5cb8ab4))

### [8.4.2](https://github.com/AdmiralDS/react-ui/compare/v8.4.1...v8.4.2) (2024-05-30)


### Bug Fixes

* **TextAria:** [#1341](https://github.com/AdmiralDS/react-ui/issues/1341)  при включении иконки очистки скролл становится не доступен для курсора мыши ([ccd32ef](https://github.com/AdmiralDS/react-ui/commit/ccd32ef47bfaf2574f9c2c6d98387c58b9e4b186))

### [8.4.1](https://github.com/AdmiralDS/react-ui/compare/v8.4.0...v8.4.1) (2024-05-17)


### Bug Fixes

* **Table:** [#1332](https://github.com/AdmiralDS/react-ui/issues/1332) исправлен баг с некорректным позиционированием меню фильтрации ([4acc6a2](https://github.com/AdmiralDS/react-ui/commit/4acc6a2f35ae1b78b3ef7e800cd72e33069b352c))

## [8.4.0](https://github.com/AdmiralDS/react-ui/compare/v8.3.1...v8.4.0) (2024-05-14)


### Features

* **FileInput:** добавлено определение формата файла CSV ([3751652](https://github.com/AdmiralDS/react-ui/commit/3751652cb871433b44966c7563324a0f06f40434))
* **GroupActionsPane:** [#1329](https://github.com/AdmiralDS/react-ui/issues/1329) добавлен параметр renderSettingsMenu с возможностью закрытия меню при клике на элемент внутри меню, параметр settingsMenu помечен как deprecated ([68b7bd5](https://github.com/AdmiralDS/react-ui/commit/68b7bd5ce38c0cf309c7654cc731155d67877a42))

### [8.3.1](https://github.com/AdmiralDS/react-ui/compare/v8.3.0...v8.3.1) (2024-05-07)


### Bug Fixes

* **Table:** [#1290](https://github.com/AdmiralDS/react-ui/issues/1290) исправлен баг с virtualScroll и сбрасыванием горизонтального скролла ([0d3c388](https://github.com/AdmiralDS/react-ui/commit/0d3c3887be3cb3b6509a5cf902f17e822eeecf07))
* **Table:** [#1322](https://github.com/AdmiralDS/react-ui/issues/1322) исправлено типизирование RowAction ([7b8e469](https://github.com/AdmiralDS/react-ui/commit/7b8e469a93a906862d1d629e6514a481a35fc8bc))

## [8.3.0](https://github.com/AdmiralDS/react-ui/compare/v8.2.0...v8.3.0) (2024-05-03)


### Features

* **Table:** добавлен параметр showBorders, отвечающий за отображение границ между ячейками и обводки всей таблицы ([a6a7a92](https://github.com/AdmiralDS/react-ui/commit/a6a7a923446fb985d7862515f7965c9dda2eed27))


### Bug Fixes

* **CharacterCounter:** [#1317](https://github.com/AdmiralDS/react-ui/issues/1317) InputField - character counter must update on state change ([1eabdb4](https://github.com/AdmiralDS/react-ui/commit/1eabdb41039e9348e9bee0de33b06492b947b9e0))

## [8.2.0](https://github.com/AdmiralDS/react-ui/compare/v8.1.1...v8.2.0) (2024-04-27)


### Features

* **Badge:** добавлен стилизованный Badge для кнопок ([d43536e](https://github.com/AdmiralDS/react-ui/commit/d43536ec11f7d6ed4421d2ce6ed2efd6357b8836))


### Bug Fixes

* **Table:** исправлен баг с ResizeObserver loop ([fe692a8](https://github.com/AdmiralDS/react-ui/commit/fe692a8c636d9ec207177748bb2040de63c1c819))

### [8.1.1](https://github.com/AdmiralDS/react-ui/compare/v8.1.0...v8.1.1) (2024-04-16)


### Bug Fixes

* **TagMenu, TextButtonMenu:** [#1301](https://github.com/AdmiralDS/react-ui/issues/1301) renderBottomPanel пропса должна попадать на внутренний DropMenu компонент ([569cad2](https://github.com/AdmiralDS/react-ui/commit/569cad282a5a0ee12d1117500b0a8d3fb2c112b2))

## [8.1.0](https://github.com/AdmiralDS/react-ui/compare/v8.0.3...v8.1.0) (2024-04-15)


### Features

* **FileInput:** добавлен формат файла ZIP ([ab9fd46](https://github.com/AdmiralDS/react-ui/commit/ab9fd46d786f9900bfed2e0ecf68f5c504d082e8))

### [8.0.3](https://github.com/AdmiralDS/react-ui/compare/v8.0.2...v8.0.3) (2024-04-10)


### Bug Fixes

* **TabMenu:** [#1296](https://github.com/AdmiralDS/react-ui/issues/1296) изменена логика пересчета видимых табов ([9cb84e9](https://github.com/AdmiralDS/react-ui/commit/9cb84e935420b2ee3aa9fc24cbc0d582c863544f))

### [8.0.2](https://github.com/AdmiralDS/react-ui/compare/v8.0.1...v8.0.2) (2024-04-06)


### Bug Fixes

* **Breadcrumbs:** исправлен момент со скачками верстки при первоначальном рендере ([9206373](https://github.com/AdmiralDS/react-ui/commit/9206373a7259f4b4ca0121bb18ce3b55650f9c01))
* **Breadcrumbs:** исправлены внутренние отступы в компоненте ([86da102](https://github.com/AdmiralDS/react-ui/commit/86da102f746c8f23b15c783068d72c9c42af264a))

### [8.0.1](https://github.com/AdmiralDS/react-ui/compare/v8.0.0...v8.0.1) (2024-04-03)

## [8.0.0](https://github.com/AdmiralDS/react-ui/compare/v7.15.0...v8.0.0) (2024-03-27)


### ⚠ BREAKING CHANGES

* **NumberInput, SliderInput, SliderRange:** в компонентах удалены значения по умолчанию для параметров placeholder, prefix, suffix
* **Slider:** в Slider удалены значения по умолчанию для параметров decimal и thousand. Если параметры decimal и thousand не заданы, то их значения определяются согласно локали (в русской локали это символы запятой и пробела соответственно)
* **SliderInput, SliderRange:** в компонентах удалено значение по умолчанию для параметра thousand, и добавлен новый параметр decimal. Если параметры thousand и decimal не заданы, то их значения определяются согласно локали (в русской локали это символы запятой и пробела соответственно)
* **NumberInput:** в NumberInput удалены значения по умолчанию для параметров decimal и thousand. Если данные параметры не заданы, их значения определяются согласно локали (в русской локали это символы запятой и пробела соответственно). В утилите clearValue параметр decimal теперь равен запятой по умолчанию

### Features

* **NumberInput:** добавлен функционал автозамены десятичного разделителя, н-р, при decimal равным запятой, введенная точка автоматически заменяется на запятую ([cb9ac67](https://github.com/AdmiralDS/react-ui/commit/cb9ac671f62eda0e67bee2641908c3ceb4299807))


### Bug Fixes

* **PhoneNumberInput:** Исправлено смещение иконки флага при изменении line-height на контейнере ([a49203e](https://github.com/AdmiralDS/react-ui/commit/a49203e93394bdf7eb375f56c0fdde76843d29ee)), closes [#1043](https://github.com/AdmiralDS/react-ui/issues/1043)


* **NumberInput, SliderInput, SliderRange:** в компонентах удалены значения по умолчанию для параметров placeholder, prefix, suffix ([04b8bd8](https://github.com/AdmiralDS/react-ui/commit/04b8bd815304e7a01b1b06d3ff7afb25355dc0ed))
* **NumberInput:** в NumberInput удалены значения по умолчанию для параметров decimal и thousand. Если данные параметры не заданы, их значения определяются согласно локали (в русской локали это символы запятой и пробела соответственно). В утилите clearValue параметр decimal теперь равен запятой по умолчанию ([b75534f](https://github.com/AdmiralDS/react-ui/commit/b75534faac5b50872a8b9b0845cd5cc6906029ea))
* **SliderInput, SliderRange:** в компонентах удалено значение по умолчанию для параметра thousand, и добавлен новый параметр decimal. Если параметры thousand и decimal не заданы, то их значения определяются согласно локали (в русской локали это символы запятой и пробела соответственно) ([98b348f](https://github.com/AdmiralDS/react-ui/commit/98b348f0b7bc619c6f38b2cfe61c2fe8dbf17fb4))
* **Slider:** в Slider удалены значения по умолчанию для параметров decimal и thousand. Если параметры decimal и thousand не заданы, то их значения определяются согласно локали (в русской локали это символы запятой и пробела соответственно) ([128e09b](https://github.com/AdmiralDS/react-ui/commit/128e09b711631416970d1691576e64647b9b5c6b))

## [7.15.0](https://github.com/AdmiralDS/react-ui/compare/v7.14.2...v7.15.0) (2024-03-25)


### Features

* **CSS Custom Props:** добавлена дополнительная возможность стилизации компонентов с помощью css custom props (css variables), подробнее в документации storybook ([f69665f](https://github.com/AdmiralDS/react-ui/commit/f69665f5088b9f6120a6dfcc4c07e0e5ec84dc62))


### Bug Fixes

* **Firefox:** computedStyleMap не имплементирован в firefox ([3f8335e](https://github.com/AdmiralDS/react-ui/commit/3f8335e35c8560a9e61188de36e4d96a3760b638))
* **Typography:** удалены старые deprecated компоненты со стилями типографики ([4a84e27](https://github.com/AdmiralDS/react-ui/commit/4a84e27d35490ba69cbccf889ebcd274c60ae8f9))

### [7.14.2](https://github.com/AdmiralDS/react-ui/compare/v7.14.1...v7.14.2) (2024-03-22)


### Bug Fixes

* **AvatarGrop:** бесконечный ререндер при минимальных размерах блока ([2bdc6a5](https://github.com/AdmiralDS/react-ui/commit/2bdc6a5eae00a81e61625750878affcc87237fb3))
* **Button:** remove "pointer-events: none" in disabled/loading/skeleton state ([f604334](https://github.com/AdmiralDS/react-ui/commit/f604334435b9c4be16313b6fbd80bcde4994e235))
* **FloatingButton:** remove "pointer-events: none" in disabled ([4d70387](https://github.com/AdmiralDS/react-ui/commit/4d703870fd0efd143df4a7f86f9a698517d1749c))
* **IconButton:** remove "pointer-events: none" in disabled ([752b407](https://github.com/AdmiralDS/react-ui/commit/752b4076d92e55dc1bd90ebce6b9c441f18ce7c3))
* **IconPlacement:** remove "pointer-events: none" in disabled ([22621e7](https://github.com/AdmiralDS/react-ui/commit/22621e7b883cbda27c8f645407caafaec554a3cc))
* **Link:** remove "pointer-events: none" in disabled ([4d32706](https://github.com/AdmiralDS/react-ui/commit/4d327063eee4013a4651f0a546b278a50add3d22))

### [7.14.1](https://github.com/AdmiralDS/react-ui/compare/v7.14.0...v7.14.1) (2024-03-20)


### Bug Fixes

* Инвалидное состояние компонента должно отображаться только через статус или после манипуляции пользователем (required) ([5d71c78](https://github.com/AdmiralDS/react-ui/commit/5d71c78a9112bdfe06b18f1b0c876d8e32a350b4))

## [7.14.0](https://github.com/AdmiralDS/react-ui/compare/v7.13.0...v7.14.0) (2024-03-20)


### Features

* **EditModeArea:** add new component ([0ea9e26](https://github.com/AdmiralDS/react-ui/commit/0ea9e26ca147c63fc27c1f857d1acc8f867e2a35))
* **EditModeAreaField:** add new component ([b25a70a](https://github.com/AdmiralDS/react-ui/commit/b25a70a00b5dd12d9c4595f9973a9a1e2ba133ae))


### Bug Fixes

* **EditMode:** fix multiline view ([3999429](https://github.com/AdmiralDS/react-ui/commit/399942920c9ad1070362e9eb124443ff10b5dd63))
* **EditMode:** fix padding in view mode ([4ce88e7](https://github.com/AdmiralDS/react-ui/commit/4ce88e70c8f151dd8c3fb1901fa36611d25427db))
* **EditMode:** fix padding-left ([0151e3f](https://github.com/AdmiralDS/react-ui/commit/0151e3f8de5ecd9ee39da22ebbbd6241f068ed46))

## [7.13.0](https://github.com/AdmiralDS/react-ui/compare/v7.12.2...v7.13.0) (2024-03-07)


### Features

* **Hint:** add preventFocusSteal ([31cd160](https://github.com/AdmiralDS/react-ui/commit/31cd16025f4224af18d3748a2da7f49d6cfaf9a8))

### [7.12.2](https://github.com/AdmiralDS/react-ui/compare/v7.12.1...v7.12.2) (2024-03-01)


### Bug Fixes

* add missing spaces ([d023faf](https://github.com/AdmiralDS/react-ui/commit/d023faf559b80d56324c92b9f139d7da30f538c0))

### [7.12.1](https://github.com/AdmiralDS/react-ui/compare/v7.12.0...v7.12.1) (2024-02-22)


### Bug Fixes

* **Breadcrumbs:** исправлено некорректное поведение иконок-разделителей ([5aca901](https://github.com/AdmiralDS/react-ui/commit/5aca901a34811a8a4124f9ae91e37d76ea16aac6))
* **NumberInput:** исправлен механизм ввода цифр в дробной части ([2e71ed2](https://github.com/AdmiralDS/react-ui/commit/2e71ed233c31d7dfca66a2875bd3194f79e89e06))

## [7.12.0](https://github.com/AdmiralDS/react-ui/compare/v7.11.1...v7.12.0) (2024-02-12)


### Features

* **GroupActionsPane:** replace Checkbox with CheckboxField ([1b735a8](https://github.com/AdmiralDS/react-ui/commit/1b735a8a726186767f9e47b4f48e2340de9e44ad))
* **Table:** replace Checkbox with CheckboxField ([6eee1a2](https://github.com/AdmiralDS/react-ui/commit/6eee1a2ec3eb890c289e0b909c34c445992590c8))


### Bug Fixes

* **Calendar:** пересчет дат ведется в локальной таймзоне и при парсинге или форматировании там зона переносится в UTC без трансформации даты ([2f70b2a](https://github.com/AdmiralDS/react-ui/commit/2f70b2a479b7be8e9632c96160c81b260d826bcc))

### [7.11.1](https://github.com/AdmiralDS/react-ui/compare/v7.11.0...v7.11.1) (2024-02-07)


### Bug Fixes

* **Theme:** typography стало токенами объекта темы ([c422aa1](https://github.com/AdmiralDS/react-ui/commit/c422aa13ab4c478d16dadf8ab4bc7f24373b2be4))
* two value syntax may break in older browsers ([d38d4c6](https://github.com/AdmiralDS/react-ui/commit/d38d4c6b896c3ee931daed614e11fea9ea803a23))
* Пересчет падингов контента модалки должен происходить сразу при появлении ([3d064f8](https://github.com/AdmiralDS/react-ui/commit/3d064f88568d4649dff979332a64d61922af9e98))

## [7.11.0](https://github.com/AdmiralDS/react-ui/compare/v7.10.0...v7.11.0) (2024-02-07)


### Features

* **Breadcrumbs:** для хлебных крошек добавлен параметр iconStart, позволяющий задавать иконку слева от отекста крошки ([2283272](https://github.com/AdmiralDS/react-ui/commit/228327230a720210bd70e2a73802c7465c1be605))
* **MenuItemWithCheckbox:** replace Checkbox with CheckboxField ([0a8c2aa](https://github.com/AdmiralDS/react-ui/commit/0a8c2aa883477ccbff27317415a7efd914009dc6))


### Bug Fixes

* **Badge:** исправлена ошибка с выравниванием контента в бейдже ([5d471c6](https://github.com/AdmiralDS/react-ui/commit/5d471c69c954f352b4111af71a45ceb9e4b35da4))
* **DateInput:** сравнение дат должно приводить к коннсистентному результату ([d8dc984](https://github.com/AdmiralDS/react-ui/commit/d8dc984e76a86e3b33be125b63ac964422dec720))
* **Storybook:** изменен пример выбора месяца для DateInput ([8d8ddb7](https://github.com/AdmiralDS/react-ui/commit/8d8ddb7afd2cb3c00de8788852bc34b1dfdab38e))
* **TreeNode:** fix Checkbox hover when TreeNode is hovered ([a0722fb](https://github.com/AdmiralDS/react-ui/commit/a0722fb3a0a6d6c643fd1e67772a624ec0618ddf))

## [7.10.0](https://github.com/AdmiralDS/react-ui/compare/v7.9.2...v7.10.0) (2024-01-31)


### Features

* **BadgeDot:** добавлен компонент BadgeDot ([9458ea4](https://github.com/AdmiralDS/react-ui/commit/9458ea46ce957397e1c30c0563ac5a6d4ae4357b))
* **FloatingButton:** добавлены компоненты FloatingButton и FloatingButtonMenu ([89163a5](https://github.com/AdmiralDS/react-ui/commit/89163a5c7522ea7983a5937f3e3a23e194f40cad))


### Bug Fixes

* circular dependency ([93fbde6](https://github.com/AdmiralDS/react-ui/commit/93fbde638c5bd6a372a3a04e96df19e59920ef97))
* **NumberInput:** Значение 0 не должно приводить к блокировки кнопок +- ([423778b](https://github.com/AdmiralDS/react-ui/commit/423778bb1cb50e8a1d47cd40abdd8c62c4854d46))

### [7.9.2](https://github.com/AdmiralDS/react-ui/compare/v7.9.1...v7.9.2) (2024-01-29)

### [7.9.1](https://github.com/AdmiralDS/react-ui/compare/v7.9.0...v7.9.1) (2024-01-25)


### Bug Fixes

* remove RuleSet, fix typings for T, Link, ContentSwitcherItemButton ([9a93121](https://github.com/AdmiralDS/react-ui/commit/9a931216af0961ea5579598ac911c1bc7f377c00))

## [7.9.0](https://github.com/AdmiralDS/react-ui/compare/v7.8.4...v7.9.0) (2024-01-19)


### Features

* **Chips:** add iconStart/iconEnd props ([34e829c](https://github.com/AdmiralDS/react-ui/commit/34e829cca5a17bb4b61025748f6dcd9baef858f7))


### Bug Fixes

* стили при перетаскивания файла над областью инпута ([a0b4c31](https://github.com/AdmiralDS/react-ui/commit/a0b4c31a37506eae096775b5eef7bfd654501f22))

### [7.8.4](https://github.com/AdmiralDS/react-ui/compare/v7.8.3...v7.8.4) (2024-01-09)


### Bug Fixes

* **Slider:** значения слайдера не должны выходить за диапазон ([2e945ff](https://github.com/AdmiralDS/react-ui/commit/2e945ff1ca3528534b1c917dff8d9fee8d1b95a0))

### [7.8.3](https://github.com/AdmiralDS/react-ui/compare/v7.8.2...v7.8.3) (2024-01-09)


### Bug Fixes

* **SliderInput:** проверка на выход из диапазона значений должна проводиться после вычисления ([9309be1](https://github.com/AdmiralDS/react-ui/commit/9309be110e385e8fa93779d2a81fb4e684d4731a))
* **Table:** при showRowsActions равным true в заголовке таблицы, над иконками действий, перекрытие подложкой не происходит ([f606b3f](https://github.com/AdmiralDS/react-ui/commit/f606b3fd0bde082e605f117aabafbd497a5772ee))
* **TimeInput:** редактирование поля не должно приводить к неожиданным результатам ([506f419](https://github.com/AdmiralDS/react-ui/commit/506f4196201fd44579a0707063198e977e28a542))

### [7.8.2](https://github.com/AdmiralDS/react-ui/compare/v7.8.1...v7.8.2) (2023-12-20)

### [7.8.1](https://github.com/AdmiralDS/react-ui/compare/v7.8.0...v7.8.1) (2023-12-20)


### Bug Fixes

* **Drawer:** падинги должны пересчитываться корректно при использовании зума ([f3f1596](https://github.com/AdmiralDS/react-ui/commit/f3f1596ebce8bad5847fb35c8edc91141ae5ec3d))

## [7.8.0](https://github.com/AdmiralDS/react-ui/compare/v7.7.0...v7.8.0) (2023-12-19)


### Features

* **GlobalSearch:** добавлен компонент GlobalSearch ([1ede321](https://github.com/AdmiralDS/react-ui/commit/1ede32101dc75529cd81dc1618ffdf934a7301be))


### Bug Fixes

* **MenuButton:** pass renderTopPanel prop ([19fe0fd](https://github.com/AdmiralDS/react-ui/commit/19fe0fde09894dc9d880b3789eefc7eeaf43e270))
* **Menu:** on arrow down change active ID ([ca6303f](https://github.com/AdmiralDS/react-ui/commit/ca6303fce946b25ae7ba70c62862a9f6e7557c2a))
* **Select:** Исправлена проблема редера опций при использовании внешней фильтрации ([215bb23](https://github.com/AdmiralDS/react-ui/commit/215bb23ae66abf3ddd9a9e8ed4625389b87fb8b5)), closes [#1186](https://github.com/AdmiralDS/react-ui/issues/1186)

## [7.7.0](https://github.com/AdmiralDS/react-ui/compare/v7.6.1...v7.7.0) (2023-12-12)


### Features

* **PhoneNumberInput:** Добавлены коды недостающих стран ([13ac8f2](https://github.com/AdmiralDS/react-ui/commit/13ac8f2fb811f55c4b26aa3bf05525280e6778f5)), closes [#1201](https://github.com/AdmiralDS/react-ui/issues/1201)

### [7.6.1](https://github.com/AdmiralDS/react-ui/compare/v7.6.0...v7.6.1) (2023-12-09)


### Bug Fixes

* **Modal:** контент модального окна не должен прыгать при изменении масштаба ([1002390](https://github.com/AdmiralDS/react-ui/commit/100239093909b3e5a8b5575f46cf23692154bd84))

## [7.6.0](https://github.com/AdmiralDS/react-ui/compare/v7.5.1...v7.6.0) (2023-12-09)


### Features

* **Checkbox:** add press state ([999d125](https://github.com/AdmiralDS/react-ui/commit/999d125cf7562fddbc2b5ef57d4d46d85d85cbe1))
* **CheckboxField:** add press state ([70da626](https://github.com/AdmiralDS/react-ui/commit/70da62682b665165e15d05fa6db43c98197320cc))
* **RadioButton:** add press state ([7e218e4](https://github.com/AdmiralDS/react-ui/commit/7e218e4349f97d348c078832c120247a472c04f9))
* **Table:** добавлен функционал drag and drop для строк таблицы ([ffa0979](https://github.com/AdmiralDS/react-ui/commit/ffa0979efb94fb59d58762b8bc618e4064f64191))
* **Toggle:** add press state ([520d242](https://github.com/AdmiralDS/react-ui/commit/520d242396f1653d6af8d4c26d03ff03fb475fbc))


### Bug Fixes

* **Modal:** Появление скрола не должно приводить к переполнению стека ([f878d94](https://github.com/AdmiralDS/react-ui/commit/f878d949f5a054463838c3ab51bd7b8c312c69d3))
* **Table:** исправлен баг с окрашиванием иконок внутри заголовков столбцов при ховере ([abb6245](https://github.com/AdmiralDS/react-ui/commit/abb624565cce0b938e5ce25a5caca439c3fb3292))

### [7.5.1](https://github.com/AdmiralDS/react-ui/compare/v7.5.0...v7.5.1) (2023-12-06)


### Bug Fixes

* убраны зависимости из раздела dependencies ([3c1989b](https://github.com/AdmiralDS/react-ui/commit/3c1989b88244b2f7b88356795a10a6752a701d0c))

## [7.5.0](https://github.com/AdmiralDS/react-ui/compare/v7.4.1...v7.5.0) (2023-11-24)


### Features

* **Select:** В режиме multiple убран функционал показа выбранных опций при ховере над счетчиком. ([72136d5](https://github.com/AdmiralDS/react-ui/commit/72136d53fcbe06b4b4555b253075e23429df15d3)), closes [#1155](https://github.com/AdmiralDS/react-ui/issues/1155)
* **TimePicker:** Изменено поведение при клике по полю ввода, находящемуся не в фокусе: курсор устанавливается в первую незаполненную позицию. ([a816099](https://github.com/AdmiralDS/react-ui/commit/a816099de8e2c05b6b0aa51464382fe5a98f7b15)), closes [#827](https://github.com/AdmiralDS/react-ui/issues/827)
* **Tooltip:** add dimension S ([1323402](https://github.com/AdmiralDS/react-ui/commit/1323402521fba1d5c04a671c40bd7c822c9faf04))


### Bug Fixes

* **TextButton:** события для тултипа должны быть доступны в disabled состоянии ([746eec4](https://github.com/AdmiralDS/react-ui/commit/746eec4a4ec69b5b3a7fdb52e117913d34eaff77))

### [7.4.1](https://github.com/AdmiralDS/react-ui/compare/v7.4.0...v7.4.1) (2023-11-10)


### Bug Fixes

* **SliderInput:** исправлен баг, связанный с отсутствием автокоррекции введенного значения, если значение выходит за пределы диапазона minValue-maxValue ([8de2dd0](https://github.com/AdmiralDS/react-ui/commit/8de2dd0fe37238488661ee7953f929493864786f))
* **TabMenu:** Исправлена ошибка, связанная со сбросом выбранного пункта на начальный при масштабировании интерфейса. ([54cdec4](https://github.com/AdmiralDS/react-ui/commit/54cdec40c051eae836174244c8c7dcb1b022265f)), closes [#1125](https://github.com/AdmiralDS/react-ui/issues/1125)

## [7.4.0](https://github.com/AdmiralDS/react-ui/compare/v7.3.0...v7.4.0) (2023-11-03)


### Features

* **Accordion:** add press state ([c0dab63](https://github.com/AdmiralDS/react-ui/commit/c0dab63d55e0212a11bdb796b9bc0061d1090709))
* **Chips:** add press state ([d0ae0a0](https://github.com/AdmiralDS/react-ui/commit/d0ae0a0e6c485c70a2b9a51973402f4092790a8e))
* **ContentSwitcher:** add press state ([84756bb](https://github.com/AdmiralDS/react-ui/commit/84756bbb8f610e25fdfbefc0af8f1514d8bd7047))
* **PaginationOne:** add press state ([cb3584c](https://github.com/AdmiralDS/react-ui/commit/cb3584ca016c95052ba111f253e63b733e8411ee))


### Bug Fixes

* **Table:** при перетаскивании (drag and drop) столбцы меняются местами в момент, когда курсор заходит на область соседнего столбца ([0b25427](https://github.com/AdmiralDS/react-ui/commit/0b254276be2e7340124f87704a2d6406e588729d))
* **Table:** при перетаскивании колонок используется системный курсор вместо прежних иконок ([e6e327f](https://github.com/AdmiralDS/react-ui/commit/e6e327f740330d6fc86743ec92da87803f3e5ff0))

## [7.3.0](https://github.com/AdmiralDS/react-ui/compare/v7.2.0...v7.3.0) (2023-10-24)


### Features

* **Badge:** change padding in size M ([e658b8e](https://github.com/AdmiralDS/react-ui/commit/e658b8ea60b8bb5ae7e99d316fbfaf7bd4f48d73))


### Bug Fixes

* **Menu:** Исправлено закрытие дочерних меню при клике за пределами открытых меню. ([cc824a9](https://github.com/AdmiralDS/react-ui/commit/cc824a9cd5ae442c00aa8c8be19c717d0c221f4f)), closes [#1122](https://github.com/AdmiralDS/react-ui/issues/1122)

## [7.2.0](https://github.com/AdmiralDS/react-ui/compare/v7.1.0...v7.2.0) (2023-10-19)


### Features

* **Menu:** Добавлен компонент для заголовка категории CategoryMenuItem, примеры с категориями приведены в соответствие с требованиями ДС ([8e8fb30](https://github.com/AdmiralDS/react-ui/commit/8e8fb3053edb14ff18b373e3f7bdf3950a55b247))


### Bug Fixes

* **Select:** Внешний вид и поведение чипсов в режиме multiple приведены в соответствие дизайну ([3a985ea](https://github.com/AdmiralDS/react-ui/commit/3a985ea7315df95a4b88a2027d47591fef926f6c)), closes [#1149](https://github.com/AdmiralDS/react-ui/issues/1149)
* **Tree:** убраны лишние ререндеры при наведении на элементы ([352aaac](https://github.com/AdmiralDS/react-ui/commit/352aaac053de759bde6584d5aa53a4a2bcacaeec)), closes [#1130](https://github.com/AdmiralDS/react-ui/issues/1130)

## [7.1.0](https://github.com/AdmiralDS/react-ui/compare/v7.0.0...v7.1.0) (2023-10-14)


### Features

* **FileInputField:** stop passing deprecated props to FileInput ([7d825dd](https://github.com/AdmiralDS/react-ui/commit/7d825dd7793bdf6f0c387e8931a3a220a6b8ac62))
* **FileInput:** mark status props as deprecated ([d6d77e9](https://github.com/AdmiralDS/react-ui/commit/d6d77e97c06659d911a4f245f9e18c29180f926f))
* **PseudoIcon, PseudoText:** поддержка styled-components v6 ([dae95d6](https://github.com/AdmiralDS/react-ui/commit/dae95d6ded03cb87774340756da947ba793c6f7f))
* **Select:** добавлена возможность получения дата атрибутов опции при попытке удаления чипса ([fd93e4d](https://github.com/AdmiralDS/react-ui/commit/fd93e4dcc495c45a0def492f9a3f28fc87e1c47a)), closes [#1144](https://github.com/AdmiralDS/react-ui/issues/1144)


### Bug Fixes

* **Button:** добавлено свойство max-width для контента кнопки ([57bb44a](https://github.com/AdmiralDS/react-ui/commit/57bb44a21bdf687e9bb8a4da1c3d9aa2631c0521))
* **Toggle:** События клика должны обрабатываться через компонет чекбокса ([e6e7b1d](https://github.com/AdmiralDS/react-ui/commit/e6e7b1d2e891d6bd802e23d5bcaf1136e8815ae7))

## [7.0.0](https://github.com/AdmiralDS/react-ui/compare/v6.3.0...v7.0.0) (2023-10-04)


### ⚠ BREAKING CHANGES

* https://github.com/styled-components/styled-components/releases/tag/v6.0.0

### Features

* поддержка styled-components v6 ([6795cff](https://github.com/AdmiralDS/react-ui/commit/6795cff59a93d100ed6e71aebf1ad81660c72466))


### Bug Fixes

* **Table:** исправлен баг с ограничением максимальной высоты строки детализации (expandedRowRender) ([6cf7bf1](https://github.com/AdmiralDS/react-ui/commit/6cf7bf1cbc561abb34164c6e90720603d90c3fdd))

## [6.3.0](https://github.com/AdmiralDS/react-ui/compare/v6.2.0...v6.3.0) (2023-09-27)

### Features

- **Menu:** добавлена возможность использовать виртуальный скролл в многоуровневом меню ([4085af3](https://github.com/AdmiralDS/react-ui/commit/4085af3c94c81eed0ddcb8e28ec64733a9745048)), closes [#1073](https://github.com/AdmiralDS/react-ui/issues/1073)

## [6.2.0](https://github.com/AdmiralDS/react-ui/compare/v6.1.1...v6.2.0) (2023-09-20)

### Features

- **Select:** добавлена возможность передавать data-attribute для dropDownContainer и Menu ([cc8f242](https://github.com/AdmiralDS/react-ui/commit/cc8f242d2557cb72f331f51794fe8f6d794da4cd)), closes [#1117](https://github.com/AdmiralDS/react-ui/issues/1117)
- **Table:** добавлен параметр type для колонки таблицы ([a26be32](https://github.com/AdmiralDS/react-ui/commit/a26be32621393a2980babfefb698db1f9fa056ad))
- **Table:** добавлены новые data-атрибуты и класснеймы для ячеек с чекбоксами и иконками стрелок ([42ef538](https://github.com/AdmiralDS/react-ui/commit/42ef538022ea487f26cac02fd2262475dadd33f8))

### Bug Fixes

- **Menu:** Исправлена ошибка с "подвисанием" подменю при скролле ([0b574e4](https://github.com/AdmiralDS/react-ui/commit/0b574e48100db0e6c2a4793dccb0e889b79884ab)), closes [#1095](https://github.com/AdmiralDS/react-ui/issues/1095)

### [6.1.1](https://github.com/AdmiralDS/react-ui/compare/v6.1.0...v6.1.1) (2023-09-07)

## [6.1.0](https://github.com/AdmiralDS/react-ui/compare/v6.0.0...v6.1.0) (2023-09-05)

### Features

- **AvatarActivity:** add new component ([1607ab0](https://github.com/AdmiralDS/react-ui/commit/1607ab0334bed041a88794e9e3594821a442d768))
- **AvatarActivityGroup:** add new component AvatarActivityGroup ([12a117b](https://github.com/AdmiralDS/react-ui/commit/12a117b8c7081e4db8f9ec3dde8da6d70deea628))
- **Select:** Изменен порядок появления опций в поле в режиме multiple - опции появляются в порядке выбора пользователем(последнее выбранное появляется последним в группе чипсов). ([5de5ef9](https://github.com/AdmiralDS/react-ui/commit/5de5ef9b9b8eb8755b0c78cc5d58d2910fe72521)), closes [#826](https://github.com/AdmiralDS/react-ui/issues/826)
- **Tree:** Добавлено свойство defaultModel для использования в неконтролируемом состоянии ([f83ce72](https://github.com/AdmiralDS/react-ui/commit/f83ce7216dd583bf8b0289ca54e21b3967973df1)), closes [#997](https://github.com/AdmiralDS/react-ui/issues/997)

### Bug Fixes

- **Avatar:** fix icon size for dimension S ([a4d26a0](https://github.com/AdmiralDS/react-ui/commit/a4d26a0d50c7c8139309a3424216ad018956e3f5))
- **Button:** исправлен баг с изменением ширины кнопки при переходе от обычного состояния в состояние loading ([e357e9b](https://github.com/AdmiralDS/react-ui/commit/e357e9b4774f07b9c8738f7fcc0375a0a2b4704c))
- clean install must succseed ([049d9f7](https://github.com/AdmiralDS/react-ui/commit/049d9f707283f39d5af87266ea93163972b6f706))
- **Select:** Исправлена ошибка срабатывания события onFocus при blur, убраны лишние срабатывания onFocus ([cafca77](https://github.com/AdmiralDS/react-ui/commit/cafca773d41ad1e7966ccbb0328acf36a7b042c1)), closes [#1044](https://github.com/AdmiralDS/react-ui/issues/1044)
- **Select:** Исправлена ошибка стирания из стейта выбранных опций при внешней фильтрации значений в режиме multiple, доработан пример внешней фильтрации в storybook ([26f1ffa](https://github.com/AdmiralDS/react-ui/commit/26f1ffa903bd757a29e49c12b4a720e59f6e9582)), closes [#1086](https://github.com/AdmiralDS/react-ui/issues/1086)
- **SliderInput:** исправлены ошибки в работе компонента в контролируемом режиме ([80262e8](https://github.com/AdmiralDS/react-ui/commit/80262e8238a73aa9b0b4edb6ff1475285701ea37))
- **SliderRange:** исправлена работа компонента в контролируемом режиме ([c473082](https://github.com/AdmiralDS/react-ui/commit/c473082796ab28f54e6f2794ba1318f6e9efbb6a))
- **Table:** движение мыши в зоне иконок фильтров и сортировки не вызывает drag&drop колонок ([56b62af](https://github.com/AdmiralDS/react-ui/commit/56b62afcfa4c84e8128775a51cc9163e1921a2d1))

## [6.0.0](https://github.com/AdmiralDS/react-ui/compare/v5.4.0...v6.0.0) (2023-08-08)

### ⚠ BREAKING CHANGES

- **NumberInput:** значение инпута, выходящее за пределы диапазона minValue-maxValue, теперь не подлежит автокоррекции при потере полем фокуса, необходимая валидация и корректировка значения должны выполняться на стороне пользователя

### Features

- **EditMode:** добавлен проп onCancel вместо onClose ([35507ed](https://github.com/AdmiralDS/react-ui/commit/35507edb4dbe94c9490ceb9048f9bda5b8c0c650))
- **EditMode:** обновлен API ([5ae2b1d](https://github.com/AdmiralDS/react-ui/commit/5ae2b1d55175f2861a7d1800ed4c8977723e9b58))
- **Modal:** добавлена статусная иконка ([461cd57](https://github.com/AdmiralDS/react-ui/commit/461cd57d01a3b27f90ad232ba22b63073e80acdc))
- **Table:** добавлена возможность создания кастомных статусов строк с помощью параметра строки status и параметра таблицы rowBackgroundColorByStatusMap, параметры строки error и success помечены как deprecated ([5bcf28e](https://github.com/AdmiralDS/react-ui/commit/5bcf28e74e7f1cb87075f8ea252d997742ac3579))

### Bug Fixes

- **Calendar:** set pointer cursor for Month and Year panel buttons ([e3a0e67](https://github.com/AdmiralDS/react-ui/commit/e3a0e676d6785d0ee6ec21471e3718ae254778de))
- **DateInput:** remove debug console logging ([e0d0578](https://github.com/AdmiralDS/react-ui/commit/e0d0578bbb332796c17a079ee2ff15eaf874bcd6))
- **DateInput:** прокинуты недостающие props ([ee1c9aa](https://github.com/AdmiralDS/react-ui/commit/ee1c9aa8d9066b8ed1407e5a9f545fa69f2ff5ef))
- **EditMode:** исправлен баг при начальном пустом значении ([30ef11b](https://github.com/AdmiralDS/react-ui/commit/30ef11bec00baca3b4de0f904a5c34b87c0b413a))
- **InputEx:** исправлено отображение prefixValue/suffixValue ([a13bb20](https://github.com/AdmiralDS/react-ui/commit/a13bb20782eac9e77e457a934d67097b5eb6d7d3))
- **InputEx:** размер компонента также влияет на размер выпадающего меню ([c9e1ba0](https://github.com/AdmiralDS/react-ui/commit/c9e1ba091818bcc707fa04249ba4ef1b0d13ff05))
- **Menu:** Исправлена ошибка вызова onSelect при повторном клике на item ([d73ab8d](https://github.com/AdmiralDS/react-ui/commit/d73ab8d2cd0e43131d9a40628958f464c9fee31c)), closes [#1045](https://github.com/AdmiralDS/react-ui/issues/1045) [#1074](https://github.com/AdmiralDS/react-ui/issues/1074)
- **MultiButton:** fix rerender while pressing button ([a685ddf](https://github.com/AdmiralDS/react-ui/commit/a685ddfb38ac754671b0f9a6b57784f1afea52a1))
- **MultiButton:** remove unneeded interface MultiButtonItem ([aa2507b](https://github.com/AdmiralDS/react-ui/commit/aa2507b2fd6f034af2f3e0495d2e97ac6cdc39aa))
- **NumberInput:** исправлен баг в работе контролируемого инпута в react 18 ([7272d43](https://github.com/AdmiralDS/react-ui/commit/7272d433619528876b83feb5cedc89cb486f11a0))
- **PhoneNumberInput:** Убрана иконка очистки выбранного значения, добавлена дефолтная иконка при отсутствии совпадений с кодами стран ([91ab4e1](https://github.com/AdmiralDS/react-ui/commit/91ab4e1acb81bdc820fde468a9557451f474f517)), closes [#971](https://github.com/AdmiralDS/react-ui/issues/971)
- **rollup:** fix alias resolve in generated typings ([696ad8b](https://github.com/AdmiralDS/react-ui/commit/696ad8b5cce9f377e6fe987fb97782c8d3a840b7))
- **Select:** Исправлена ошибка изменения порядка options при изменении списка options ([f4e80f4](https://github.com/AdmiralDS/react-ui/commit/f4e80f444fe6439f8104c182242c40ebfa3ae30d)), closes [#873](https://github.com/AdmiralDS/react-ui/issues/873)
- **Select:** Исправлена ошибка отображения иконки очистки выбранного значения в режиме mode='select' multiple displayClearIcon ([1b6f826](https://github.com/AdmiralDS/react-ui/commit/1b6f826d722ef06342a4cde0ee5be340c8e0325e)), closes [#1002](https://github.com/AdmiralDS/react-ui/issues/1002)
- **Select:** Исправлена ошибка удаления выбранных значений в режиме search multiple при помощи backspace ([586d7da](https://github.com/AdmiralDS/react-ui/commit/586d7da1824c52b168ba403df3b47b6544120b29)), closes [#984](https://github.com/AdmiralDS/react-ui/issues/984)
- **Table:** исправлен warning - can`t perform a React state update on unmounted component, связанный с работой observeRect утилиты ([dcb7aa1](https://github.com/AdmiralDS/react-ui/commit/dcb7aa11eb5aba5922857e7cb86943d5f88c3120))
- **Table:** исправлен баг с высотой подложки для OverflowMenu и для одиночных действий над строкой ([885a354](https://github.com/AdmiralDS/react-ui/commit/885a354346187ba8d5a5d553f40bc69311a3d1fe))
- **Table:** исправлен баг с одновременным ресайзингом колонки и её перетаскиванием (drag&drop) ([cafafad](https://github.com/AdmiralDS/react-ui/commit/cafafad73084cae154ef173abdbb1d079f1399dc))
- **Table:** исправлен баг со срабатыванием колбека onRowClick при клике на стрелку в строке с названием группы ([2200e71](https://github.com/AdmiralDS/react-ui/commit/2200e71baa0ee1546447f654da431223dd5b79ad))
- **TextArea:** при использовании maxRows с autoHeight должен появляться скролл текста ([4acd6e9](https://github.com/AdmiralDS/react-ui/commit/4acd6e9339eb20855ced23e4ae0c508cd6e58fdd))
- **Tree:** Изменены отступы уровней дерева в соответствии с дизайном. ([c538049](https://github.com/AdmiralDS/react-ui/commit/c5380490e6c9bf5fb754083d3e404fe0eeb11329)), closes [#961](https://github.com/AdmiralDS/react-ui/issues/961)
- **Tree:** Исправлена ошибка обработки узлов с пустым массивом дочерних элементов ([623f602](https://github.com/AdmiralDS/react-ui/commit/623f6020b9c81c88ae8122ef15c4657e647b54ed)), closes [#1032](https://github.com/AdmiralDS/react-ui/issues/1032)
- **Tree:** Убран рудиментарный атрибут width ([6d94c8a](https://github.com/AdmiralDS/react-ui/commit/6d94c8a3010aff29638f608f5d7897f1c28da9ec)), closes [#1024](https://github.com/AdmiralDS/react-ui/issues/1024)

- **NumberInput:** значение инпута, выходящее за пределы диапазона minValue-maxValue, теперь не подлежит автокоррекции при потере полем фокуса, необходимая валидация и корректировка значения должны выполняться на стороне пользователя ([73e258f](https://github.com/AdmiralDS/react-ui/commit/73e258f204ccf7e4123dc1e3c8e99e85aa34af71))

## [5.4.0](https://github.com/AdmiralDS/react-ui/compare/v5.3.0...v5.4.0) (2023-07-05)

### Features

- **Menu:** добавлена возможность использовать многоуровневые меню ([2f607b7](https://github.com/AdmiralDS/react-ui/commit/2f607b7e5ca688f198c3a7fa5f8762c373107a85)), closes [#259](https://github.com/AdmiralDS/react-ui/issues/259)

### Bug Fixes

- **SliderInput:** fix incorrect value of fullStr param in onChange callback, add event param in onChange callback ([58b9d99](https://github.com/AdmiralDS/react-ui/commit/58b9d99c6236b67de32160b9f82e1b47c1379066))

## [5.3.0](https://github.com/AdmiralDS/react-ui/compare/v5.2.0...v5.3.0) (2023-06-30)

### Features

- **Table:** add showRowsActions prop to display row actions (overflow menus and single action icons) permanently ([5e7d58e](https://github.com/AdmiralDS/react-ui/commit/5e7d58ee267410d73d38f9c694019322530bd64d))

## [5.2.0](https://github.com/AdmiralDS/react-ui/compare/v5.1.0...v5.2.0) (2023-06-22)

### Features

- **Avatar, AvatarGroup:** update appearance names ([3a8e312](https://github.com/AdmiralDS/react-ui/commit/3a8e3121cff33f82cc35a0160932e228a11a2c13))
- **Button:** add props iconStart/iconEnd ([a55c4ce](https://github.com/AdmiralDS/react-ui/commit/a55c4cea73dd0f1f6ac550e8c830f5cab707b98f))

### Bug Fixes

- **NumberInput:** fix placeholder default value, hide clear icon when value is empty ([73d7531](https://github.com/AdmiralDS/react-ui/commit/73d75314641e8cde5738b399bc1f37bfde50c97f))
- **PhoneNumberInput:** fix Chevron position ([06478ff](https://github.com/AdmiralDS/react-ui/commit/06478ff0adc6a3ef06b06e21bfdaad9226f12b4e))
- **Table:** add touch support for column resize ([a903144](https://github.com/AdmiralDS/react-ui/commit/a90314446f0d2a66061f684b6f546abec0a39cf4))

## [5.1.0](https://github.com/AdmiralDS/react-ui/compare/v5.0.1...v5.1.0) (2023-06-16)

### Features

- **GroupActionsPane:** add props id and title in columns api, add tooltip for long column titles ([50d9b53](https://github.com/AdmiralDS/react-ui/commit/50d9b530c8323d5fc8d479b99b461be2932726db))

### Bug Fixes

- **Hint, Tooltip:** fix bug with z-index ([b60467c](https://github.com/AdmiralDS/react-ui/commit/b60467ce425e1d7c2d5fc7aaadc38486f772b915))

### [5.0.1](https://github.com/AdmiralDS/react-ui/compare/v5.0.0...v5.0.1) (2023-06-08)

### Bug Fixes

- **Breadcrumbs:** fix scroll behavior in mobile mode ([fef01aa](https://github.com/AdmiralDS/react-ui/commit/fef01aabf0e881a8a421a50eccec44f7d781bbcb))
- **TimeInput:** fix drop overflow ([7933966](https://github.com/AdmiralDS/react-ui/commit/7933966929423693278c1c4b476d9b0ed2dbff56))
- **TimeInput:** fix menu dimension ([dafdbe7](https://github.com/AdmiralDS/react-ui/commit/dafdbe7ba0083b7efbc6d2546f49a4b90999dc21))

## [5.0.0](https://github.com/AdmiralDS/react-ui/compare/v4.17.0...v5.0.0) (2023-06-06)

### ⚠ BREAKING CHANGES

- add component Flex

### Features

- add component Flex ([3f4bd14](https://github.com/AdmiralDS/react-ui/commit/3f4bd14452ad38ad06804b899025dd2e4e52e4fb))
- **InputEx:** show clearIcon only when value is present ([dc973e5](https://github.com/AdmiralDS/react-ui/commit/dc973e5fe2f61b72af3d5d3578b4fdac9cafc563))
- **TextInput:** show clearIcon only when value is present ([b3c044d](https://github.com/AdmiralDS/react-ui/commit/b3c044dd749cb64493f9b59fbd1d00da3192b420))

### Bug Fixes

- **Menu:** fix horizontal scroll ([6e75516](https://github.com/AdmiralDS/react-ui/commit/6e75516dcf5ab87593ee88597633b6d1d0183d4c))
- **Table:** fix bug with column width and vertical scroll ([5439d43](https://github.com/AdmiralDS/react-ui/commit/5439d43c090baba11197f81202120b0e2570dce7))

## [4.17.0](https://github.com/AdmiralDS/react-ui/compare/v4.16.1...v4.17.0) (2023-05-31)

### Features

- **Table:** add column drag and drop ([a0c8a4b](https://github.com/AdmiralDS/react-ui/commit/a0c8a4b203c814cbfa9cb534ab7642a7864a5a8e))

### Bug Fixes

- **Button:** fix button appearance type name ([979814a](https://github.com/AdmiralDS/react-ui/commit/979814a6f4a60e908919e6d5b5bd93ea0044806b))
- **Drawer:** fix DrawerContent height ([5b76318](https://github.com/AdmiralDS/react-ui/commit/5b763180565bdd4cad731429c01cbf087de9d1d3))
- **Menu:** set correct checkbox color in disabled state ([8190c09](https://github.com/AdmiralDS/react-ui/commit/8190c09a6807b57e5b854885f25428ad7465e6a9))

### [4.16.1](https://github.com/AdmiralDS/react-ui/compare/v4.16.0...v4.16.1) (2023-05-26)

### Bug Fixes

- **InputEx:** fix style typo ([28a3f33](https://github.com/AdmiralDS/react-ui/commit/28a3f33401184f6cf0b0b7e107b32b691fb188e2))
- **Styled:** fix use of context ([b66bf11](https://github.com/AdmiralDS/react-ui/commit/b66bf11ad9d88fe8e8801f006d1e39cb9fe8b927))
- **Table:** fix problem with onRowClick callback and OverflowMenu ([abe88ae](https://github.com/AdmiralDS/react-ui/commit/abe88ae6e9ad7b80ec6b8555d1c0cd0996b7de83))
- **Theme:** fix color theme import ([d38c0c2](https://github.com/AdmiralDS/react-ui/commit/d38c0c231716d880eac912b371e4b37e2f34c7de))

## [4.16.0](https://github.com/AdmiralDS/react-ui/compare/v4.15.1...v4.16.0) (2023-05-23)

### Features

- **TextButton:** add iconStart and iconEnd props instead of icon and displayRight ([e077c99](https://github.com/AdmiralDS/react-ui/commit/e077c99303b282a28b0589b6d3aec4fc368b1c88))
- **TextButtonMenu:** add icon prop ([ee97c8a](https://github.com/AdmiralDS/react-ui/commit/ee97c8a00f1f27bd65c14d6b81cc053c0baf0306))
- **TextButtonMenu:** add iconStart prop ([1832ef8](https://github.com/AdmiralDS/react-ui/commit/1832ef8842203a6d50d8b36356cd1b17c7e9cf82))
- **themes:** add shadow style 'Shadow 12' ([628966c](https://github.com/AdmiralDS/react-ui/commit/628966c5e024a30ab440d7eae1bf9a1cfe05f70e))

### Bug Fixes

- **Menu:** fix Menu width ([07cd291](https://github.com/AdmiralDS/react-ui/commit/07cd2915e6f838bb7871c9102b5f564e40552703))
- **Toggle, RadioButton:** fix readOnly state style ([31c11ec](https://github.com/AdmiralDS/react-ui/commit/31c11ece82e1effc61afd9c39cff19ecc88b55ad))

### [4.15.1](https://github.com/AdmiralDS/react-ui/compare/v4.15.0...v4.15.1) (2023-05-19)

### Bug Fixes

- **Select:** fix checkbox color in Select drop container for multiple mode ([eaf0b28](https://github.com/AdmiralDS/react-ui/commit/eaf0b28cbad67a6cb135c31fdd09ed4adef3594a))

## [4.15.0](https://github.com/AdmiralDS/react-ui/compare/v4.14.1...v4.15.0) (2023-05-19)

### Features

- **Colors:** add colors section in storybook ([bc59e49](https://github.com/AdmiralDS/react-ui/commit/bc59e4912d2e9fcdc8e3e74e1c97ecdd844f6880))
- **Hint:** change internal vertical paddings ([f30a4fd](https://github.com/AdmiralDS/react-ui/commit/f30a4fd33c31a84ab4c8c41c10fa1a102bc1a479))
- **Modal:** change internal vertical paddings ([3f44b38](https://github.com/AdmiralDS/react-ui/commit/3f44b3835185b98b6382f8b475e258a355276e5d))

### Bug Fixes

- **Drawer:** fix paddings for DrawerTitle and DrawerButtonPanel ([d6af714](https://github.com/AdmiralDS/react-ui/commit/d6af714777836bd6918ebe8250e2816e6b5e71fe))
- **Select:** fix disabled chip border && remove checkbox redundant readOnly state ([73d8076](https://github.com/AdmiralDS/react-ui/commit/73d8076edd283010ad832598fde2c35527a37b99))

### [4.14.1](https://github.com/AdmiralDS/react-ui/compare/v4.14.0...v4.14.1) (2023-05-15)

## [4.14.0](https://github.com/AdmiralDS/react-ui/compare/v4.13.0...v4.14.0) (2023-05-11)

### Features

- **Checkbox, CheckboxField:** add readOnly state ([f530bfe](https://github.com/AdmiralDS/react-ui/commit/f530bfeec2396322712c5e0e9fdb30ffa01db8d4))
- **Drawer:** add component Drawer and examples for it ([98fe8e6](https://github.com/AdmiralDS/react-ui/commit/98fe8e62a1d389fba73161c1700ad5c057033d62))
- **RadioButton:** add readOnly state ([cfa47ed](https://github.com/AdmiralDS/react-ui/commit/cfa47ed7913d43d95611003f6f101ba7d7c95058))
- **Tag,Tags:** add proper kind names ([2115d7c](https://github.com/AdmiralDS/react-ui/commit/2115d7cf3262faabd034a3656bededebbe961842))
- **Toggle:** add readOnly state ([e69d7da](https://github.com/AdmiralDS/react-ui/commit/e69d7da495deafb17ef7d717a5a07221c9c872f7))

### Bug Fixes

- **storybook:** fix example with fonts ([5b5e195](https://github.com/AdmiralDS/react-ui/commit/5b5e1957cac1a2a5c229fa39a2d86be2dbe06900))

## [4.13.0](https://github.com/AdmiralDS/react-ui/compare/v4.12.0...v4.13.0) (2023-05-03)

### Features

- **InputEx:** border should hover when hovering suffix/prefix area ([88a382f](https://github.com/AdmiralDS/react-ui/commit/88a382ffa90e6b094375b3440c99eb37935cdb94))
- **InputEx:** hover chevron when hovering all suffix/prefix area ([611fdbd](https://github.com/AdmiralDS/react-ui/commit/611fdbd836f3a08e665f11e8158f3e3b0861010a))
- **Select:** add forceHideOverflowTooltip property & correct pass title ([191b9b5](https://github.com/AdmiralDS/react-ui/commit/191b9b51d50dd22ac6c43cd5f815a13d71491fc6))

## [4.12.0](https://github.com/AdmiralDS/react-ui/compare/v4.11.2...v4.12.0) (2023-04-27)

### Features

- **Modal:** add overlayStyle and overlayClassname props ([823a1ac](https://github.com/AdmiralDS/react-ui/commit/823a1ac23056bf93ea6a4879ed081c6fb730a66b))

### Bug Fixes

- add text-rendering: geometricPrecision to all text tokens ([821c762](https://github.com/AdmiralDS/react-ui/commit/821c76218fd8a771b8613e330c8781b357ac2131))
- **Chips:** fix behavior and hover style ([8119af7](https://github.com/AdmiralDS/react-ui/commit/8119af7f41ec4fac0eaeb518f9628d3893a9f33c))
- **PaginationTwo:** clear input on new page selection ([4b8fe08](https://github.com/AdmiralDS/react-ui/commit/4b8fe0843ce08ba32aef3e641599acffe26def28))
- **PaginationTwo:** fix button styles in mobile mode ([503fe9e](https://github.com/AdmiralDS/react-ui/commit/503fe9e9c9e63ccdc5393a874eaafa81ec624f9e))

### [4.11.2](https://github.com/AdmiralDS/react-ui/compare/v4.11.1...v4.11.2) (2023-04-25)

### Bug Fixes

- radiobutton and field paddings ([dce4f7a](https://github.com/AdmiralDS/react-ui/commit/dce4f7affc166238e4e43680a56c388b95a7f367))
- **Table:** fix onRowClick trigger when user clicks ExpandIcon ([527f3a7](https://github.com/AdmiralDS/react-ui/commit/527f3a75ed894ad083b66d0a944252076f33dc2b))
- **Tooltip:** remove irrelevant withDelay prop from docs ([9c95db3](https://github.com/AdmiralDS/react-ui/commit/9c95db3b839b7b0b3c5f9d61a3c561a4f1519958))

### [4.11.1](https://github.com/AdmiralDS/react-ui/compare/v4.11.0...v4.11.1) (2023-04-20)

### Bug Fixes

- **TabeRow:** workaround typing problem under typescript 5 ([99054d5](https://github.com/AdmiralDS/react-ui/commit/99054d5da234976c8ff4a4b997b6a5772edf166d))

## [4.11.0](https://github.com/AdmiralDS/react-ui/compare/v4.10.0...v4.11.0) (2023-04-18)

### Features

- **Breadcrumbs:** add lastBreadcrumbActive prop to control active-inactive state of last breadcrumb ([a1d0fd7](https://github.com/AdmiralDS/react-ui/commit/a1d0fd7aec3eb6de7fb230b33f8a7e5dd18171c3))
- components with drop now properly pass ref (was drop ref before) ([e53a7f9](https://github.com/AdmiralDS/react-ui/commit/e53a7f9f7b329642b005be49d6ffb72a7e6babcc))

### Bug Fixes

- **ContentSwitcher:** fix storybook docs, place playground story on 1st place ([9bb5c31](https://github.com/AdmiralDS/react-ui/commit/9bb5c315ee82e0662812c9d6c217bfa619e10055))
- **DateInput:** fix stories controls ([21bbc31](https://github.com/AdmiralDS/react-ui/commit/21bbc3177434b61450a77a61c536fc9389453441))
- **PaginationOne:** fix bug with menu width ([0056e78](https://github.com/AdmiralDS/react-ui/commit/0056e78b7c0b6489b8e38e3348938f4cdde2b91d))
- **Select:** collapse control in readOnly mode without placeholder ([50efccd](https://github.com/AdmiralDS/react-ui/commit/50efccdebb167a9ba89c8c2ea45b0109c0a58fcd))

## [4.10.0](https://github.com/AdmiralDS/react-ui/compare/v4.9.2...v4.10.0) (2023-04-11)

### Features

- **Select:** fix clear icon for multiselect mode ([f3ed09d](https://github.com/AdmiralDS/react-ui/commit/f3ed09db24a4a7145ddc2916540b9bcf899fec4f))

### Bug Fixes

- **Modal:** fix problem with props description ([e8447d8](https://github.com/AdmiralDS/react-ui/commit/e8447d8e9f824fa9ac6c04f35f7b0c1a5fcd837b))
- **StatusIndicator:** fix docs, add playground ([9e652ac](https://github.com/AdmiralDS/react-ui/commit/9e652ac87e13959787fe89d0f6dbafd90279b5aa))
- **Table:** fix bug with OverflowMenu mouseenter and row hover state ([d9349a5](https://github.com/AdmiralDS/react-ui/commit/d9349a585eade0306c614073bc90acef9e09451d))
- **TabMenu:** fix press Tab style ([6a3827a](https://github.com/AdmiralDS/react-ui/commit/6a3827a0e435e8a9beaf1cb2d174b476ed50bfc9))
- **Tag:** fix problem with props description ([b5e981a](https://github.com/AdmiralDS/react-ui/commit/b5e981a8ecaec9d01d299cedb97fe1e7648da924))

### [4.9.2](https://github.com/AdmiralDS/react-ui/compare/v4.9.1...v4.9.2) (2023-04-06)

### Bug Fixes

- **TimeInput:** manage focus properly ([66cb3e0](https://github.com/AdmiralDS/react-ui/commit/66cb3e0cec4db6922c0552b28cd8cb24eeb7f06c))

### [4.9.1](https://github.com/AdmiralDS/react-ui/compare/v4.9.0...v4.9.1) (2023-04-04)

## [4.9.0](https://github.com/AdmiralDS/react-ui/compare/v4.8.1...v4.9.0) (2023-04-04)

### Features

- **Avatar:** move showTooltip prop from internal to usual props ([3772b3a](https://github.com/AdmiralDS/react-ui/commit/3772b3a71992b77a9811d78e1df8b4e140398ade))
- **EditMode:** add multiline view mode ([77396ae](https://github.com/AdmiralDS/react-ui/commit/77396ae73bc98441fd645b227d7e148fb7d9d6e3))
- **Menu:** add property rowCount ([760d2e3](https://github.com/AdmiralDS/react-ui/commit/760d2e331c2cf1377fd3fe086774a332d8913697))

### Bug Fixes

- **Button:** rise appearance style specificity ([4aef532](https://github.com/AdmiralDS/react-ui/commit/4aef532b647fb38ab7e9fc86f2251e66929b7ec8))
- **MenuItem:** click on menu item shouldnt steal focus ([bb7f229](https://github.com/AdmiralDS/react-ui/commit/bb7f22920b8d8c1ae64eb06de575d59d0cfb2ba6))
- npm run storybook must work from project root ([dea7ce4](https://github.com/AdmiralDS/react-ui/commit/dea7ce4d9dc380e852db233cff5079b1e21d109a))
- **PaginationOne:** fix button focus style ([6b92385](https://github.com/AdmiralDS/react-ui/commit/6b9238523ddb03e497e3bfc67ca317670f7d6389))
- **TabMenu:** fix render badge in OverflowMenu ([a9f0a48](https://github.com/AdmiralDS/react-ui/commit/a9f0a48b3ed91fd6fac730d5dbffc8c65d34c2ac))
- **Tooltip:** fix bug with fonts loading ([c8fdc8a](https://github.com/AdmiralDS/react-ui/commit/c8fdc8ae4304e0dba284fbe64a07782aabd7319c))

### [4.8.1](https://github.com/AdmiralDS/react-ui/compare/v4.8.0...v4.8.1) (2023-03-23)

### Bug Fixes

- **Breadcrumbs:** fix tag names ([3e4f7e0](https://github.com/AdmiralDS/react-ui/commit/3e4f7e0d41f6d61cee0dfb290b93bd9cdfa2ebe9))
- **Breadcrumbs:** remove user agent styles for ol element ([8ba2301](https://github.com/AdmiralDS/react-ui/commit/8ba2301b12515eb544933e12adaff2835ac7f7b7))
- **DropdownContainer:** fix center position coordinates to be inside viewport ([feff3eb](https://github.com/AdmiralDS/react-ui/commit/feff3ebf10708f18659936aec6b8f405fe859b99))
- **SliderRange:** fix controls type in storybook ([6ba2ce5](https://github.com/AdmiralDS/react-ui/commit/6ba2ce51171e1c016b6d08de30849aa97cddcd12))
- **TextAria:** atoheight must work for uncontrolled component ([ac11b80](https://github.com/AdmiralDS/react-ui/commit/ac11b802d9b684f2e93d470440664f618a91a607))

## [4.8.0](https://github.com/AdmiralDS/react-ui/compare/v4.7.0...v4.8.0) (2023-03-21)

### Features

- **AvatarGroup:** add dropContainerClassName and dropContainerStyle props ([371d8fe](https://github.com/AdmiralDS/react-ui/commit/371d8fe5b4112374756be76ee12456c421e43d3a))
- **Breadcrumbs:** add dropContainerClassName and dropContainerStyle props ([523034c](https://github.com/AdmiralDS/react-ui/commit/523034c8a87877a6e070420b40b29a2eec16d791))
- **DateInput:** add dropContainerClassName and dropContainerStyle props ([a9a8e77](https://github.com/AdmiralDS/react-ui/commit/a9a8e77ef8a69e099e013a33cdc4ad87f818a59a))
- **DropMenu:** add dropContainerClassName and dropContainerStyle props ([911528e](https://github.com/AdmiralDS/react-ui/commit/911528ee9716d2ff759bd2a64f2b5d7151f78691))
- **GroupActionsPane:** add columnsButtonDropContainerStyle and settingsButtonDropContainerStyle props ([9fb0514](https://github.com/AdmiralDS/react-ui/commit/9fb0514ba028155eefa0b98d76b482797bf52037))
- **InputEx:** add pageSizeDropContainerStyle and pageNumberDropContainerStyle props ([efa9ee7](https://github.com/AdmiralDS/react-ui/commit/efa9ee752577aa3974564a6fc300441ecaf3a8af))
- **MenuButton:** add dropContainerClassName and dropContainerStyle props ([bdc8e94](https://github.com/AdmiralDS/react-ui/commit/bdc8e945f8484470bbdab87e972f68ecced75df3))
- **MultiButton:** add dropContainerClassName and dropContainerStyle props ([114be03](https://github.com/AdmiralDS/react-ui/commit/114be037849d89ab05e45af7a4f43bb5750a5221))
- **OverflowMenu:** add dropContainerClassName and dropContainerStyle props ([79ae6d2](https://github.com/AdmiralDS/react-ui/commit/79ae6d2d6357446cac939bd520860b32de4b4d32))
- **PaginationOne:** add pageSizeDropContainerStyle and pageNumberDropContainerStyle props ([f9e0a67](https://github.com/AdmiralDS/react-ui/commit/f9e0a675784018a3f15ee6170204fa5fb84affd1))
- **PhoneNumberInput:** add dropContainerClassName and dropContainerStyle props ([5714018](https://github.com/AdmiralDS/react-ui/commit/5714018176878d3c5c80a17e600731ad91e1c293))
- **Select:** add dropContainerClassName and dropContainerStyle props ([ee5749f](https://github.com/AdmiralDS/react-ui/commit/ee5749f84e3cb51faa3044acf1534b5622768a19))
- **SuggestInput:** add dropContainerClassName and dropContainerStyle props ([3648add](https://github.com/AdmiralDS/react-ui/commit/3648add67e78f071043b41d27a56838b4da2bcc1))
- **Table:** add filterMenuClassName and filterMenuStyle props ([15911b1](https://github.com/AdmiralDS/react-ui/commit/15911b195d77cf4d09c3828b096505744cff0c4f))
- **Table:** add methods for custom render cell and group ([983d938](https://github.com/AdmiralDS/react-ui/commit/983d938b3094c5622def949c5ea0a70c088ac3b3))
- **Table:** fix review ([1eb4166](https://github.com/AdmiralDS/react-ui/commit/1eb416643dcd80f756ca7b3fc0eb2ea2833a78fe))
- **Table:** remove get helper ([339b85f](https://github.com/AdmiralDS/react-ui/commit/339b85f318e51431072205fb3c0b5013c02a03b8))
- **TabMenu):** add dropContainerClassName and dropContainerStyle props ([2a8038f](https://github.com/AdmiralDS/react-ui/commit/2a8038f6b167cf6b820804312c50fa30b7d8bb08))
- **TagMenu:** add dropContainerClassName and dropContainerStyle props ([6eb96d3](https://github.com/AdmiralDS/react-ui/commit/6eb96d33eb28ea4226ab6991991f098257d17a85))
- **TextButtonMenu:** add dropContainerClassName and dropContainerStyle props ([2b32293](https://github.com/AdmiralDS/react-ui/commit/2b32293b458efff09b8d43a4fee3c3e98066ea37))
- **TimeField:** add dropContainerClassName and dropContainerStyle props ([e777290](https://github.com/AdmiralDS/react-ui/commit/e777290bf1f77733cb6115973968fd3b11e68116))

### Bug Fixes

- **Breadcrumbs:** set alignSelf to auto ([cf1acff](https://github.com/AdmiralDS/react-ui/commit/cf1acff8e5fb20d976a1493d8fd47ace65cdeca9))
- lint fixes ([2411218](https://github.com/AdmiralDS/react-ui/commit/241121856e8edd31b7f408f4f571216b60ef6107))
- **PaginationSimple:** fix bug with inactive controls in storybook ([f060cc2](https://github.com/AdmiralDS/react-ui/commit/f060cc25b374357a2c53cee7837af12044a35b64))
- **RadioButton:** fix control extraText and playground example in storybook ([d62c80b](https://github.com/AdmiralDS/react-ui/commit/d62c80bc605ff39d4bb60788cc6c35f2099c41d9))
- **Stepper:** fix type of mobile prop in storybook ([66d581d](https://github.com/AdmiralDS/react-ui/commit/66d581d33abfe9520ca13118d8329024e68a92ef))
- **TabMenu:** fix layout jumping ([8d330d9](https://github.com/AdmiralDS/react-ui/commit/8d330d961461a17e9597b28ca8861801dbbe1c24))
- **Tooltip:** long words should break ([0c986f5](https://github.com/AdmiralDS/react-ui/commit/0c986f538859fb7770554a3e624329e8ad1ffd9b))

## [4.7.0](https://github.com/AdmiralDS/react-ui/compare/v4.6.0...v4.7.0) (2023-03-15)

### Features

- **DateInput:** add drop menu visibility control ([1b38947](https://github.com/AdmiralDS/react-ui/commit/1b389470cef623f743054d708fbf170f99f65bd3))
- **Menu:** add virtual scroll ([c78a41c](https://github.com/AdmiralDS/react-ui/commit/c78a41ca193eb1a5f3f3d0fbab165e88e9a1ab8c))

### Bug Fixes

- **DropdownContainer:** should't rerender when no real state change ([d9ef469](https://github.com/AdmiralDS/react-ui/commit/d9ef469bab02b9503f58d55cbe1225d5bdcda570))
- **DropMenu:** fix using isVisible prop ([f6955c6](https://github.com/AdmiralDS/react-ui/commit/f6955c6151e592a7878c21fdfc18d8119c459c9f))
- **NumberInput:** fix bug with cursor and copy, paste actions ([bfa509f](https://github.com/AdmiralDS/react-ui/commit/bfa509f1b66be6120e16f7bedd07c1fb2c99d0c2))
- **ToastProvider:** add type export ([56938b6](https://github.com/AdmiralDS/react-ui/commit/56938b661701dfe9172b3c76ad1f0b3ee19c01e8))

## [4.6.0](https://github.com/AdmiralDS/react-ui/compare/v4.5.2...v4.6.0) (2023-03-10)

### Features

- **Table:** add filterMenuAlignSelf and filterMenuCssMixin props for column ([2bbcad1](https://github.com/AdmiralDS/react-ui/commit/2bbcad1e9e9b4ada3bc0e9aac6bdc67cddfdf5ba))

### Bug Fixes

- **MenuButton:** pass renderBottomPanel prop ([c609a4e](https://github.com/AdmiralDS/react-ui/commit/c609a4ed65d51131a8fd71108b0aa5330a9664d8))
- **NotificationItem:** add missing types to export ([5bdc451](https://github.com/AdmiralDS/react-ui/commit/5bdc4510b5cb9b97df84243cd6b77f62d628f9c4))
- **NumberInput:** value can be changed by ArrowUp, ArrowDown press as well as Plus, Minus icon click ([2da0175](https://github.com/AdmiralDS/react-ui/commit/2da0175d2e88edc5b3bd97b69f55b628bae0dc8e))
- **Tree:** add missing types to export ([5495219](https://github.com/AdmiralDS/react-ui/commit/5495219dd051f766e4d91ec8e6fdbb7266576562))

### [4.5.2](https://github.com/AdmiralDS/react-ui/compare/v4.5.1...v4.5.2) (2023-03-06)

### Bug Fixes

- **Menu:** fix scroll on repeat keydown ([5c77581](https://github.com/AdmiralDS/react-ui/commit/5c77581aa7201afc74a010df9936d5397ef28920))
- **PhoneNumberInput:** fix move more than 1 point on scroll on arrow key down ([0a39b50](https://github.com/AdmiralDS/react-ui/commit/0a39b5072e9c59de73a9cf9440aa95bad0a6c783))

### [4.5.1](https://github.com/AdmiralDS/react-ui/compare/v4.5.0...v4.5.1) (2023-03-03)

## [4.5.0](https://github.com/AdmiralDS/react-ui/compare/v4.4.1...v4.5.0) (2023-03-01)

### Features

- **Hint:** add prop hintPosition and add new variants of positions ([239067a](https://github.com/AdmiralDS/react-ui/commit/239067af37698e2856feca529d10a574d4a494ea))
- **PhoneNumberInput:** add Tooltip to drop down items ([c0ba451](https://github.com/AdmiralDS/react-ui/commit/c0ba451125f344800893664139c246475c5cf10a))
- **Spinner:** add new size MS 20px ([22db645](https://github.com/AdmiralDS/react-ui/commit/22db645c0f2573cd9e4f68daaa13c40be8664cfd))

### Bug Fixes

- **Button, IconButton, TextButton:** fix spinner size ([cf96192](https://github.com/AdmiralDS/react-ui/commit/cf961920b5b00a1c9a6d5381ddbc58309d26c79e))
- **DateInput:** date range should always replace symbols ([8c809c3](https://github.com/AdmiralDS/react-ui/commit/8c809c344864415ffb97fef2075cfc80bc6c1040))
- **DateInput:** when editing value the result must always follow replace pattern ([987eeae](https://github.com/AdmiralDS/react-ui/commit/987eeae09733408555f3e75ea6473ffc3552a0bb))
- **DateTime:** fix styles, add Container and Separator components ([f72695b](https://github.com/AdmiralDS/react-ui/commit/f72695be9506772fe2f5a792b3ddc279e4661946))
- **FileItem, TextInput:** fix spinner size ([4bdf6a2](https://github.com/AdmiralDS/react-ui/commit/4bdf6a2e83d8ffe51a5904f2351a0239b167aaed))
- **Hint:** fix styles for content area ([f924dbb](https://github.com/AdmiralDS/react-ui/commit/f924dbbbd45292b1f38375c29f2f29168df8f609))
- **IconButton:** fix vertical-align wrong value ([ad9583e](https://github.com/AdmiralDS/react-ui/commit/ad9583ed7af5d0ce9b5758629454747d8980fb4f))
- **PhoneNumberInput:** fix drop container width ([62c76ad](https://github.com/AdmiralDS/react-ui/commit/62c76ad6e98d14091ed17146ffa260bfcf3a6b63))
- **RadioButton:** remove hover circle after click ([d48db9b](https://github.com/AdmiralDS/react-ui/commit/d48db9b423903cf2228b44eec79b73fc426d826d))
- **SelectField:** fix dropdown position ([37a3d05](https://github.com/AdmiralDS/react-ui/commit/37a3d05507f6149a4754a536b1383a4ab2d6a611))
- **Select:** fix spinner size ([5a81029](https://github.com/AdmiralDS/react-ui/commit/5a8102995cca1186b78920f24d5e64778e65fde1))
- **TimeInput:** set focus on input when drop menu is opened ([9ea42d5](https://github.com/AdmiralDS/react-ui/commit/9ea42d5f14252c7e550ff7720050670822e4bc02))

### [4.4.1](https://github.com/AdmiralDS/react-ui/compare/v4.4.0...v4.4.1) (2023-02-16)

### Bug Fixes

- **TabMenu:** fix tabs update ([ccfcee8](https://github.com/AdmiralDS/react-ui/commit/ccfcee84c9d880f0401222ec9553951ce78126ae))
- **TextButton:** remove focus style after click ([2d22bd0](https://github.com/AdmiralDS/react-ui/commit/2d22bd0d97765163f779eca78ed317f9b21b1625))
- **Tree:** expose mouseleave event ([036edbb](https://github.com/AdmiralDS/react-ui/commit/036edbba83d434fb1a97d0e4cf4142b63ca0a52d))

## [4.4.0](https://github.com/AdmiralDS/react-ui/compare/v4.3.0...v4.4.0) (2023-02-14)

### Features

- **Notification:** add ability to customize Notification content ([72ca847](https://github.com/AdmiralDS/react-ui/commit/72ca847f47bffa2953e2c308c6b412db2854c273))
- **NotificationItem:** add new component ([9f0df38](https://github.com/AdmiralDS/react-ui/commit/9f0df385ebe4af8dc3b0468e46abf0e9bcb1ccda))
- **Toast:** add api for adding/removing customized toasts ([49af07e](https://github.com/AdmiralDS/react-ui/commit/49af07e4069247f55ae3afe80f97705a76b4156b))
- **Toast:** add renderToast prop ([dd3af77](https://github.com/AdmiralDS/react-ui/commit/dd3af77ec97946caf0f2d9e03d7c37f92987ff39))
- **Toast:** add toast item templates ([4391a5c](https://github.com/AdmiralDS/react-ui/commit/4391a5c26c88adbf297b5dc7b674f44f46482621))

### Bug Fixes

- **FileUploader:** fix Status type name to FileUploadingStatus ([e45809c](https://github.com/AdmiralDS/react-ui/commit/e45809c5ebb82a23287887f09f93a78ef9986283))

## [4.3.0](https://github.com/AdmiralDS/react-ui/compare/v4.2.0...v4.3.0) (2023-02-09)

### Features

- **InputEx:** add Tooltip ([61c1345](https://github.com/AdmiralDS/react-ui/commit/61c13457c7d4393a6023e938235bc80c5a25acd9))
- **Table:** add isFilterActive prop for column to control filter state, setFilterActive callback is deprecated now ([8617756](https://github.com/AdmiralDS/react-ui/commit/8617756a466e17135a85306d1f77c6a75846eab9))

### Bug Fixes

- **Button:** use props for icon to fix paddings ([d73c215](https://github.com/AdmiralDS/react-ui/commit/d73c215dc16bde2d49681cb08024deccad0bd0b1))
- **Table:** remove deprecated onMenuOpen, onMenuClose callbacks from row overflowMenuRender method ([4a6154e](https://github.com/AdmiralDS/react-ui/commit/4a6154e03748cc7cd54ef78159f1e63381c75584))

## [4.2.0](https://github.com/AdmiralDS/react-ui/compare/v4.1.0...v4.2.0) (2023-02-06)

### Features

- **Link:** add LinkComponentCssMixin for styling different components as link ([a49b1f4](https://github.com/AdmiralDS/react-ui/commit/a49b1f4066f88c51897adfd8b2fb8a9592de97c0))
- **Link:** add prop 'as' for rendering different html elements or components as root node ([fdee069](https://github.com/AdmiralDS/react-ui/commit/fdee0694d95a69f400db51259494e050d7716957))
- **Table:** add hover state for clickable rows ([eea3dbe](https://github.com/AdmiralDS/react-ui/commit/eea3dbe10c112567ac3e646c1647acbfbdd03d11))

### Bug Fixes

- **Avatar:** fix stories controls ([2de7902](https://github.com/AdmiralDS/react-ui/commit/2de7902e26c5cc002c0bb06e3b6f32ad7b16d486))
- **AvatarGroup:** fix stories controls ([ab5a16a](https://github.com/AdmiralDS/react-ui/commit/ab5a16a89d8b5f965a4b9a99af5a0316466b74f0))
- **Calendar:** fix bug with tooltip and disabled buttons ([184c110](https://github.com/AdmiralDS/react-ui/commit/184c110176ed4f8f1b9f0526a1cddb2cd684ec47))
- **NumberInput:** block selecting text on double click ([7cb0825](https://github.com/AdmiralDS/react-ui/commit/7cb08257218de95116e9c0b517b256a979932103))
- **RadioButton:** fix left text padding ([99c22b7](https://github.com/AdmiralDS/react-ui/commit/99c22b70e889579eaf306fe3fa5a5f686cff6bf1))
- **SuggestInput:** remove wrong transparent paddings in drop container ([966c183](https://github.com/AdmiralDS/react-ui/commit/966c1835e5428f8afa0008e0dfc8edf298bc14ec))
- **TreeNode:** add properly passing styling props on container ([c83d977](https://github.com/AdmiralDS/react-ui/commit/c83d9773742633bd20509a70f1fe3da07a62eb9b))

## [4.1.0](https://github.com/AdmiralDS/react-ui/compare/v4.0.0...v4.1.0) (2023-01-27)

### Features

- **Select:** add default filter for mode "searchSelect" ([95afa27](https://github.com/AdmiralDS/react-ui/commit/95afa27643cf44fd1b989223adea82a267bf330a))

### Bug Fixes

- **Breadcrumbs:** fix bug with dimension change ([c66e07c](https://github.com/AdmiralDS/react-ui/commit/c66e07c38f7264615f42db0ae121471385c9ba8d))
- **InputEx:** add passing render Options props to dropdown ([aaeb98b](https://github.com/AdmiralDS/react-ui/commit/aaeb98b4fd6284a09d793bfe55467668578df2c3))
- **InputEx:** add passing render Value prop ([cf4e7f7](https://github.com/AdmiralDS/react-ui/commit/cf4e7f7f1dc6b3db61229dd60b0bc616ad9cff81))
- invisibility styles ([10cc351](https://github.com/AdmiralDS/react-ui/commit/10cc3514d74c3639bea71c20b0ff8552e66edc07))
- **Modal:** fix bug with select in modal and incorrect arrows work ([9bf170b](https://github.com/AdmiralDS/react-ui/commit/9bf170b464aa28ef19afddc09929d226a42931a9))
- removed margin from Tag ([36935bc](https://github.com/AdmiralDS/react-ui/commit/36935bcfdf73b045c2671f69065d9cf4ac60d187))
- **Table:** fix filter dropdown menu alignment ([18391cb](https://github.com/AdmiralDS/react-ui/commit/18391cbf8759d3d1898b891345aa778bef1e7aec))

## [4.0.0](https://github.com/AdmiralDS/react-ui/compare/v3.10.1...v4.0.0) (2023-01-19)

### ⚠ BREAKING CHANGES

- **Table:** Table columns resize is controlled by user, onColumnResize callback is compulsory prop

### Features

- **Table:** add opportunity to use any valid css value as column width (px, percents, calc function etc.) ([2759d44](https://github.com/AdmiralDS/react-ui/commit/2759d4484670f203b5cc5bc32207565b24cfc106))

### Bug Fixes

- **InputEx:** fix focus style when icons prop is used ([ca663cb](https://github.com/AdmiralDS/react-ui/commit/ca663cb1777acb9c92d91658913237471e4b2c45))
- **Select:** space close options in searchMode (React 16) ([a2beb1a](https://github.com/AdmiralDS/react-ui/commit/a2beb1a7deaea67b6f44054f98a2b6c0c18068ba))
- **TextArea:** fix autoHeight behaviour ([e36e84f](https://github.com/AdmiralDS/react-ui/commit/e36e84f5d0847623d6fd3e0169b6747d84b57f14))
- **TextArea:** fix vertical paddings ([9b90a09](https://github.com/AdmiralDS/react-ui/commit/9b90a09dd521866358cff2ee601016d629c47ef5))
- **TimeInput:** fix bug with incorrect second number in time value ([4be4772](https://github.com/AdmiralDS/react-ui/commit/4be477288d3c0c459bd5551a5592f17ad928d391))

- **Table:** now column resize is controlled by user ([54b8c5c](https://github.com/AdmiralDS/react-ui/commit/54b8c5cc4bc7bf17b2661d8de73bf901a61c89eb))

### [3.10.1](https://github.com/AdmiralDS/react-ui/compare/v3.10.0...v3.10.1) (2023-01-10)

### Bug Fixes

- **CheckboxField:** add setting data-field attributes to container ([5cf3bf1](https://github.com/AdmiralDS/react-ui/commit/5cf3bf13990ad7a763277e1ae837706f54b0b137))
- linter and snapshots ([8a7e9f3](https://github.com/AdmiralDS/react-ui/commit/8a7e9f3a90d81cbe8381e8dbaa144d5382e1dac0))
- remove misleading doc text ([4412690](https://github.com/AdmiralDS/react-ui/commit/44126903eace3394279281c6770bfb56e140808d))
- **Table:** fix bug with disabled chevron icon for empty rows group ([3e292ae](https://github.com/AdmiralDS/react-ui/commit/3e292ae76e523074c6627df7d8b8bff002a6f1d5))

## [3.10.0](https://github.com/AdmiralDS/react-ui/compare/v3.9.0...v3.10.0) (2022-12-28)

### Features

- **Calendar:** add highlightWeekend prop ([468cc50](https://github.com/AdmiralDS/react-ui/commit/468cc50c9504226197c4387a7f22b255eb1b0276))
- **Calendar:** hide dates outside Month ([26100b3](https://github.com/AdmiralDS/react-ui/commit/26100b312807fcd7b4706b83429bb09b9c31489d))
- **PaginationOne:** add page number input panel to dropdown ([e0c01e6](https://github.com/AdmiralDS/react-ui/commit/e0c01e6f973feb19d30b4a0549aca0a9b3ca28d2))

### Bug Fixes

- **TextArea:** fix autoHeight on first render ([766f112](https://github.com/AdmiralDS/react-ui/commit/766f11220a88bfa941f3f356695e186ae5aa9aba))

## [3.9.0](https://github.com/AdmiralDS/react-ui/compare/v3.8.3...v3.9.0) (2022-12-22)

### Features

- **Select:** expose input ref and keyboard event handlers ([6e3da69](https://github.com/AdmiralDS/react-ui/commit/6e3da690525e47f45182106b444d360e4c88f808))
- **SelectField:** add filtering example story ([215f326](https://github.com/AdmiralDS/react-ui/commit/215f326ee8c6d24cdb817d90dbafdbdc65390ac3))
- **Tag:** add custom hover background for active tag ([af51ff2](https://github.com/AdmiralDS/react-ui/commit/af51ff21b5965bc55da8db5827eee2e6752e30fd))
- **Tag:** remove change background color on hover for passive tags ([94c2963](https://github.com/AdmiralDS/react-ui/commit/94c2963a6200c80c52ff6c8039f128e467c31778))

### Bug Fixes

- **DropdownContainer:** autocalculate vertical position ([7e7a618](https://github.com/AdmiralDS/react-ui/commit/7e7a6189838fd53438a93fd230de81371a0d5089))
- **Select:** fix paddings for size s ([8ad5cd3](https://github.com/AdmiralDS/react-ui/commit/8ad5cd3fe5c73e7229d8303b69cc96b1c5e83889))
- **Table:** fix bug resize cursor ([48e508b](https://github.com/AdmiralDS/react-ui/commit/48e508b9519b8b35cdccef8da56553cf85f0fa05))
- **Tag:** fix hover border color on active tag ([f6c24a6](https://github.com/AdmiralDS/react-ui/commit/f6c24a6b78c56178fee4aea25e23fe6f2a46201c))

### [3.8.3](https://github.com/AdmiralDS/react-ui/compare/v3.8.2...v3.8.3) (2022-12-20)

### Bug Fixes

- **FileInputField:** add export ([dbc6563](https://github.com/AdmiralDS/react-ui/commit/dbc65636f41e25ce5bed7ff32f306155e8408b85))
- **Table:** fix bug with negative values in onColumnResize callback ([90e99b1](https://github.com/AdmiralDS/react-ui/commit/90e99b19f93eaa62ef9999f623b5b229def48171))
- **Table:** row with group name should not be scrolled ([505ff07](https://github.com/AdmiralDS/react-ui/commit/505ff07a19a34c86d1da35fe89a4cb7d6d4ccdc2))

### [3.8.2](https://github.com/AdmiralDS/react-ui/compare/v3.8.1...v3.8.2) (2022-12-15)

### Bug Fixes

- **Select:** fix cycle deadlock ([1abdfba](https://github.com/AdmiralDS/react-ui/commit/1abdfbaf91592b94fdff980c55bae9c7e0af7b9c))
- **Table:** fix bug with header checkbox and checkboxDisabled rows ([8d4a722](https://github.com/AdmiralDS/react-ui/commit/8d4a722c5588239bf2d702763fbc13d405f303d7))
- **Table:** fix bug with horizontal scroll and group row width ([af3550e](https://github.com/AdmiralDS/react-ui/commit/af3550ecbee0fc3c5d403c41b02bbb441a2de7e2))
- **Table:** fix bug with overflowMenu and horizontal scroll ([3d7c00b](https://github.com/AdmiralDS/react-ui/commit/3d7c00bca7c58858276c5a06ef26ea729962db7c))

### [3.8.1](https://github.com/AdmiralDS/react-ui/compare/v3.8.0...v3.8.1) (2022-12-13)

### Bug Fixes

- **MenuButton:** set onChange prop to optional ([4be4e71](https://github.com/AdmiralDS/react-ui/commit/4be4e716bd001993d6f386cb056bbdfcc9ae89c1))
- **MultiButton:** set onChange prop to optional ([7517bb2](https://github.com/AdmiralDS/react-ui/commit/7517bb2247554eea146a5f8b45b947f1714016a3))
- **Select:** add passing props to native select ([401880a](https://github.com/AdmiralDS/react-ui/commit/401880a6beaa5278810970170b89a43bc6304d36))
- **Select:** change state disabled option ([de038c6](https://github.com/AdmiralDS/react-ui/commit/de038c65be0ffaec822d86c780fd85105915b12f))
- **StyledDropdownContainer:** fix DropdownContainer width to its content ([6388ef7](https://github.com/AdmiralDS/react-ui/commit/6388ef71bbe551a3375651bd521b36986c1b48e1))

## [3.8.0](https://github.com/AdmiralDS/react-ui/compare/v3.7.0...v3.8.0) (2022-12-07)

### Features

- **Select:** show ClearIon only when option is selected ([0ce4ec9](https://github.com/AdmiralDS/react-ui/commit/0ce4ec9cf03c59846bd8741989d782ec1c94f585))
- **Table:** add column argument to renderFilter callback, fix stories ([ca3460d](https://github.com/AdmiralDS/react-ui/commit/ca3460dfc6e7c2c9c08c7ae3c602017af571eac8))

### Bug Fixes

- **DropdownContainer:** fix infinity position recalculate ([a97a5fe](https://github.com/AdmiralDS/react-ui/commit/a97a5fea4997ab8aa08b4b749206379f69d607d3))
- **FileInput:** fix bug with incompatible API changes ([9e1ddde](https://github.com/AdmiralDS/react-ui/commit/9e1dddee96bcdb79b910ed5ff1d43435640908f6))
- **Select, Suggest:** pass dimension to dropdown container ([dcf2172](https://github.com/AdmiralDS/react-ui/commit/dcf2172cacea6267540591b1a99120190439d398))

## [3.7.0](https://github.com/AdmiralDS/react-ui/compare/v3.6.0...v3.7.0) (2022-12-01)

### Features

- **FileInputField:** add FileInputField component, in FileInput mark prop description as deprecated ([4ee9749](https://github.com/AdmiralDS/react-ui/commit/4ee9749ec4286b7c958c04482a9c1dcb41b61549))

### Bug Fixes

- **FileItem:** add focus for preview icon ([7ca0932](https://github.com/AdmiralDS/react-ui/commit/7ca0932debe2c5926f269552678749f6260cd55c))
- typscripts set to fixed verson where path transform know to works ([ac4d398](https://github.com/AdmiralDS/react-ui/commit/ac4d3980bf8b5684c951803a42d837adf29d99e3))

## [3.6.0](https://github.com/AdmiralDS/react-ui/compare/v3.5.0...v3.6.0) (2022-11-29)

### Features

- **FileItem:** add file type and icon handlers ([6101f44](https://github.com/AdmiralDS/react-ui/commit/6101f44dad6e69dbde0f347407220bf2649362d1))
- **IconButton:** add primary and secondary appearance ([10927d2](https://github.com/AdmiralDS/react-ui/commit/10927d2c5946a39a2c1f5c8a468645d0e17d5d08))
- **Modal:** move content scrollbar on modal right side, reduce modal left-right paddings ([575d6bb](https://github.com/AdmiralDS/react-ui/commit/575d6bb76db42b6903654c647f5ac895e5e11a4f))
- **Select:** Add property to control max row count in multiple mode ([9d3361e](https://github.com/AdmiralDS/react-ui/commit/9d3361e87598142b87826191f95990b6b436a580))
- **themes:** add 6px and 10px border radius ([899ca40](https://github.com/AdmiralDS/react-ui/commit/899ca404c75013bcf26201ca0b88cd7528a84d01))
- **Tooltip:** if renderContent result is empty, tooltip will not display ([ff25c40](https://github.com/AdmiralDS/react-ui/commit/ff25c400c1ef9c7a351b5d42a2821cf248cba02e))

### Bug Fixes

- **Table:** fix column minWidth which can be achieved by column resize ([a94a060](https://github.com/AdmiralDS/react-ui/commit/a94a060dd5df351d9a6e10c8cc2cf7ea38cf02b3))
- typings import statements, enforce linting ([da541d1](https://github.com/AdmiralDS/react-ui/commit/da541d11428d06b8fed20d9d8fadf83e07f3f7d8))

## [3.5.0](https://github.com/AdmiralDS/react-ui/compare/v3.4.0...v3.5.0) (2022-11-22)

### Features

- **CloseIconPlacementButton:** add IconPlacement with CloseOutline icon ([8070b45](https://github.com/AdmiralDS/react-ui/commit/8070b456326d25ba069a05cb94ad3926c387be2c))
- **IconPlacement:** add appearance ([56a1533](https://github.com/AdmiralDS/react-ui/commit/56a15331a063c3db5977f68e13ea443f4101152b))
- **IconPlacement:** add prop highlightFocus ([275cfb1](https://github.com/AdmiralDS/react-ui/commit/275cfb15f6520d68cd0585a5cd0f3cd3beec8659))
- **OverflowMenu:** use IconPlacement ([849c995](https://github.com/AdmiralDS/react-ui/commit/849c995a9cc5fde5fb92635126f182913200c55f))
- **Table:** add data attributes (data-column, data-row) for table body cells ([9c17a3a](https://github.com/AdmiralDS/react-ui/commit/9c17a3a5b73235cfdd0b1313b71ea723592041e3))

### Bug Fixes

- **Breadcrumbs:** fix OverflowMenu size ([02caa7e](https://github.com/AdmiralDS/react-ui/commit/02caa7ec867a3895fbca30c71e0531b10e384401))
- **Select:** lose focus on click on selected value ([a0dfb60](https://github.com/AdmiralDS/react-ui/commit/a0dfb60486cd268d8bf2da876a9f348dae1de5f2))
- **Table:** fix bug with overflowMenuRender and zoom ([92b6ca1](https://github.com/AdmiralDS/react-ui/commit/92b6ca1e4f567ac0ae0e7896fb9df9795d854451))

## [3.4.0](https://github.com/AdmiralDS/react-ui/compare/v3.3.0...v3.4.0) (2022-11-18)

### Features

- **FileItem:** add formatFileSizeInfo prop for custom file size view ([d385e20](https://github.com/AdmiralDS/react-ui/commit/d385e20321cda94bdf1caef49a7bf75c7e221f0d))
- **FileItem:** show file size in Kb if file is less than 1Mb ([3d73e40](https://github.com/AdmiralDS/react-ui/commit/3d73e40fa53646b801f2a4cdd6b5e887f83c5bc5))
- **IconPlacement:** add new component ([2a63e7e](https://github.com/AdmiralDS/react-ui/commit/2a63e7e1c1305116cf9fd400512ec06782c50502))
- **MultiButton:** enable customize DropMenu options ([f32bf7d](https://github.com/AdmiralDS/react-ui/commit/f32bf7d37ec2521ff49e4ca01e91652a173015a2))
- **PhoneNumberInput:** change Chevron icon and its margin ([b14fdbd](https://github.com/AdmiralDS/react-ui/commit/b14fdbdb922b376ed9d9b9c404c54e22c20eb4c4))
- **Select:** duplicate input value on cmd+a ([6f9e933](https://github.com/AdmiralDS/react-ui/commit/6f9e933cd6196ada0d5c9514e644c3205a9f5b8b))
- **Select:** remove highlight from select ([7951f16](https://github.com/AdmiralDS/react-ui/commit/7951f1626025f646a2ecefbe55480a63b9ac87b3))
- **SliderRange:** add controlled mode, fix bug with animation for Range component ([ce8a88c](https://github.com/AdmiralDS/react-ui/commit/ce8a88c7987724f9d0d8bbdd3dadf7eb07b0aa74))
- **Table:** add opportunity to use empty rows group ([8c86213](https://github.com/AdmiralDS/react-ui/commit/8c8621301145a4bb39058eb85da175fe765bfc09))
- **Table:** add opportunity to use grey zebra rows ([25e6470](https://github.com/AdmiralDS/react-ui/commit/25e647099a7a19ba380a30cb9eca425917970d1a))
- **TagMenu:** enable customize DropMenu options ([21d7f13](https://github.com/AdmiralDS/react-ui/commit/21d7f136c7c6633c983265360251142ad8f9e13a))

### Bug Fixes

- **ContentSwitcher:** fix story with icons only ([a235cee](https://github.com/AdmiralDS/react-ui/commit/a235cee6dc2625c304ce3a202655de0926c426e7))
- **TimeInput:** fix problem with 20-24 hours ([9bcee8b](https://github.com/AdmiralDS/react-ui/commit/9bcee8b4585d9411716a9808d79e14e27d1f5d72))

## [3.3.0](https://github.com/AdmiralDS/react-ui/compare/v3.2.0...v3.3.0) (2022-11-09)

### Features

- **Select:** add controlled open state ([df03b2d](https://github.com/AdmiralDS/react-ui/commit/df03b2dbed1a76fb490c3e7e39dd8f1975062cb8))

### Bug Fixes

- deploy-storybook workaround for https://github.com/storybookjs/storybook/issues/19692 ([89aa572](https://github.com/AdmiralDS/react-ui/commit/89aa57239e27467c857a50e81042bba0205e6c8f))
- **Modal:** fix bug with overflow on left side of ModalContent ([946dee9](https://github.com/AdmiralDS/react-ui/commit/946dee98b8b86570e1983ccd1681f035a8f5505d))
- **Storybook:** disable "Show code" in Docs tab ([16bbbe2](https://github.com/AdmiralDS/react-ui/commit/16bbbe27c5e7112a3443d306289ac4884e842ec8))
- **Storybook:** move options for a radio/check/select controls up to the argType level ([5af266e](https://github.com/AdmiralDS/react-ui/commit/5af266ed06d64901aa5f6f2b5b8639dd59fdabb9))
- **Storybook:** set values for args at the component level ([516f4b2](https://github.com/AdmiralDS/react-ui/commit/516f4b2b4403310ec08b8131b14491ac9907ecb9))

## [3.2.0](https://github.com/AdmiralDS/react-ui/compare/v3.1.0...v3.2.0) (2022-11-03)

### Features

- **Pill:** add new component Pill ([1000e36](https://github.com/AdmiralDS/react-ui/commit/1000e363e18b07834893922ddb2e61a076b438d8))
- **Select:** change internal dropdown to standard menu ([10a1d9e](https://github.com/AdmiralDS/react-ui/commit/10a1d9eefc5dc7f06144dc771cd4670047d7b148))
- **SliderInput:** add opportunity to use controlled mode ([f670d29](https://github.com/AdmiralDS/react-ui/commit/f670d295afd76f91954d08ba42d1cea9c4bbc7ca))

### Bug Fixes

- **DropMenu:** add Menu visibility to props ([d016bbe](https://github.com/AdmiralDS/react-ui/commit/d016bbe84faa9e3e601f68afeadb67aab59bcda8))
- **DropMenu:** use onSelectItem instead of onChange, pass active and onActivateItem to Menu ([cfe3bc7](https://github.com/AdmiralDS/react-ui/commit/cfe3bc78d614eea10740c40438819c1fc7262e24))
- **Menu, DropMenu:** add disableSelectedOptionHighlight prop instead of multiSelection ([533b79b](https://github.com/AdmiralDS/react-ui/commit/533b79b0467a6c428b9155d14ddbffd6aba87e00))
- **MenuButton:** use correct props for DropMenu ([42e77f9](https://github.com/AdmiralDS/react-ui/commit/42e77f9a3816c78e9e45ff498cb2a30afa3bf4fd))
- **MultiButton:** add prop onMainButtonClick ([a902f01](https://github.com/AdmiralDS/react-ui/commit/a902f01a16aa2a1243d5a377b4dec6899c80a893))
- **MultiButton:** use correct props for DropMenu ([ce8f03a](https://github.com/AdmiralDS/react-ui/commit/ce8f03a2af375b27125d3247adf52f26cf18a155))
- **OverflowMenu:** use correct props for DropMenu ([730a2c4](https://github.com/AdmiralDS/react-ui/commit/730a2c423da91ca607f0a50f69254c556de37ea2))
- **PaginationOne:** use correct props for DropMenu ([7d9aed8](https://github.com/AdmiralDS/react-ui/commit/7d9aed8b247a6d67144d8f422c1d8c84b19252ae))
- **Table:** use correct props for OverflowMenu ([56b7a05](https://github.com/AdmiralDS/react-ui/commit/56b7a051e6dc781c87dd739af495e0c3062ee95d))
- **Table:** use tooltip in title only if title is not custom ([48c9a36](https://github.com/AdmiralDS/react-ui/commit/48c9a3665b1265c421f5b79d74e2a8761df83ea2))
- **TagMenu:** use correct props for DropMenu ([01177fe](https://github.com/AdmiralDS/react-ui/commit/01177fe32239ea52d6e1fc4832d034ef452d8732))
- **TextButtonMenu:** use correct props for DropMenu ([48f9570](https://github.com/AdmiralDS/react-ui/commit/48f9570cd2d1b33a1506992d9cf5ce868ec9b906))
- workaround for https://github.com/storybookjs/storybook/issues/19692 ([fe0d8fd](https://github.com/AdmiralDS/react-ui/commit/fe0d8fdf4c1ab6ae4bbe876b6381eba92b4d576b))

## [3.1.0](https://github.com/AdmiralDS/react-ui/compare/v3.0.1...v3.1.0) (2022-10-21)

### Features

- **Menu,DropMenu:** add multiSelection prop ([321aeed](https://github.com/AdmiralDS/react-ui/commit/321aeed61df158e7d77cb1659714122387cc3e43))
- **Menu:** add example with CheckboxGroup ([1793930](https://github.com/AdmiralDS/react-ui/commit/1793930562c757e45ab292604411a8f777da97d0))
- **MenuItemWithCheckbox:** add component ([acde02a](https://github.com/AdmiralDS/react-ui/commit/acde02a5d9c6ebdfbe89b8c9ce9e38d7fbc4fbb1))

### Bug Fixes

- fix TagMenu export ([9f06f8c](https://github.com/AdmiralDS/react-ui/commit/9f06f8cffe7ee86e206241493603e9de9d6d04f3))
- **DateInput, InputExtended, TimeInput:** fix reopening drop container on icon click ([44aaba9](https://github.com/AdmiralDS/react-ui/commit/44aaba9c7ee5fa1c59be3941e3420c1fa93aa337))
- **DateInput:** set focus to input when calendar is open ([b627722](https://github.com/AdmiralDS/react-ui/commit/b627722a8db9755f3b841067125c2a81c3faf139))
- fix Range export ([1917e53](https://github.com/AdmiralDS/react-ui/commit/1917e53c91e20712f7155d03295b5a40a8bdbca4))
- fix tsconfig (need npm upgrade after merge to local brunch) ([40df47d](https://github.com/AdmiralDS/react-ui/commit/40df47df164b44451fee4539ffa17b335494186c))
- **Slider:** fix problems with animation, add type 'any' for step prop ([9e7cf2c](https://github.com/AdmiralDS/react-ui/commit/9e7cf2c52e6de172e01b55495435f4c70c1a6281))
- **Storybook:** pass loading and disabled in DropMenu stories examples ([3ffe082](https://github.com/AdmiralDS/react-ui/commit/3ffe0824dc6f75acba542f2a222cb81db30052de))
- **Table:** update CheckboxCell and ExpandCell dimensions ([3edccec](https://github.com/AdmiralDS/react-ui/commit/3edccecaaac4ee7b2da4abcd4307bc56714140c2))
- **TagMenu:** pass id to Menu's selected prop ([d5f277e](https://github.com/AdmiralDS/react-ui/commit/d5f277e74d2e40cc52aa3dda615ffcf6d058e611))
- **Tree,MenuItemWithCheckbox:** fix parent checkbox status ([729d870](https://github.com/AdmiralDS/react-ui/commit/729d87069fd22dba1e01c3131827559947453f3e))

### [3.0.1](https://github.com/AdmiralDS/react-ui/compare/v3.0.0...v3.0.1) (2022-10-13)

## [3.0.0](https://github.com/AdmiralDS/react-ui/compare/v2.5.0...v3.0.0) (2022-10-12)

### ⚠ BREAKING CHANGES

- **Tooltip, TooltipHoc:** change api for Tooltip and TooltipHoc

### Features

- **FileInput:** add FileInput instead of FileUploader ([d927c41](https://github.com/AdmiralDS/react-ui/commit/d927c416b3e878f6eb470dd4c30c441afaa5cbb0))
- **FileInput:** add status and extraText props ([f1a1079](https://github.com/AdmiralDS/react-ui/commit/f1a107940cdb4e399ef613b30fdda7034b6641ff))
- **Menu:** update initial hover position ([df34fd5](https://github.com/AdmiralDS/react-ui/commit/df34fd592b97e6f0b3ef7bbe53c70d50c8fe51ef))

### Bug Fixes

- **FileInput:** add synchronization with native input file list ([91626a9](https://github.com/AdmiralDS/react-ui/commit/91626a9ab96e9dea212bb0091055b3c16932d6b0))
- **FileInput:** fix outline focus ([f325893](https://github.com/AdmiralDS/react-ui/commit/f325893d8a77312469b88a052aff89f73894acde))
- **Locale:** remove deprecated props instead which locale prop should be used ([3e603a1](https://github.com/AdmiralDS/react-ui/commit/3e603a18b5c058cfb7763f9ad5278a597272444b))

- **Tooltip, TooltipHoc:** change api, add opportunity to use controlled and uncontrolled components ([e216a6d](https://github.com/AdmiralDS/react-ui/commit/e216a6d473421aeb7812f1fe4eabfcb4260786f2))

## [2.5.0](https://github.com/AdmiralDS/react-ui/compare/v2.4.0...v2.5.0) (2022-10-04)

### Features

- **Components:** add dropContainerCssMixin prop for components with drop down ([4de4e05](https://github.com/AdmiralDS/react-ui/commit/4de4e05e02f7d46c752638f1d8d070470302fc19))

### Bug Fixes

- **Menu:** fix styles ([3518783](https://github.com/AdmiralDS/react-ui/commit/35187835ff15833673f9aa8a288d2d46a4784d4c))
- **SuggestInput:** fix double scroll ([d004158](https://github.com/AdmiralDS/react-ui/commit/d0041584e8b88020d10b844e25eedc0854853454))
- wrong entry name mappings and CRA5 workaround ([335f496](https://github.com/AdmiralDS/react-ui/commit/335f496f03b95f8f60b436b37345c05b2873eded))

## [2.4.0](https://github.com/AdmiralDS/react-ui/compare/v2.3.0...v2.4.0) (2022-09-29)

### Features

- **SuggestInput:** add storybook example with filtering results ([5d5c643](https://github.com/AdmiralDS/react-ui/commit/5d5c643f561505ae4c84d258b895605cf1f38d1d))
- **SuggestInput:** add storybook example with no matches ([2d3cf54](https://github.com/AdmiralDS/react-ui/commit/2d3cf543f56a61c7271d656a7edbb8d4a4916a44))
- **Toast:** add return id to addToast method, add removeById method ([0c17ede](https://github.com/AdmiralDS/react-ui/commit/0c17ede86289469ab9852d98efeeb6f52debb3b4))

### Bug Fixes

- **Breadcrumbs:** fix bug with items update and incorrect menu ([cac4305](https://github.com/AdmiralDS/react-ui/commit/cac43055d425b333287eae5f8aac02a8f09b0da6))
- **Table:** fix column.title interface ([eb70d79](https://github.com/AdmiralDS/react-ui/commit/eb70d7997caa8c1a78b7a6005c9cf295ef168ae6))
- **Toast:** fix default width ([ecdf664](https://github.com/AdmiralDS/react-ui/commit/ecdf66445cf8958240b2d504efb4f07e106a466d))
- **Tree:** leave line selected after toggle expand and checkbox ([e383421](https://github.com/AdmiralDS/react-ui/commit/e3834213612e308b2459c1432500c903d6fc5ca2))
- **Tree:** set cursor to default when TreeNode is disabled ([4caad24](https://github.com/AdmiralDS/react-ui/commit/4caad241e2149f191aa06a7c437391069bb262a9))

## [2.3.0](https://github.com/AdmiralDS/react-ui/compare/v2.2.2...v2.3.0) (2022-09-23)

### Features

- **DateInput:** use DropdownContainer instead of deprecated Dropdown ([e9da26d](https://github.com/AdmiralDS/react-ui/commit/e9da26da202d0837c1879341de31e03bd360b8e8))
- **Menu:** add renderTopPanel and renderBottomPanel props ([e6352e7](https://github.com/AdmiralDS/react-ui/commit/e6352e7d02a690d19714141e8554ef5f12f1a92e))
- **NumberInput, SliderInput, SliderRange:** disable opportunity to enter minus char if minValue >= 0 ([4474f43](https://github.com/AdmiralDS/react-ui/commit/4474f4378aa3033c254f1f3734f8abdb400f129f))
- **SuggestInput:** add highlightFormat prop ([6ce4c63](https://github.com/AdmiralDS/react-ui/commit/6ce4c63259318032df914a3b6a5c222588e5792c))
- **SuggestInput:** use Menu instead of deprecated DropDown ([346820f](https://github.com/AdmiralDS/react-ui/commit/346820fbdf6ad5fff400aaea8f4f51d337bb330a))
- **Table:** add prop disableResize for column ([d3a741d](https://github.com/AdmiralDS/react-ui/commit/d3a741d10fd2407a2178df0777e4f926c49da306))
- **Table:** use DropdownContainer instead of deprecated DropDown in Filter ([3fcd4f4](https://github.com/AdmiralDS/react-ui/commit/3fcd4f4012e79f0bd1906754cc16b8e1e2bde9fc))
- **TimeInput:** use Menu instead of deprecated DropDown ([22e7783](https://github.com/AdmiralDS/react-ui/commit/22e778378d9982d9442a83355dbdf0a740499a95))

### Bug Fixes

- **Hint:** add utils to position hint according to page scroll ([08dc1f1](https://github.com/AdmiralDS/react-ui/commit/08dc1f1fde7e768b7879b183bedfb3d6e2e51cf5))
- **SuggestInput:** MessagePanel styles ([e50c7b5](https://github.com/AdmiralDS/react-ui/commit/e50c7b5a3901af4c9ebc2e9df9c7331e62eae86d))
- **Table:** disable header checkbox when rowList is empty ([efd9cbb](https://github.com/AdmiralDS/react-ui/commit/efd9cbbf8192300145901643fe1c2b1b398269fc))
- **Table:** fix action and overflowMenu position on horizontal scroll ([1637dc7](https://github.com/AdmiralDS/react-ui/commit/1637dc76063afd10243f07bdf5875e61a67c471e))
- **Table:** fix bug with columnList and resize ([90ac571](https://github.com/AdmiralDS/react-ui/commit/90ac5714e4e89093fdb1e1782cef16985d935045))
- **Table:** fix bug with row action, row overflowMenu and scroll ([eb74ab6](https://github.com/AdmiralDS/react-ui/commit/eb74ab628fd7a3932e398dab9babd6fd6900c414))
- **Table:** fix bug with virtual scroll and small number of rows ([3b99f57](https://github.com/AdmiralDS/react-ui/commit/3b99f57c2aae6bc201f73b9aabd8c6b37e0149cb))
- **Table:** fix problem with checkboxes and columns widths ([cc2b5e4](https://github.com/AdmiralDS/react-ui/commit/cc2b5e4262dc56cb3c1c07a98204fb582fa55591))
- **TextInput:** fix icon padding ([238a177](https://github.com/AdmiralDS/react-ui/commit/238a177b9bd3b4e7c64d5d20557da935d77ecbdf))

### [2.2.2](https://github.com/AdmiralDS/react-ui/compare/v2.2.1...v2.2.2) (2022-09-15)

### Bug Fixes

- **InputEx:** wrong typing cause storybook error ([686d63a](https://github.com/AdmiralDS/react-ui/commit/686d63ae650093906a477149a25993fa636824db))

### [2.2.1](https://github.com/AdmiralDS/react-ui/compare/v2.2.0...v2.2.1) (2022-09-15)

### Bug Fixes

- **Breadcrumbs:** fix bug with hidden menu breadcrumbs and router link ([19789da](https://github.com/AdmiralDS/react-ui/commit/19789dafc6d51cf601d7614c48b6c199a603b4f7))
- readonly and disabled component behavior ([64e33f3](https://github.com/AdmiralDS/react-ui/commit/64e33f3be0d7ac2a66ef9140d384e23f30a4899e))
- **Table:** fix horizontal scroll when emptyMessage displays ([ff266e3](https://github.com/AdmiralDS/react-ui/commit/ff266e344dce251a8c6e0fb69f8c844676826787))

## [2.2.0](https://github.com/AdmiralDS/react-ui/compare/v2.1.0...v2.2.0) (2022-09-12)

### Features

- **Table:** add forwardRef for RowAction ([2c45788](https://github.com/AdmiralDS/react-ui/commit/2c457883961efe0fdfd056497fafeac4dd8a0dca))
- **TimeInput:** add uncontrolled mode ([577b009](https://github.com/AdmiralDS/react-ui/commit/577b009e460fb8badd25588a583df0b436914542))

### Bug Fixes

- **AvatarGroup:** set className to wrapper ([531f977](https://github.com/AdmiralDS/react-ui/commit/531f9775c763061f0494b71a877cfa2d3d682a40))
- **Badge:** add ref passing ([dc0c860](https://github.com/AdmiralDS/react-ui/commit/dc0c8607dbe332b704820c8274d28e01a07b4731))
- **DateInput:** change default input handler ([8136839](https://github.com/AdmiralDS/react-ui/commit/8136839a7505ac071501ed538b25718d67b2bd7b))
- **GroupActionsPane:** add property for disable table settings buttons ([b04ef8f](https://github.com/AdmiralDS/react-ui/commit/b04ef8f2f90b413b6011850373309e7460afcb85))
- **InputEx:** fix close option on select, fix focus stealing on open click ([d2897a4](https://github.com/AdmiralDS/react-ui/commit/d2897a475e92b5fae097a7d49cc76104a1b92ab4))
- **InputEx:** fix suffix option highlight ([ec09d39](https://github.com/AdmiralDS/react-ui/commit/ec09d392caa750e89ac4c51f480e12a7c56463ab))
- **InputEx:** text wrap on resize ([dca4127](https://github.com/AdmiralDS/react-ui/commit/dca4127711f765d4e71160dd80c2dcf29ff0e95e))
- **MultiButton:** set className to wrapper ([3345bf3](https://github.com/AdmiralDS/react-ui/commit/3345bf32e07678bbc219b069539c8a33f0734a41))
- **SliderInputField, SliderRangeField:** fix problem with field overflow ([88857d7](https://github.com/AdmiralDS/react-ui/commit/88857d7bfe7bc17bcfa6d1167c891ddf2dbab308))
- **Table:** update column percent width on table resize ([2045712](https://github.com/AdmiralDS/react-ui/commit/2045712393301d4f1b21888bb54eec7029292cd7))
- **TimeInput:** fix problem with invalid numbers enter ([3d268aa](https://github.com/AdmiralDS/react-ui/commit/3d268aa5179ab2d8df6ad0817b388992b259e522))
- **Tree:** add TreeNode to export ([be3101e](https://github.com/AdmiralDS/react-ui/commit/be3101ed1ea6cec38fd3112a5bee668caef81409))

## [2.1.0](https://github.com/AdmiralDS/react-ui/compare/v2.0.0...v2.1.0) (2022-08-31)

### Features

- **EditMode:** add dimension XXL ([e5c390c](https://github.com/AdmiralDS/react-ui/commit/e5c390c1f5486f5ec3387aff29765cc5ca385734))
- **Stepper:** add mobile prop, make step width adaptive ([ae32953](https://github.com/AdmiralDS/react-ui/commit/ae32953375cd53bd58f1175975f93fcdb1b0f97f))
- **Table:** add row group ([5595afe](https://github.com/AdmiralDS/react-ui/commit/5595afe147eedf82233b09a5e64c61e750e85bca))
- **Table:** add Tooltip example for icons ([e67765e](https://github.com/AdmiralDS/react-ui/commit/e67765efa0da4dd48727f234698cceef7a649c13))
- **Table:** add Tooltip example for icons ([57ea7c8](https://github.com/AdmiralDS/react-ui/commit/57ea7c8d79d690c98ed9aacc0593ec4533b00501))
- **Table:** add TooltipHoc example for icons ([a86f248](https://github.com/AdmiralDS/react-ui/commit/a86f2483298ea2da4faa5ef98d146d50f78d5dac))
- **Theme:** add localization params to theme, define ru, en, en-US locales, move all text constants from components to theme locale ([5284ab5](https://github.com/AdmiralDS/react-ui/commit/5284ab50421dcb6c2d30f109ce7d956f1b1b1dc8))
- **Typography:** add new text style 'Caption/Caption 2' ([cae23e2](https://github.com/AdmiralDS/react-ui/commit/cae23e262960c301e3a4a87334ff7e1215712bad))

### Bug Fixes

- [#348](https://github.com/AdmiralDS/react-ui/issues/348) [#346](https://github.com/AdmiralDS/react-ui/issues/346) ([0449bc5](https://github.com/AdmiralDS/react-ui/commit/0449bc56b10135d41ea70c3ed5a60ce55ba4be08))
- **OverflowMenu:** fix component size ([c0ba3cb](https://github.com/AdmiralDS/react-ui/commit/c0ba3cb701270e509460366ada000fbf6f7155d2))
- **PaginationOne:** fix setting className to container ([0ad2bf8](https://github.com/AdmiralDS/react-ui/commit/0ad2bf8dbc9b510c9aa205936869231eea4c0ad7))
- **Storybook:** update icon components ([d05bd10](https://github.com/AdmiralDS/react-ui/commit/d05bd10b998d15e8a76d107864c876ac0b3c2bef))

## [2.0.0](https://github.com/AdmiralDS/react-ui/compare/v1.10.0...v2.0.0) (2022-08-23)

### ⚠ BREAKING CHANGES

- **TooltipHoc:** refactor Tooltip, change api

### Features

- **FormFields, Components with DropMenu:** pass data-attributes to field container and dropdown container ([7adb55b](https://github.com/AdmiralDS/react-ui/commit/7adb55bf1d92bdbf6a7a52969048a3a41a60c826))
- **Select, Input:** add loading indicator to Select & Input, remove property loadingMessage ([6244198](https://github.com/AdmiralDS/react-ui/commit/624419840535aaa7da97bf18bf4f42b8eec85c8b))
- **themes:** update color tokens ([d444635](https://github.com/AdmiralDS/react-ui/commit/d4446351bf7c34ac2db2114db8fda0474ebaaa1e))
- **TooltipHoc:** add component TooltipHoc ([9acb570](https://github.com/AdmiralDS/react-ui/commit/9acb5701290474f8a3247749304a6aed48931db4))

### Bug Fixes

- **Chips:** fix non clickable closeIcon ([5f14da4](https://github.com/AdmiralDS/react-ui/commit/5f14da43f6f4170f70e82ed77a9460e6e201bd20))
- **Field:** flex layout must not overflow ([49c276e](https://github.com/AdmiralDS/react-ui/commit/49c276e37b74e3079e2224103911ff1e8dc4c0ed))
- **PhoneInputField:** add click on flag icon to open flag list container ([7f7c9ee](https://github.com/AdmiralDS/react-ui/commit/7f7c9ee7500be18363f60104e9c39694dfae6068))

## [1.10.0](https://github.com/AdmiralDS/react-ui/compare/v1.9.0...v1.10.0) (2022-08-17)

### Features

- **ContentSwitcher:** add OnlyIcon example ([5c729db](https://github.com/AdmiralDS/react-ui/commit/5c729db6927680fa0eca776955c8b5b52a05bad4))
- **Menu, DropMenu:** add example with Checkboxes and Radiobuttons ([7ab46b9](https://github.com/AdmiralDS/react-ui/commit/7ab46b9195b58b844c57441f712753b3cc29d97e))
- **Menu, DropMenu:** add example with Tooltip ([7873739](https://github.com/AdmiralDS/react-ui/commit/7873739e9c327d176b2782ca7c3c8886299d4c2c))
- **TextArea:** update hover and focus styles with success/error status ([de2337a](https://github.com/AdmiralDS/react-ui/commit/de2337ad409e9a151b78cc56835959158fc6f009))
- **TextInput:** update hover and focus styles with success/error status ([48c82db](https://github.com/AdmiralDS/react-ui/commit/48c82db58ad663ceb785f7c40d750fd051314781))

### Bug Fixes

- **Checkbox:** hide hover in disabled state ([e9b37f8](https://github.com/AdmiralDS/react-ui/commit/e9b37f896da3cd1dc0989056928836fed56f1053))
- **Checkbox:** hide hover in disabled state ([eb0e325](https://github.com/AdmiralDS/react-ui/commit/eb0e32566d6d869481fb23e3087bcaf5a4191a49))
- **Chips:** fix background color in outlined appearance ([875369b](https://github.com/AdmiralDS/react-ui/commit/875369bfeeb9df2939bc77d51abb8bb3fcfb307d))
- **Chips:** fix closeIcon color ([d3ce00d](https://github.com/AdmiralDS/react-ui/commit/d3ce00decdb2dc981973f247699d9e08b5c47b37))
- **Chips:** fix style ([80de973](https://github.com/AdmiralDS/react-ui/commit/80de973f42ce172f6888f07075e51d35b52de882))
- **EditMode:** fix read only state ([0bbeb21](https://github.com/AdmiralDS/react-ui/commit/0bbeb21b034742e36dadc91238c35774487b92e1))
- **NumberInput:** fix readOnly background color ([66f72af](https://github.com/AdmiralDS/react-ui/commit/66f72afd2828028ef49ee7264b484b7d16e35603))
- **PhoneNumberInput:** fix Chevron transform in disabled state ([56182a4](https://github.com/AdmiralDS/react-ui/commit/56182a440abf485ccb29ab62862209c4b5b8e356))
- **SuggestInput:** add status prop ([ab49fef](https://github.com/AdmiralDS/react-ui/commit/ab49fefafb3c205455b8f7f0d09a45682a39b6ab))
- **Tag:** remove Tooltip Wrapper from Tag and fix some styles so that Tag can be correctly embeded in other components ([a4de402](https://github.com/AdmiralDS/react-ui/commit/a4de402f9393fdbb79774b2332ec0bd61d7d2302))
- **TextArea:** fix changing colors after switching theme ([efe3a52](https://github.com/AdmiralDS/react-ui/commit/efe3a524b169a4ea2956465fbbc93ea071b8fcfb))
- **TextArea:** fix text color in disabled state ([c5a6a8a](https://github.com/AdmiralDS/react-ui/commit/c5a6a8acfcfd96740249a524a83eccd41bb4f216))
- **TextInput:** fix changing colors after switching theme ([7da4e06](https://github.com/AdmiralDS/react-ui/commit/7da4e0647372ca61e4445a458f7d8ce244964c77))

## [1.9.0](https://github.com/AdmiralDS/react-ui/compare/v1.8.0...v1.9.0) (2022-08-09)

### Features

- **FieldSet:** add example with required mark for Checkboxes ([cb3a63f](https://github.com/AdmiralDS/react-ui/commit/cb3a63f934240e0f7078d5b8cd4766bb8955aba9))
- **MenuButton:** add example with icons ([c900e70](https://github.com/AdmiralDS/react-ui/commit/c900e7079870ed2ed0df2a9701679127afd777b5))
- **Table:** add multi level sort ([4b622f4](https://github.com/AdmiralDS/react-ui/commit/4b622f4a2e53a9b0df9af9b8ed8e630bb76206eb))
- **TagMenu:** add TagMenu component ([5c11698](https://github.com/AdmiralDS/react-ui/commit/5c116984f1218a9fad73db535ab0b27c27508eed))
- **themes:** add new color Special/Dark Static Neutral 70 ([ab64a2d](https://github.com/AdmiralDS/react-ui/commit/ab64a2d0ea51d97477ae1d9df5d818ec9b0abb89))
- **themes:** change Modal opacity level to 60% in Dark theme ([7d432ac](https://github.com/AdmiralDS/react-ui/commit/7d432ac6b1ef4baeed293727b1def2cb19beb904))

### Bug Fixes

- **Badge:** display badge with value 0 ([9603b77](https://github.com/AdmiralDS/react-ui/commit/9603b77157d999db349f33bbdb65a75ae5f3b01b))
- **Checkbox:** add stories examples ([c762835](https://github.com/AdmiralDS/react-ui/commit/c762835d5a8ae6683a6e7d36bd9047352553b3e9))
- **Field:** label text-align ([4130b77](https://github.com/AdmiralDS/react-ui/commit/4130b7791692c429b142b914b32e120bfc2436f0))
- **FieldSet:** place '\*' after legend when required ([5a69ca4](https://github.com/AdmiralDS/react-ui/commit/5a69ca41be39bd1d998eb65fb9ef455aacc208a9))
- **FieldSet:** set legend font color with error status ([19f788f](https://github.com/AdmiralDS/react-ui/commit/19f788f7bc98def6ed662fbaacb64323cd05a30d))
- **NumberInput:** fix bug with input size and placeholder ([2820458](https://github.com/AdmiralDS/react-ui/commit/2820458fcc9bb336a5be00a31b81b34f433ee279))
- **Select:** enable pointer events on disabled control ([b61b3a2](https://github.com/AdmiralDS/react-ui/commit/b61b3a22a9162b32c84b00caff217187d9a016bd))
- **Table:** add tooltip for column title if text is overflow ([d0fa896](https://github.com/AdmiralDS/react-ui/commit/d0fa896ed7cdc687411d6c9a03ec521220f591f8))

## [1.8.0](https://github.com/AdmiralDS/react-ui/compare/v1.7.0...v1.8.0) (2022-07-28)

### Features

- **Chips:** add badge ([f62619f](https://github.com/AdmiralDS/react-ui/commit/f62619f28a0260f96c714ca368979bc0d58b4750))
- **EditMode:** remove displayStatusIcon prop ([571d8e3](https://github.com/AdmiralDS/react-ui/commit/571d8e3b385089b4d8f8a37f1f341fb14e6e5459))
- **Hint:** add props visible and onVisibilityChange to use component as controlled ([f112f15](https://github.com/AdmiralDS/react-ui/commit/f112f15622c77ac7c7fb77ba8b63fcfbad407e9b))
- **NumberInput:** refactor icons and remove displayClearIcon prop ([13addbe](https://github.com/AdmiralDS/react-ui/commit/13addbe75d23cf13e18bd64ac1ea2d9c9192afbe))
- **PaginationOne:** use DropMenu instead of DropDown ([6d582ee](https://github.com/AdmiralDS/react-ui/commit/6d582ee6f3526e3f283f82797860450f23be182e))
- **PhoneNumberInput:** remove displayStatusIcon prop, fix readOnly style ([228aa6a](https://github.com/AdmiralDS/react-ui/commit/228aa6a6a724a59576c1be53ea4ba70269fd8e4d))
- **Select:** remove displayStatusIcon prop ([5ee25ba](https://github.com/AdmiralDS/react-ui/commit/5ee25ba696b20f8e08cc496e66f2b8c3963e7d06))
- **SliderRange:** add readOnly prop to component, fix readOnly state in input components ([af8fb22](https://github.com/AdmiralDS/react-ui/commit/af8fb224cd28fe54ef2033fc7c6575dd106f28e0))
- **SuggestInput, TextArea, TimeInput:** remove displayStatusIcon prop, refactor icons with InputIconButton component ([c95e40b](https://github.com/AdmiralDS/react-ui/commit/c95e40b68d034fa40bf276be828f5b466257696b))
- **TextInput:** refactor icons and remove displayStatusIcon prop ([127b7cc](https://github.com/AdmiralDS/react-ui/commit/127b7cc5fac3ad2652374afa4aeae081e2e83a24))
- **Toggle:** set new color in active disabled state ([850cf27](https://github.com/AdmiralDS/react-ui/commit/850cf2790c6a1b0853e191da9745f494c05f54a6))

### Bug Fixes

- **PaginationOne:** fix button text color ([95cb30a](https://github.com/AdmiralDS/react-ui/commit/95cb30a5f6f6cb058d4dbe7a47e4cbffadc62680))

## [1.7.0](https://github.com/AdmiralDS/react-ui/compare/v1.6.0...v1.7.0) (2022-07-19)

### Features

- **Table:** add emptyMessage prop to show that there are no matches after filtration ([9664b5f](https://github.com/AdmiralDS/react-ui/commit/9664b5f84a75e7ad013e04172741c368457f918e))
- **Table:** add id prop in onRowSelectionChange callback ([d847f47](https://github.com/AdmiralDS/react-ui/commit/d847f475743e11c73b923d172e04a3a5dd593ffc))
- **Table:** add single row action as alternative to overflowMenu ([ecd90e9](https://github.com/AdmiralDS/react-ui/commit/ecd90e95d3dd5e582e305a7655764070dece6992))

### Bug Fixes

- **GroupActionPane:** change usage api ([fa24a2b](https://github.com/AdmiralDS/react-ui/commit/fa24a2b4fbb87480af3b5bcb64b4b0384ef7472e))
- **OverflowMenu:** fix focus style and fix OverflowMenu dimension in Breadcrumbs component ([ae4ceaa](https://github.com/AdmiralDS/react-ui/commit/ae4ceaaeeeca11b8b634c8403f163a0650bd83cb))
- **Select:** adjust height and label font ([5c2d75b](https://github.com/AdmiralDS/react-ui/commit/5c2d75b4d4cf1c949bfd99f1be02998c646e51d1))

## [1.6.0](https://github.com/AdmiralDS/react-ui/compare/v1.5.2...v1.6.0) (2022-07-12)

### Features

- **Calendar:** calendar has fixed height ([41a3d43](https://github.com/AdmiralDS/react-ui/commit/41a3d43dcfdbba902fd6cffad5ba537ae197b627))
- **DropdownProvider:** add DropdownProvider component to handle with multiple dropdowns clickoutside ([df69f80](https://github.com/AdmiralDS/react-ui/commit/df69f80f3ac8aeb1c2a322d139ff53ee45ffb08d))

### Bug Fixes

- **Select:** add props for custom messages on loading and empty ([4b27139](https://github.com/AdmiralDS/react-ui/commit/4b27139094420038c37a2e7df766148cd2f22e66))
- **Select:** when select component is out of visible aria drop option container must settle with its position ([93d663e](https://github.com/AdmiralDS/react-ui/commit/93d663e09a99ad147fd28565815b9a2066046022))
- **Table:** reduce some unneccesary data attributes ([b3c9245](https://github.com/AdmiralDS/react-ui/commit/b3c9245eb4765594673980e5a680d6e80200d421))

### [1.5.2](https://github.com/AdmiralDS/react-ui/compare/v1.5.1...v1.5.2) (2022-07-06)

### Bug Fixes

- **DateField:** id must be populated on label when set on component ([83d4153](https://github.com/AdmiralDS/react-ui/commit/83d41537195d106880bd94baf84c331e1f8a6fdd))
- **NumberInput:** add recalculation on fonts loading ([eb871e5](https://github.com/AdmiralDS/react-ui/commit/eb871e59622fb1ff8717c597c27b9ae9b0dc8052))

### [1.5.1](https://github.com/AdmiralDS/react-ui/compare/v1.5.0...v1.5.1) (2022-07-04)

### Bug Fixes

- chrome 84, inset css rule is not supported ([7d7a21f](https://github.com/AdmiralDS/react-ui/commit/7d7a21fac63213a4250fd23cfd3abd6d753d56cd))
- **TabMenu:** fix active button tab color ([8e4617b](https://github.com/AdmiralDS/react-ui/commit/8e4617bebcbcb4fe242baae4ec777e7275efbc8b))

## [1.5.0](https://github.com/AdmiralDS/react-ui/compare/v1.4.2...v1.5.0) (2022-06-29)

### Features

- **DropMenu:** add width prop ([6a3571f](https://github.com/AdmiralDS/react-ui/commit/6a3571fb4244845237d4f96ee95fcf531049fc1d))
- **MultiButton:** use new DropMenu instead of Dropdown ([94e9784](https://github.com/AdmiralDS/react-ui/commit/94e9784d93ae676f3ef20093347847bc46277b4f))
- **SliderInput:** add opportunity to customize labels for slider marks ([9c726ee](https://github.com/AdmiralDS/react-ui/commit/9c726eeb1c619b18d5ae9d1390535b5a03eae67a))

### Bug Fixes

- **Breadcrumbs:** fix bug with dimension ([e19e12b](https://github.com/AdmiralDS/react-ui/commit/e19e12b630ba67751727b4a7f5dc645487dc26f3))
- **MenuButton:** add menuWidth and menuMaxHeight ([34646db](https://github.com/AdmiralDS/react-ui/commit/34646dbe1773c0cddf0946a482f6274006917ec6))
- **NumberInput:** fix bug with copied value and precision 0 ([1c78d10](https://github.com/AdmiralDS/react-ui/commit/1c78d1034aca6268eaf3c51297f2062b4a344d70))

### [1.4.2](https://github.com/AdmiralDS/react-ui/compare/v1.4.1...v1.4.2) (2022-06-28)

### [1.4.1](https://github.com/AdmiralDS/react-ui/compare/v1.4.0...v1.4.1) (2022-06-28)

### Bug Fixes

- **FileUploader:** fix [#189](https://github.com/AdmiralDS/react-ui/issues/189) ([e9789a8](https://github.com/AdmiralDS/react-ui/commit/e9789a8a53aa7f7d8b1189dc01caf022058f8121))

## [1.4.0](https://github.com/AdmiralDS/react-ui/compare/v1.3.1...v1.4.0) (2022-06-27)

### Features

- **Avatar:** add opportunity to customize Avatar icon color and status color, add opportunity to use different avatars in AvatarGroup ([c9ebfb5](https://github.com/AdmiralDS/react-ui/commit/c9ebfb516ed3615f9e6df6e01c324581dcdc2a71))
- **Breadcrumbs:** remove ReactDOM.render method, refactor component ([d3512ec](https://github.com/AdmiralDS/react-ui/commit/d3512ecd70ffdcf8ce2ebe7e4f6415c6434f99a4))
- **Table:** add opportunity to disable row checkbox ([d91e447](https://github.com/AdmiralDS/react-ui/commit/d91e4476e958dd0f8f9dfca9f3c91d3f37ee072a))

### Bug Fixes

- **OverflowMenu:** fix active style ([d4d24aa](https://github.com/AdmiralDS/react-ui/commit/d4d24aa4545d31d9d70916e47ad675cd2da07e73))

### [1.3.1](https://github.com/AdmiralDS/react-ui/compare/v1.3.0...v1.3.1) (2022-06-20)

### Bug Fixes

- **Button:** should rerender only when props changed ([9bddc96](https://github.com/AdmiralDS/react-ui/commit/9bddc9662d4adccd7d5d1f12ca8611343a4ce036))

## [1.3.0](https://github.com/AdmiralDS/react-ui/compare/v1.2.1...v1.3.0) (2022-06-16)

### Features

- **Select:** add styles for multiple select in readOnly state ([de37f71](https://github.com/AdmiralDS/react-ui/commit/de37f71adda899fdea8b332375351189cad46376))

### Bug Fixes

- **Select:** fix drop button position for custom content in select ([92f1e47](https://github.com/AdmiralDS/react-ui/commit/92f1e47d5827be4c6f44fe09d9441a937e86a1e6))
- **SuggestInput:** fix event for handling option selection ([36a6489](https://github.com/AdmiralDS/react-ui/commit/36a64897e507e984165ac5fe9c5188708ae59e21))

### [1.2.1](https://github.com/AdmiralDS/react-ui/compare/v1.2.0...v1.2.1) (2022-06-14)

### Bug Fixes

- **MenuButton:** fix tests ([a583fd5](https://github.com/AdmiralDS/react-ui/commit/a583fd53093652f113cbc20c5d42292a34af4ab4))

## [1.2.0](https://github.com/AdmiralDS/react-ui/compare/v1.1.0...v1.2.0) (2022-06-10)

### Features

- **Breadcrumbs:** update use of OverflowMenu ([e844c3f](https://github.com/AdmiralDS/react-ui/commit/e844c3fe3978edf311fa56f0ef81b031d2e2d0ba))
- **Modal:** add opportunity to hide CloseIcon ([fb6ef56](https://github.com/AdmiralDS/react-ui/commit/fb6ef56d70040cc418d0de3dead0c8177a446106))
- **Select:** add styles for readOnly state ([d2098ac](https://github.com/AdmiralDS/react-ui/commit/d2098ac29779685859f7a0e006d850c97116f5ee))
- **Table:** update use of OverflowMenu ([2d79ec1](https://github.com/AdmiralDS/react-ui/commit/2d79ec145c1bb58570a029a9f552a05adbaabcd2))
- **TabMenu:** use OverflowMenu component ([f658620](https://github.com/AdmiralDS/react-ui/commit/f658620339ef87221d778e5a9f9249ac03208342))
- **TextButtonMenu:** add TextButtonMenu ([1437a6e](https://github.com/AdmiralDS/react-ui/commit/1437a6e7e37eb0157a962d6a14a59ce6a5361980))

### Bug Fixes

- **DateInput:** add icon prop for alternative icon ([e95f665](https://github.com/AdmiralDS/react-ui/commit/e95f6658c6ccaaac621523400e017a0e77cfca75))
- **IconButton:** fix icon size ([27553e3](https://github.com/AdmiralDS/react-ui/commit/27553e33e48aa18ba8e0f776da1e514c2fdab5a3))
- **Modal:** remove overlay blur ([96e5162](https://github.com/AdmiralDS/react-ui/commit/96e51624477ea67f2538fbfcbbddefa858e61418))
- **OverflowMenu:** fix DropdownContainer position ([c903f3e](https://github.com/AdmiralDS/react-ui/commit/c903f3e2e8c28ad5bd0dc64801c7f4664e4b705e))
- **OverflowMenu:** use new DropDown ([55a86cd](https://github.com/AdmiralDS/react-ui/commit/55a86cd0dae516ab3a4f3cc664138447c51ee7b9))
- **Select:** input aria should be small when not in focus ([18982ad](https://github.com/AdmiralDS/react-ui/commit/18982ad384c5d5de2cc0d2fe6abaafe5569da656))
- **Select:** fix bug with placeholder color ([48a5b5d](https://github.com/AdmiralDS/react-ui/commit/48a5b5d4275c826c1d3c770cc603d38446b03ba7))
- **Select:** fix problem with label click and dropdown opening ([3e3be1b](https://github.com/AdmiralDS/react-ui/commit/3e3be1b01f8c5aa95be6fbef47b8f6ff18c0d869))
- **Select:** in readonly mode should not display drop icon ([83f7f4e](https://github.com/AdmiralDS/react-ui/commit/83f7f4edb7e1be2f76661f0201f8fd8afeaa8ce8))
- **SuggestInput:** fix timeout blur effect ([6d09233](https://github.com/AdmiralDS/react-ui/commit/6d092339655be4f2d5194f2cc684aa625a9bf04a))
- **SuggestInput:** in readonly mode should not display icon ([58af65f](https://github.com/AdmiralDS/react-ui/commit/58af65f1394a0315849c0d822e564367095e75fc))
- **TabMenu:** copy fix underline from Admiral 2.0 ([638480d](https://github.com/AdmiralDS/react-ui/commit/638480dbc43a5fe94bc75748a820954600631808))
- **TabMenu:** fix underline in mobile view ([52ffc72](https://github.com/AdmiralDS/react-ui/commit/52ffc722cc838dc0e3d827d807b2a991aa1dbc7b))
- **TextButton:** fix disabled and loading pointer events ([0349b03](https://github.com/AdmiralDS/react-ui/commit/0349b034d55537c0bf689cb7a861aac43a78a19b))

## [1.1.0](https://github.com/AdmiralDS/react-ui/compare/v1.0.0...v1.1.0) (2022-05-20)

### Features

- **Table:** replace column defaultSort with controlled sort parameter ([d6c2228](https://github.com/AdmiralDS/react-ui/commit/d6c2228e090b0356463f47e20fe7e4a968509c59))

### Bug Fixes

- **NumberInput:** fix bug with onBlur and precision 0 ([e87e489](https://github.com/AdmiralDS/react-ui/commit/e87e489317cb4e17967326b6614e09bbb769c313))
- **Table:** fix problem with hook in renderHeaderCell ([707b553](https://github.com/AdmiralDS/react-ui/commit/707b553ad54ece30c63616016a71a546b472b930))

### [1.0.0](https://github.com/AdmiralDS/react-ui/compare/v0.9.1...v1.0.0) (2022-05-18)

### Features

- **Menu:** add new components - Menu & DropDownContainer ([726aed0](https://github.com/AdmiralDS/react-ui/commit/726aed0f292af1029ed5d82fdd912c0910a03596))
- **Menu:** add new components - Menu & DropDownContainer ([739d8db](https://github.com/AdmiralDS/react-ui/commit/739d8dbfe01c938b5b43e23020d00cc5afbf63de))
- **Table:** add opportunity to use extraText in header ([22521bc](https://github.com/AdmiralDS/react-ui/commit/22521bce0324ab07b24056e556d83904b3c0ad99))
- **Table:** add opportunity to use OverflowMenu in table row ([cb1756c](https://github.com/AdmiralDS/react-ui/commit/cb1756c89c5b8125d3c54a215cb98c29b7db1d4e))
- **Table:** add virtual scroll for fixed row height ([638402f](https://github.com/AdmiralDS/react-ui/commit/638402f156d151df380adf5b3e0e6af859548501))

### Bug Fixes

- **Checkbox:** add disabled background color ([5035b14](https://github.com/AdmiralDS/react-ui/commit/5035b149df5e5dddae5944898f9c959fcdafe121))
- **FileUploader:** backport select file logic ([0ac8aef](https://github.com/AdmiralDS/react-ui/commit/0ac8aef1166634234678f86d20beae52f04e2295))
- **MenuButton:** add vertical paddings to Dropdown ([dd12039](https://github.com/AdmiralDS/react-ui/commit/dd120392d77f64cbad107fc7cbdc7c41ed72db56))
- **NumberInput:** fix formatting logic on onBlur or slider onChange ([ded4713](https://github.com/AdmiralDS/react-ui/commit/ded47135dfd6427cc5ffebc102dcde3c33198e76))
- **OverflowMenu:** fix hover ([cbe45a2](https://github.com/AdmiralDS/react-ui/commit/cbe45a21f482d80fede6ca5d03c49e01b4d25966))
- **OverflowMenu:** fix opened Button appearance ([5c94c14](https://github.com/AdmiralDS/react-ui/commit/5c94c143ecc8ef88e5184b42cd64f0a40716bcb2))
- **PhoneNumberInput:** fix delete "+" ([917ba0a](https://github.com/AdmiralDS/react-ui/commit/917ba0aebff7745d9a93d678e6f94d3378d8b4b5))
- **RadioButton:** add disabled background color ([d8d9c55](https://github.com/AdmiralDS/react-ui/commit/d8d9c5579adc2d1d934a1d21135cb727cfaf8371))
- **Select:** fix bug with Safari and several select components ([f5e4f24](https://github.com/AdmiralDS/react-ui/commit/f5e4f24e3440e60d309f7eb297b4cb98e23088e1))
- **Select:** fix problem with dropdown toggle behaviour ([2c3ac78](https://github.com/AdmiralDS/react-ui/commit/2c3ac78a81db00e234fe1f81765e5b375a2087c4))
- **SelectTree:** fix checkbox behaviour ([ff0d514](https://github.com/AdmiralDS/react-ui/commit/ff0d5143eab4ee2e750bf9156fa297a97330feab))
- **SelectTree:** fix next level offset ([da298a8](https://github.com/AdmiralDS/react-ui/commit/da298a8f478764c685e156dc834713e9cb71ed20))
- **SelectTree:** fix vertical line paddings ([8ee640e](https://github.com/AdmiralDS/react-ui/commit/8ee640e0c6bd8bd67b1bb84f776cf5e71ea02008))
- **Slider:** fix numeric points formatting ([063864f](https://github.com/AdmiralDS/react-ui/commit/063864f1b261c370f774e7147107ed145bb161af))
- **Table:** fix bug with vertical scroll compensator ([219157b](https://github.com/AdmiralDS/react-ui/commit/219157b2f8f0e23d95f2cceae05903d6967ee48f))
- **Table:** fix problem with header background when displayRowSelectionColumn is true ([7490711](https://github.com/AdmiralDS/react-ui/commit/7490711b93361fbb16a7220356484ae57710e18b))
- **Table:** fix problem with useRef hook ([01e1d86](https://github.com/AdmiralDS/react-ui/commit/01e1d862d65cadfdf0124007c99895a5583a0d9a))
- **TabOverflowMenu:** fix hover ([a17f427](https://github.com/AdmiralDS/react-ui/commit/a17f42714e05a4a11074877dc0d73652f591a394))
- **Toggle:** fix hover style ([49c5e34](https://github.com/AdmiralDS/react-ui/commit/49c5e34cff60b5378ff39db4279dc9b0445878ee))

### [0.9.1](https://github.com/AdmiralDS/react-ui/compare/v0.0.2...v0.9.1) (2022-04-20)

### Bug Fixes

- **Avatar:** use standard Tooltip ([ac474dc](https://github.com/AdmiralDS/react-ui/commit/ac474dc76cf265b86530fa35db720eec4c64587c))
- **Chips:** use standard Tooltip ([442fdba](https://github.com/AdmiralDS/react-ui/commit/442fdba81e1619f31881756150ae75122a2f1619))
- **FileUploader:** use standard Tooltip ([e94c80d](https://github.com/AdmiralDS/react-ui/commit/e94c80d8021aa5a41e1b3e6284f6265da8e85854))
- **NumberInput:** add event argument in onChange callback ([3a300ab](https://github.com/AdmiralDS/react-ui/commit/3a300ab34d3c7823d9c39946608cc889489eea2c))
- **Stepper:** use standard Tooltip ([45711a4](https://github.com/AdmiralDS/react-ui/commit/45711a4c0e65047fa85f8aacea1b47e31f74eb05))
- **Table:** fix icon styles for expanded row ([4d80668](https://github.com/AdmiralDS/react-ui/commit/4d80668e4dc5f75169e73047b1277c8447f40f5a))
- **Table:** fix sticky columns horizontal scroll ([7d250cb](https://github.com/AdmiralDS/react-ui/commit/7d250cb99c7cd34f704db45d9f32b5833754d69e))
- **TabOverflowMenu:** use standard Tooltip ([1699edb](https://github.com/AdmiralDS/react-ui/commit/1699edb8bc4a06a3bdf64d3536d45ddf8611cd9a))
- **Tag:** use standard Tooltip ([1b35c54](https://github.com/AdmiralDS/react-ui/commit/1b35c54bfdc71e4e583f022fa2efeee4e800140a))
