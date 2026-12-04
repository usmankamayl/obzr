// Темы по классам ОБЗР. Каждая тема содержит массив уроков.
const topicsData = {
    8: [
        {
            title: 'Безопасность в повседневной жизни',
            description: 'Личная безопасность, безопасность в быту, на транспорте и в школе',
            lessons: [
                 {
                     title: 'Состав и назначение Вооружённых Сил РФ',
                     file: 'pages/8-klass/sostav-i-naznachenie-vs-rf.html'
                 },
                 {
                     title: 'Основные образцы вооружения и военной техники ВС РФ',
                     file: 'pages/8-klass/osnovnye-obrazcy-vooruzheniya-i-voennoy-tehniki.html'
                 }
            ]
        },
        {
            title: 'Основы военной подготовки',
            description: 'Огневая подготовка: стрелковое оружие и ручные гранаты',
            lessons: [
                {
                    title: 'Виды, назначение и тактико-технические характеристики стрелкового оружия и ручных гранат',
                    file: 'pages/8-klass/strelkovoe-oruzhie-i-granaty.html'
                },
                {
                    title: 'Общевоинские уставы – закон жизни ВС РФ',
                    file: 'pages/8-klass/obshevoinskie-ustavy.html'
                }
            ]
        }
,
        {
            title: 'Общевоинские уставы и строевая подготовка',
            description: 'Взаимоотношения военнослужащих, дисциплина и строевые приёмы — базовые требования общевоинских уставов.',
            lessons: [
                {
                    title: 'Военнослужащие и взаимоотношения между ними',
                    file: 'pages/8-klass/voennosluzhaschie-i-vzaimootnosheniya-mezhdu-nimi.html'
                },
                {
                    title: 'Воинская дисциплина, её сущность и значение',
                    file: 'pages/8-klass/voinskaya-distsiplina-sushchnost-i-znachenie.html'
                },
                {
                    title: 'Строевые приёмы и движение без оружия',
                    file: 'pages/8-klass/stroevye-priemy-i-dvizhenie-bez-oruzhiya.html'
                },
            ]
        },

        {
            title: 'Безопасность личности и поведение в чрезвычайных ситуациях',
            description: 'Что такое опасность и риск, как действовать по сигналам и правилам в опасных и ЧС.',
            lessons: [
                {
                    title: 'Основы безопасности жизнедеятельности',
                    file: 'pages/8-klass/osnovy-bezopasnosti-zhiznedeyatelnosti.html'
                },
                {
                    title: 'Правила поведения в опасных и чрезвычайных ситуациях',
                    file: 'pages/8-klass/pravila-povedeniya-v-opasnyh-i-chrezvychaynyh-situaciyah.html'
                },
            ]
        },

        {
            title: 'Опасности в быту',
            description: 'Отравления, травмы, бытовые приборы, пожар — причины и порядок действий.',
            lessons: [
                {
                    title: 'Основные опасности в быту. Предупреждение бытовых отравлений',
                    file: 'pages/8-klass/osnovnye-opasnosti-v-bytu-preduprezhdenie-otravleniy.html'
                },
                {
                    title: 'Предупреждение бытовых травм',
                    file: 'pages/8-klass/preduprezhdenie-bytovyh-travm.html'
                },
                {
                    title: 'Безопасная эксплуатация бытовых приборов и мест общего пользования',
                    file: 'pages/8-klass/bezopasnaya-ekspluataciya-bytovyh-priborov-i-mest-obshchego-polzovaniya.html'
                },
                {
                    title: 'Пожарная безопасность в быту',
                    file: 'pages/8-klass/pozharnaya-bezopasnost-v-bytu.html'
                },
            ]
        },

        {
            title: 'Криминальные риски, коммунальные аварии, дорога',
            description: 'Как не попасть в криминальную ситуацию, что делать при аварии на коммунальных сетях, правила для пешехода и велосипедиста.',
            lessons: [
                {
                    title: 'Предупреждение ситуаций криминального характера',
                    file: 'pages/8-klass/preduprezhdenie-situaciy-kriminalnogo-haraktera.html'
                },
                {
                    title: 'Безопасные действия при авариях на коммунальных системах жизнеобеспечения',
                    file: 'pages/8-klass/bezopasnye-deystviya-pri-avariyah-na-kommunalnyh-sistemah.html'
                },
                {
                    title: 'Правила дорожного движения',
                    file: 'pages/8-klass/pravila-dorozhnogo-dvizheniya.html'
                },
            ]
        },
    ],
    9: [
        {
            title: 'Безопасность в чрезвычайных ситуациях',
            description: 'ЧС природного и техногенного характера, правила поведения',
            lessons: [
                {
                title: 'Безопасные действия при наводнении, цунами',
                file: 'pages/9-klass/bezopasnye-deystviya-pri-navodnenii-i-cunami.html'
                },
                {
                title: 'Безопасные действия при землетрясении, извержении вулкана',
                file: 'pages/9-klass/bezopasnye-deystviya-pri-zemletryasenii-i-izverzhenii-vulkana.html'
                },
                {
                    title: 'Безопасные действия при урагане, смерче, грозе',
                    file: 'pages/9-klass/bezopasnye-deystviya-pri-uragane-smerche-groze.html'
                },
                {
                    title: 'Экология и её значение для устойчивого развития общества',
                    file: 'pages/9-klass/ekologiya-i-ustoychivoe-razvitie.html'
                }
            ]
        },
        {
            title: 'Основы медицинских знаний и ЗОЖ',
            description: 'Здоровый образ жизни и факторы здоровья',
            lessons: [
                {
                    title: 'Общие представления о здоровье',
                    file: 'pages/9-klass/obschie-predstavleniya-o-zdorovie.html'
                }
            ]
        }
,
        {
            title: 'Здоровье и профилактика заболеваний',
            description: 'Инфекции и неинфекционные болезни, психическое здоровье подростка и меры профилактики.',
            lessons: [
                {
                    title: 'Предупреждение и защита от инфекционных заболеваний',
                    file: 'pages/9-klass/infekcionnye-zabolevaniya-profilaktika-i-zashchita.html'
                },
                {
                    title: 'Профилактика неинфекционных заболеваний',
                    file: 'pages/9-klass/profilaktika-neinfekcionnyh-zabolevaniy.html'
                },
                {
                    title: 'Психическое здоровье и психологическое благополучие',
                    file: 'pages/9-klass/psihicheskoe-zdorove-i-psihologicheskoe-blagopoluchie.html'
                },
            ]
        },

        {
            title: 'Первая помощь при неотложных состояниях',
            description: 'Алгоритм помощи, СЛР, устойчивое боковое положение и отработка навыков на практикуме.',
            lessons: [
                {
                    title: 'Первая помощь при неотложных состояниях',
                    file: 'pages/9-klass/pervaya-pomoshch-pri-neotlozhnyh-sostoyaniyah.html'
                },
                {
                    title: 'Практикум: отработка навыков первой помощи (часть 1)',
                    file: 'pages/9-klass/praktikum-pervaya-pomoshch-chast-1.html'
                },
                {
                    title: 'Практикум: отработка навыков первой помощи (часть 2)',
                    file: 'pages/9-klass/praktikum-pervaya-pomoshch-chast-2.html'
                },
            ]
        },

        {
            title: 'Общение и разрешение конфликтов',
            description: 'Активное слушание, я-сообщения, стратегии поведения в конфликте и переговоры по интересам.',
            lessons: [
                {
                    title: 'Общение — основа социального взаимодействия',
                    file: 'pages/9-klass/obshchenie-osnova-socialnogo-vzaimodeystviya.html'
                },
                {
                    title: 'Безопасные способы разрешения конфликтных ситуаций (часть 1)',
                    file: 'pages/9-klass/konfliktnye-situacii-sposoby-razresheniya-chast-1.html'
                },
                {
                    title: 'Безопасные способы разрешения конфликтных ситуаций (часть 2)',
                    file: 'pages/9-klass/konfliktnye-situacii-sposoby-razresheniya-chast-2.html'
                },
            ]
        },

        {
            title: 'Противодействие манипуляции',
            description: 'Приёмы давления, пауза, называние приёма и защита личных границ.',
            lessons: [
                {
                    title: 'Манипуляция и способы противостоять ей (часть 1)',
                    file: 'pages/9-klass/manipulyaciya-i-protivodeystvie-chast-1.html'
                },
                {
                    title: 'Манипуляция и способы противостоять ей (часть 2)',
                    file: 'pages/9-klass/manipulyaciya-i-protivodeystvie-chast-2.html'
                },
            ]
        },
    ],
    10: [
        {
            title: 'Основы военной подготовки',
            description: 'Строевая, огневая, тактическая и медицинская подготовка',
            lessons: [
                {
                    title: 'Основные виды тактических действий войск',
                    file: 'pages/10-klass/osnovnye-vidy-takticheskih-deystviy-voysk.html'
                },
                {
                    title: 'Оборона и наступление. Боевой порядок',
                    file: 'pages/10-klass/oborona-i-nastuplenie.html'
                },
                {
                    title: 'Беспилотные летательные аппараты (БПЛА)',
                    file: 'pages/10-klass/bpla-osnovy-tehnicheskoy-podgotovki.html'
                },
                {
                    title: 'Требования безопасности при обращении с оружием и боеприпасами',
                    file: 'pages/10-klass/trebovaniya-bezopasnosti-pri-obraschenii-s-oruzhiem.html'
                }
            ]
        },
        {
            title: 'Основы технической подготовки и связи',
            description: 'Радиосвязь, БПЛА и технические средства',
            lessons: [
                {
                    title: 'Предназначение, устройство и ТТХ переносных радиостанций',
                    file: 'pages/10-klass/perenosnye-radiostancii.html'
                }
            ]
        }
,
        {
            title: 'Военная топография и инженерная подготовка',
            description: 'Свойства местности, работа с картой, окопы, щели и маскировка позиции отделения.',
            lessons: [
                {
                    title: 'Свойства местности и их применение в военном деле',
                    file: 'pages/10-klass/svoystva-mestnosti-voennaya-topografiya.html'
                },
                {
                    title: 'Фортификационное оборудование позиции отделения',
                    file: 'pages/10-klass/fortifikacionnoe-oborudovanie-pozicii.html'
                },
            ]
        },

        {
            title: 'Оружие массового поражения. Военная служба',
            description: 'Поражающие факторы ЯХБ-оружия, средства защиты, призыв и контракт.',
            lessons: [
                {
                    title: 'Оружие массового поражения и защита от него',
                    file: 'pages/10-klass/oruzhie-massovogo-porazheniya.html'
                },
                {
                    title: 'Военная служба по призыву и по контракту',
                    file: 'pages/10-klass/voennaya-sluzhba-po-prizyvu-i-kontraktu.html'
                },
            ]
        },

        {
            title: 'Первая помощь на поле боя',
            description: 'Остановка кровотечения, ранения груди и живота, переломы, ожоги, эвакуация.',
            lessons: [
                {
                    title: 'Первая помощь на поле боя. Остановка кровотечения',
                    file: 'pages/10-klass/pervaya-pomoshch-na-pole-boya-1.html'
                },
                {
                    title: 'Первая помощь на поле боя. Ранения груди и живота, переломы, ожоги',
                    file: 'pages/10-klass/pervaya-pomoshch-na-pole-boya-2.html'
                },
            ]
        },

        {
            title: 'Культура безопасности и оценка риска',
            description: 'Компоненты культуры безопасности, матрица риска и иерархия мер защиты.',
            lessons: [
                {
                    title: 'Современные представления о культуре безопасности',
                    file: 'pages/10-klass/kultura-bezopasnosti.html'
                },
                {
                    title: 'Влияние поведения на безопасность. Риск-ориентированный подход',
                    file: 'pages/10-klass/risk-orientirovannyy-podhod.html'
                },
            ]
        },

        {
            title: 'Опасности и травмы в быту',
            description: 'Источники опасности в доме, отравления, бытовые травмы и первая помощь при них.',
            lessons: [
                {
                    title: 'Источники опасности в быту',
                    file: 'pages/10-klass/istochniki-opasnosti-v-bytu.html'
                },
                {
                    title: 'Профилактика и первая помощь при отравлениях',
                    file: 'pages/10-klass/profilaktika-i-pomoshch-pri-otravleniyah.html'
                },
                {
                    title: 'Безопасность в быту: предупреждение травм и первая помощь',
                    file: 'pages/10-klass/bezopasnost-v-bytu-travmy.html'
                },
            ]
        },
    ],
    11: [
        {
            title: 'Гражданская оборона и защита',
            description: 'Средства защиты, эвакуация, сигналы оповещения',
            lessons: [
                {
                    title: 'Опасные метеорологические явления: ливни, град, мороз, жара',
                    file: 'pages/11-klass/opasnye-meteorologicheskie-yavleniya.html'
                },
                {
                    title: 'Опасные гидрологические явления: наводнения, паводки, половодья, цунами, сели, лавины',
                    file: 'pages/11-klass/opasnye-gidrologicheskie-yavleniya.html'
                }
            ]
        },
        {
            title: 'Основы медицинских знаний и ЗОЖ',
            description: 'Здоровый образ жизни и факторы, влияющие на здоровье',
            lessons: [
                {
                    title: 'Факторы, влияющие на здоровье человека. Здоровый образ жизни',
                    file: 'pages/11-klass/faktory-vliyayushchie-na-zdorovie.html'
                },
                {
                    title: 'Инфекционные заболевания. Значение вакцинации',
                    file: 'pages/11-klass/infekcionnye-zabolevaniya-i-vakcinaciya.html'
                },
                {
                    // НОВЫЙ УРОК
                    title: 'Вакцинация и профилактика инфекций',
                    file: 'pages/11-klass/vakcinaciya-i-profilaktika.html'
                }
            ]
        }
,
        {
            title: 'Здоровье и профилактика заболеваний',
            description: 'Неинфекционные болезни, факторы риска, психическое здоровье и благополучие.',
            lessons: [
                {
                    title: 'Неинфекционные заболевания. Факторы риска и меры профилактики',
                    file: 'pages/11-klass/neinfekcionnye-zabolevaniya-faktory-riska.html'
                },
                {
                    title: 'Психическое здоровье и психологическое благополучие',
                    file: 'pages/11-klass/psihicheskoe-zdorovie-i-blagopoluchie.html'
                },
            ]
        },

        {
            title: 'Первая помощь пострадавшему',
            description: 'Универсальный алгоритм помощи и отработка действий при неотложных состояниях.',
            lessons: [
                {
                    title: 'Первая помощь пострадавшему (часть 1)',
                    file: 'pages/11-klass/pervaya-pomosch-chast-1.html'
                },
                {
                    title: 'Первая помощь пострадавшему (часть 2)',
                    file: 'pages/11-klass/pervaya-pomosch-chast-2.html'
                },
            ]
        },

        {
            title: 'Общение и конфликты',
            description: 'Межличностное общение, причины конфликтов и конструктивные способы их разрешения.',
            lessons: [
                {
                    title: 'Общение в жизни человека. Межличностное общение',
                    file: 'pages/11-klass/obschenie-v-zhizni-cheloveka.html'
                },
                {
                    title: 'Конфликты и способы их разрешения (часть 1)',
                    file: 'pages/11-klass/konflikty-i-sposoby-ih-razresheniya-chast-1.html'
                },
                {
                    title: 'Конфликты и способы их разрешения (часть 2)',
                    file: 'pages/11-klass/konflikty-i-sposoby-ih-razresheniya-chast-2.html'
                },
            ]
        },

        {
            title: 'Психологическое воздействие',
            description: 'Конструктивные и деструктивные способы влияния на человека и защита от давления.',
            lessons: [
                {
                    title: 'Конструктивные и деструктивные способы психологического воздействия (часть 1)',
                    file: 'pages/11-klass/psihologicheskoe-vozdeystvie-chast-1.html'
                },
                {
                    title: 'Конструктивные и деструктивные способы психологического воздействия (часть 2)',
                    file: 'pages/11-klass/psihologicheskoe-vozdeystvie-chast-2.html'
                },
            ]
        },

        {
            title: 'Воздействие на большие группы людей',
            description: 'Механизмы толпы, слухи, паника и безопасное поведение в большой группе.',
            lessons: [
                {
                    title: 'Психологические механизмы воздействия на большие группы людей (часть 1)',
                    file: 'pages/11-klass/vozdeystvie-na-bolshie-gruppy-lyudey-chast-1.html'
                },
                {
                    title: 'Психологические механизмы воздействия на большие группы людей (часть 2)',
                    file: 'pages/11-klass/vozdeystvie-na-bolshie-gruppy-lyudey-chast-2.html'
                },
            ]
        },
    ]
};

let currentClass = null;

/* ---------- Загрузка класса ---------- */
function loadClass(classNum) {
    currentClass = classNum;
    const topics = topicsData[classNum] || [];
    const main = document.getElementById('main-content-area');
    const sidebarNav = document.getElementById('sidebar-nav');
    const sidebarTitle = document.getElementById('sidebar-title');

    sidebarTitle.textContent = `Темы ${classNum} класса`;
    sidebarNav.innerHTML = '';

    if (!topics.length) {
        sidebarNav.innerHTML = '<li class="sidebar-empty">Материалы появятся позже</li>';
        main.innerHTML = `
            <div class="lessons-placeholder">
                <div class="placeholder-card">
                    <div class="placeholder-icon">📘</div>
                    <h3>Материалы в разработке</h3>
                    <p>Уроки для ${classNum} класса появятся позже</p>
                </div>
            </div>
        `;
        return;
    }

    topics.forEach((topic, index) => {
        const li = document.createElement('li');
        li.innerHTML = `<a href="#class-${classNum}-topic-${index}" data-topic="${index}">${topic.title}</a>`;
        li.querySelector('a').addEventListener('click', (e) => {
            e.preventDefault();
            openTopic(classNum, index);
        });
        sidebarNav.appendChild(li);
    });

    main.innerHTML = `
        <div class="topics-grid">
            ${topics.map((topic, index) => `
                <a href="#class-${classNum}-topic-${index}" class="topic-card" data-topic="${index}">
                    <div class="topic-number">${index + 1}</div>
                    <h3 class="topic-title">${topic.title}</h3>
                    <p class="topic-description">${topic.description}</p>
                </a>
            `).join('')}
        </div>
    `;

    main.querySelectorAll('.topic-card').forEach(card => {
        card.addEventListener('click', (e) => {
            e.preventDefault();
            openTopic(classNum, parseInt(card.dataset.topic));
        });
    });
}

/* ---------- Открытие темы ---------- */
function openTopic(classNum, topicIndex) {
    const topic = topicsData[classNum][topicIndex];
    const main = document.getElementById('main-content-area');
    const lessons = topic.lessons || [];

    document.querySelectorAll('.sidebar-nav a').forEach(a => a.classList.remove('active'));
    const activeLink = document.querySelector(`.sidebar-nav a[data-topic="${topicIndex}"]`);
    if (activeLink) activeLink.classList.add('active');

    main.innerHTML = `
        <div class="hero">
            <h1 class="hero-title">${topic.title}</h1>
            <p class="hero-description">${topic.description}</p>
        </div>
        ${lessons.length ? `
            <div class="subtopics-grid">
                ${lessons.map((lesson, i) => `
                    <a href="${lesson.file}" class="subtopic-card">
                        <div class="subtopic-number">${i + 1}</div>
                        <h4 class="subtopic-title">${lesson.title}</h4>
                        <p class="subtopic-meta">Урок ${i + 1}</p>
                    </a>
                `).join('')}
            </div>
        ` : `
            <div class="lessons-placeholder">
                <div class="placeholder-card">
                    <div class="placeholder-icon">📘</div>
                    <h3>Уроки будут добавлены</h3>
                    <p>Здесь появятся ссылки на уроки по данной теме</p>
                </div>
            </div>
        `}
    `;

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ---------- Переключение страниц ---------- */
function showPage(pageId, classNum = null) {
    document.querySelectorAll('.content-section').forEach(s => s.classList.remove('active'));
    document.querySelectorAll('.main-nav a').forEach(a => a.classList.remove('active'));

    const targetPage = classNum
        ? document.getElementById('page-class')
        : document.getElementById(`page-${pageId}`);
    if (targetPage) targetPage.classList.add('active');

    const activeNavLink = document.querySelector(`.main-nav a[data-page="${pageId}"]`);
    if (activeNavLink) activeNavLink.classList.add('active');

    const container = document.querySelector('.container');
    const sidebar = document.getElementById('sidebar');

    if (classNum) {
        container.classList.remove('full-width');
        sidebar.classList.remove('hidden');
        loadClass(classNum);
    } else {
        container.classList.add('full-width');
        sidebar.classList.add('hidden');
        currentClass = null;
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ---------- Обновление статистики на главной ---------- */
function updateHomeStats() {
    let totalLessons = 0;
    let totalTopics = 0;
    let classesWithMaterials = 0;

    for (const classNum in topicsData) {
        const topics = topicsData[classNum] || [];
        if (!topics.length) continue;

        let classHasLessons = false;
        topics.forEach(topic => {
            totalTopics++;
            const lessonsCount = (topic.lessons || []).length;
            totalLessons += lessonsCount;
            if (lessonsCount > 0) classHasLessons = true;
        });

        if (classHasLessons) classesWithMaterials++;
    }

    const lessonEl = document.getElementById('stat-lessons');
    const classEl  = document.getElementById('stat-classes');
    const topicEl  = document.getElementById('stat-topics');

    if (lessonEl) lessonEl.textContent = totalLessons;
    if (classEl)  classEl.textContent  = classesWithMaterials;
    if (topicEl)  topicEl.textContent  = totalTopics;

    document.querySelectorAll('[data-count-for]').forEach(el => {
        const classNum = el.dataset.countFor;
        const topics = topicsData[classNum] || [];
        const count = topics.reduce((sum, t) => sum + (t.lessons ? t.lessons.length : 0), 0);
        el.textContent = `📘 ${count} ${pluralLessons(count)}`;
    });
}

/* ---------- Склонение слова «урок» ---------- */
function pluralLessons(n) {
    const mod10 = n % 10;
    const mod100 = n % 100;
    if (mod10 === 1 && mod100 !== 11) return 'урок';
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 10 || mod100 >= 20)) return 'урока';
    return 'уроков';
}

/* ---------- Обработчики ---------- */
document.addEventListener('click', (e) => {
    const link = e.target.closest('a[data-page]');
    if (link) {
        e.preventDefault();
        showPage(link.dataset.page, link.dataset.class);
    }
});

document.addEventListener('DOMContentLoaded', () => {
    const container = document.querySelector('.container');
    const sidebar = document.getElementById('sidebar');

    updateHomeStats();

    const hash = window.location.hash.slice(1);
    if (hash.startsWith('class-')) {
        showPage(hash, hash.split('-')[1]);
    } else if (hash) {
        showPage(hash);
    } else {
        container.classList.add('full-width');
        sidebar.classList.add('hidden');
    }
});

function handleSubmit(e) {
    e.preventDefault();
    alert('✅ Спасибо за сообщение! Я свяжусь с вами в ближайшее время.');
    e.target.reset();
}