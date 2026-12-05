-- kinox бастапқы деректері
-- schema.sql файлынан кейін іске қосылады

-- тарифтер
insert into plans (name, price, quality, screens, features) values
('Тегін', 0, 'sd', 1, 'Тегін фильмдер мен мультфильмдер;Жарнамамен;Бір құрылғы'),
('Стандарт', 2490, 'full hd', 2, 'Барлық фильмдер мен сериалдар;Жарнамасыз;Екі құрылғы бір уақытта'),
('Премиум', 3990, '4k hdr', 4, 'Барлық каталог 4k сапасында;Жаңа премьералар бірінші болып;Төрт құрылғы бір уақытта'),
('Отбасылық', 4990, '4k hdr', 6, 'Премиумның бәрі;Алты профиль;Балалар режимі');

-- қолданушылар (құпиясөз жоқ, тек логин)
insert into users (username, display_name, role, bio, color, plan_id) values
('admin', 'Әкімші', 'admin', 'KINOX платформасының әкімшісі.', '#b23a44', 3),
('akelik', 'Ақелік', 'admin', 'Команда мүшесі. Фантастика мен Нолан фильмдерін жақсы көремін.', '#7d97b0', 3),
('orken', 'Өркен', 'admin', 'Команда мүшесі. Сериалдар маманы, әсіресе детективтер.', '#c08a3e', 2),
('yernar', 'Ернар', 'admin', 'Команда мүшесі. Қазақ киносы мен анимацияның жанкүйері.', '#6aa287', 4),
('aida', 'Аида', 'user', 'Мелодрама мен музыкалық фильмдер — менің әлсіз тұсым.', '#b0577d', 2),
('dias', 'Диас', 'user', 'Экшн, жарылыстар, қуғын. Басқасы керек емес.', '#d0663f', 1),
('madina', 'Мадина', 'user', 'Кешке бір сериал, таңертең бір кофе.', '#8a76c4', 3),
('kinoman', 'Киноман', 'user', 'Жылына 300 фильм көремін. Сынаймын, бірақ әділ.', '#4f9bb0', 2);

-- жанрлар
insert into genres (name, slug, description) values
('Драма', 'drama', 'Адам тағдыры, таңдау мен сезім туралы терең хикаялар.'),
('Комедия', 'comedy', 'Көңіл көтеретін, күлдіретін фильмдер мен сериалдар.'),
('Экшн', 'action', 'Қуғын, төбелес, жарылыс — адреналин кепілдендірілген.'),
('Триллер', 'thriller', 'Соңғы минутқа дейін тынысыңды тарылтатын шиеленіс.'),
('Фантастика', 'scifi', 'Ғарыш, болашақ, технология және уақыт саяхаты.'),
('Фэнтези', 'fantasy', 'Сиқыр, айдаһар мен ойдан шығарылған әлемдер.'),
('Криминал', 'crime', 'Қылмыс әлемі, бандалар мен ұрлықтар.'),
('Тарихи', 'history', 'Өткеннің ұлы оқиғалары мен тұлғалары.'),
('Анимация', 'animation', 'Барлық жасқа арналған мультфильмдер мен анимациялық сериалдар.'),
('Қорқынышты', 'horror', 'Түнде жалғыз көрмеген жөн.'),
('Мелодрама', 'romance', 'Махаббат, кездесу мен қоштасу туралы.'),
('Детектив', 'detective', 'Жұмбақ, айғақ және тергеу.'),
('Шытырман', 'adventure', 'Саяхат, ізденіс және қауіпті сапарлар.'),
('Отбасылық', 'family', 'Бүкіл отбасымен бірге көруге болатын туындылар.'),
('Музыкалық', 'music', 'Музыка мен ән — басты кейіпкер.'),
('Өмірбаян', 'biography', 'Нақты адамдардың өмірі негізінде.');

-- фильмдер мен сериалдар
insert into movies (title, original_title, kind, year, duration, seasons, age, country, director, tagline, description, rating, is_featured, is_free) values
('Интерстеллар', 'Interstellar', 'movie', 2014, 169, 0, '12+', 'АҚШ', 'Кристофер Нолан', 'Адамзаттың болашағы жұлдыздардың арасында.', 'Жер бетінде азық таусылып барады. Бұрынғы ұшқыш Купер жаңа мекен іздеп, құрт тесігі арқылы басқа галактикаға аттанатын экспедицияны басқарады. Уақыт пен махаббаттың шекарасы туралы эпикалық хикая.', 8.7, true, false),
('Бастау', 'Inception', 'movie', 2010, 148, 0, '12+', 'АҚШ', 'Кристофер Нолан', 'Сенің ең үлкен қылмысың — идея.', 'Кобб — адамдардың түсіне еніп, құпияларын ұрлайтын шебер. Бұл жолы оған керісінше міндет жүктеледі: біреудің санасына бөтен идеяны отырғызу керек.', 8.8, false, false),
('Қараңғы рыцарь', 'The Dark Knight', 'movie', 2008, 152, 0, '16+', 'АҚШ', 'Кристофер Нолан', 'Готэмге лайықты батыр керек.', 'Бэтмен, комиссар Гордон және прокурор Дент қаланы қылмыстан тазартпақ. Бірақ шаһарға хаосты жақсы көретін Джокер келеді.', 9.0, false, false),
('Оппенгеймер', 'Oppenheimer', 'movie', 2023, 180, 0, '16+', 'АҚШ', 'Кристофер Нолан', 'Әлемді өзгерткен адам.', 'Атом бомбасын жасаған Манхэттен жобасының жетекшісі Роберт Оппенгеймердің өмірі, ғылыми ерлігі мен ар-ождан тартысы.', 8.3, true, false),
('Дюна: екінші бөлім', 'Dune: Part Two', 'movie', 2024, 166, 0, '12+', 'АҚШ', 'Дени Вильнёв', 'Пол Атрейдес енді аңызға айналады.', 'Пол фримендермен бірге отбасын жойған Харконнендерге қарсы күреседі. Махаббат пен тағдыр арасындағы таңдау бүкіл ғаламның болашағын шешеді.', 8.5, true, false),
('Дюна', 'Dune', 'movie', 2021, 155, 0, '12+', 'АҚШ', 'Дени Вильнёв', 'Тағдыр шөлде басталады.', 'Арракис шөл планетасы — ғаламдағы ең құнды ресурстың жалғыз көзі. Атрейдестер әулеті осы планетаға келіп, қатерлі саяси ойынның ортасында қалады.', 8.0, false, false),
('Блейд Раннер 2049', 'Blade Runner 2049', 'movie', 2017, 164, 0, '16+', 'АҚШ', 'Дени Вильнёв', 'Адам болу деген не?', 'Жас аңшы К ондаған жыл жасырылып келген құпияны ашады. Бұл құпия қоғамды түбегейлі өзгертуі мүмкін.', 8.0, false, false),
('Келу', 'Arrival', 'movie', 2016, 116, 0, '12+', 'АҚШ', 'Дени Вильнёв', 'Олар неге келді?', 'Жерге он екі жұмбақ кеме қонады. Лингвист Луиза Бэнкс бөтен тілді түсінуге тырысып, уақыттың өзін жаңаша көре бастайды.', 7.9, false, false),
('Паразит', 'Parasite', 'movie', 2019, 132, 0, '18+', 'Оңтүстік Корея', 'Пон Чжун Хо', 'Әр отбасының өз құпиясы бар.', 'Кедей Ким отбасы бай Пак әулетінің үйіне бірінен соң бірі жұмысқа орналасады. Бірақ бұл үйдің жертөлесінде күтпеген сыр жатыр.', 8.5, false, false),
('Джокер', 'Joker', 'movie', 2019, 122, 0, '18+', 'АҚШ', 'Тодд Филлипс', 'Күл.', 'Готэмдегі жалғыз комик Артур Флек қоғамның салқындығына тап болып, бірте-бірте қараңғылыққа батады.', 8.4, false, false),
('Матрица', 'The Matrix', 'movie', 1999, 136, 0, '16+', 'АҚШ', 'Лана Вачовски, Лилли Вачовски', 'Ақиқатқа қош келдің.', 'Бағдарламашы Нео өзі өмір сүріп жатқан әлем машиналар құрған симуляция екенін біледі. Енді ол адамзатты құтқаруы тиіс.', 8.7, false, true),
('Криминалды хикая', 'Pulp Fiction', 'movie', 1994, 154, 0, '18+', 'АҚШ', 'Квентин Тарантино', 'Сен бұл хикаяны әлі естімегенсің.', 'Екі кәсіби қарақшы, боксшы, гангстер мен оның әйелі — Лос-Анджелестегі бір-бірімен шырмалған бірнеше хикая.', 8.9, false, false),
('Төбелес клубы', 'Fight Club', 'movie', 1999, 139, 0, '18+', 'АҚШ', 'Дэвид Финчер', 'Клубтың бірінші ережесі...', 'Ұйқысыздықтан қиналған кеңсе қызметкері жұмбақ Тайлер Дерденмен танысып, жасырын төбелес клубын құрады. Бірақ ойын тым алысқа кетеді.', 8.8, false, false),
('Жеті', 'Se7en', 'movie', 1995, 127, 0, '18+', 'АҚШ', 'Дэвид Финчер', 'Жеті күнә. Жеті құрбан.', 'Екі детектив жеті өлім күнәсіне негізделген қылмыстар тізбегін тергейді. Әр жаңа із оларды қорқынышты шешімге жақындатады.', 8.6, false, false),
('Шоушенктен қашу', 'The Shawshank Redemption', 'movie', 1994, 142, 0, '16+', 'АҚШ', 'Фрэнк Дарабонт', 'Үміт адамды азат етеді.', 'Банкир Энди Дюфрейн жасамаған қылмысы үшін өмір бойы бас бостандығынан айырылады. Шоушенк түрмесінде ол достық пен үміттің күшін табады.', 9.3, false, true),
('Гладиатор', 'Gladiator', 'movie', 2000, 155, 0, '16+', 'АҚШ, Ұлыбритания', 'Ридли Скотт', 'Өмірде істегеніміз мәңгілікте жаңғырады.', 'Римнің ұлы қолбасшысы Максимус сатқындықтың құрбаны болып, құлдыққа түседі. Енді ол гладиатор ретінде кек алуға бел буады.', 8.5, false, false),
('Ашулы Макс: Ашу жолы', 'Mad Max: Fury Road', 'movie', 2015, 120, 0, '18+', 'Австралия', 'Джордж Миллер', 'Жол ешқашан бітпейді.', 'Апаттан кейінгі шөл далада Макс пен империатор Фуриоса тиран Иммортан Джодан қашып, ессіз қуғынға түседі.', 8.1, false, false),
('Құмарлық', 'Whiplash', 'movie', 2014, 106, 0, '16+', 'АҚШ', 'Дэмьен Шазелл', 'Шектен шық.', 'Жас барабаншы Эндрю елдің ең үздік музыкалық мектебіне түседі. Оның ұстазы Флетчер шәкіртінен мінсіздікті кез келген бағамен талап етеді.', 8.5, false, false),
('Ла Ла Ленд', 'La La Land', 'movie', 2016, 128, 0, '12+', 'АҚШ', 'Дэмьен Шазелл', 'Армандайтындарға арналған.', 'Актриса болғысы келетін Миа мен джаз пианисті Себастьян Лос-Анджелесте кездеседі. Махаббат пен арман арасындағы таңдау туралы музыкалық хикая.', 8.0, false, false),
('Жүргізуші', 'Drive', 'movie', 2011, 100, 0, '18+', 'АҚШ', 'Николас Виндинг Рефн', 'Ол тек рөлде отырады.', 'Каскадёр әрі түнгі жүргізуші көршісіне көмектесемін деп қауіпті қылмыстық әлемге араласады.', 7.8, false, false),
('Ол', 'Her', 'movie', 2013, 126, 0, '18+', 'АҚШ', 'Спайк Джонз', 'Махаббат туралы хикая.', 'Жалғыз жазушы Теодор Саманта есімді ақылды операциялық жүйеге ғашық болады. Жақын болашақтағы нәзік әрі мұңды махаббат.', 8.0, false, false),
('Бәрі бірден барлық жерде', 'Everything Everywhere All at Once', 'movie', 2022, 139, 0, '16+', 'АҚШ', 'Дэниел Кван, Дэниел Шайнерт', 'Мультиәлем кір жуатын орыннан басталады.', 'Қарапайым кір жуу орнының иесі Эвелин сансыз параллель әлемдерді құтқаруы керек екенін біледі.', 7.8, false, false),
('Гранд Будапешт қонақүйі', 'The Grand Budapest Hotel', 'movie', 2014, 99, 0, '16+', 'Германия, АҚШ', 'Уэс Андерсон', 'Ең керемет қонақүйдің хикаясы.', 'Атақты консьерж Мсье Густав пен жас көмекшісі Зеро бағалы сурет үшін басталған ұрлық пен мұраға таласқа араласады.', 8.1, false, false),
('Пышақтар суырылды', 'Knives Out', 'movie', 2019, 130, 0, '16+', 'АҚШ', 'Райан Джонсон', 'Әр отбасы мүшесі — күдікті.', 'Танымал детектив жазушы туған күнінен кейін қайтыс болып табылады. Детектив Бенуа Блан бүкіл отбасын тергейді.', 7.9, false, false),
('Қыз Жібек', 'Kyz Zhibek', 'movie', 1970, 130, 0, '6+', 'Қазақстан', 'Сұлтан-Ахмет Қожықов', 'Ұлы даланың махаббат дастаны.', 'Қазақтың әйгілі лиро-эпостық жыры негізінде түсірілген фильм. Сұлу Жібек пен батыр Төлегеннің қайғылы махаббаты туралы классикалық туынды.', 8.2, false, true),
('Көшпенділер', 'Nomad', 'movie', 2005, 112, 0, '12+', 'Қазақстан', 'Сергей Бодров, Иван Пассер', 'Ұлы даланың батырлары.', 'XVIII ғасырдағы қазақ даласы. Жас Мансұр — болашақ Абылай хан — жоңғар шапқыншылығына қарсы халықты біріктіреді.', 7.0, false, true),
('Томирис', 'Tomiris', 'movie', 2019, 156, 0, '16+', 'Қазақстан', 'Ақан Сатаев', 'Даланың ұлы патшайымы.', 'Сақ тайпаларының аңызға айналған патшайымы Томиристің өмірі. Ол парсы патшасы Кирге қарсы тұрып, өз халқын қорғайды.', 7.3, true, true),
('Рухтар әлемінде', 'Spirited Away', 'cartoon', 2001, 125, 0, '6+', 'Жапония', 'Хаяо Миядзаки', 'Сиқырлы әлемге саяхат.', 'Он жасар Тихиро рухтар мекеніне тап болып, ата-анасын құтқару үшін сиқыршы кемпірдің моншасында жұмыс істеуге мәжбүр болады.', 8.6, false, false),
('Коко', 'Coco', 'cartoon', 2017, 105, 0, '6+', 'АҚШ', 'Ли Анкрич', 'Отбасыңды есте сақта.', 'Музыкант болуды армандайтын Мигель кездейсоқ ата-бабалар әлеміне түседі. Ол отбасының құпиясын ашып, үйіне оралуы керек.', 8.4, false, false),
('Өрмекші адам: Әлемдер арқылы', 'Spider-Man: Into the Spider-Verse', 'cartoon', 2018, 117, 0, '6+', 'АҚШ', 'Боб Персикетти, Питер Рэмзи, Родни Ротман', 'Кез келген адам маска кие алады.', 'Бруклиндік жасөспірім Майлз Моралес жаңа Өрмекші адам болады және басқа әлемдерден келген өрмекші батырлармен бірге әрекет етеді.', 8.4, false, false),
('Ойыншықтар хикаясы', 'Toy Story', 'cartoon', 1995, 81, 0, '0+', 'АҚШ', 'Джон Лассетер', 'Ойыншықтардың құпия өмірі.', 'Ковбой Вуди мен ғарыш рейнджері Базз Лайтер иесінің сүйікті ойыншығы болу үшін бәсекелеседі, бірақ кейін нағыз дос болады.', 8.3, false, true),
('Жоғары', 'Up', 'cartoon', 2009, 96, 0, '0+', 'АҚШ', 'Пит Доктер', 'Шарлармен ұшатын үй.', 'Қарт Карл мыңдаған шармен үйін ұшырып, Оңтүстік Америкаға аттанады. Бірақ сапарға кездейсоқ бала скаут Рассел де қосылады.', 8.3, false, false),
('ВАЛЛ-И', 'WALL-E', 'cartoon', 2008, 98, 0, '0+', 'АҚШ', 'Эндрю Стэнтон', 'Ғаламдағы ең жалғыз робот.', 'Қоқысқа толған Жерде жалғыз қалған кішкентай робот ВАЛЛ-И ЕВА есімді роботпен танысып, ғарыштық шытырман оқиғаға аттанады.', 8.4, false, false),
('Басқатырғыш', 'Inside Out', 'cartoon', 2015, 95, 0, '6+', 'АҚШ', 'Пит Доктер', 'Бас ішінде не болып жатыр?', 'Он бір жасар Райлидің санасында Қуаныш, Мұң, Ашу, Қорқыныш және Жиіркеніш тұрады. Отбасы көшкенде олардың жұмысы күрделене түседі.', 8.1, false, false),
('Брейкинг Бэд', 'Breaking Bad', 'series', 2008, 47, 5, '18+', 'АҚШ', 'Винс Гиллиган', 'Химия — өзгеріс туралы ғылым.', 'Химия мұғалімі Уолтер Уайт ауыр дертке шалдыққанын біліп, бұрынғы оқушысымен бірге қылмыс жолына түседі. Қарапайым адамның қылмыс әлемінің әміршісіне айналу хикаясы.', 9.5, true, false),
('Тақтар ойыны', 'Game of Thrones', 'series', 2011, 57, 8, '18+', 'АҚШ', 'Дэвид Бениофф, Д. Б. Уайсс', 'Қыс жақындап келеді.', 'Вестерос құрлығындағы ұлы әулеттер Темір Таққа таласады. Ал солтүстік қабырғаның арғы жағында ежелгі қатер оянып келеді.', 9.2, false, false),
('Өте оғаш істер', 'Stranger Things', 'series', 2016, 51, 5, '16+', 'АҚШ', 'Даффер ағайындылар', 'Хокинс қаласының құпиясы.', 'Шағын қалада бала із-түзсіз жоғалады. Достары оны іздеп, жасырын тәжірибелерге, ерекше күші бар қызға және басқа әлемге тап болады.', 8.7, false, false),
('Чернобыль', 'Chernobyl', 'series', 2019, 65, 1, '18+', 'АҚШ, Ұлыбритания', 'Йохан Ренк', 'Өтіріктің бағасы қандай?', '1986 жылғы Чернобыль АЭС апаты және оның салдарын жоюға өмірін арнаған адамдар туралы мини-сериал.', 9.3, true, false),
('Нағыз детектив', 'True Detective', 'series', 2014, 58, 4, '18+', 'АҚШ', 'Ник Пиццолатто', 'Уақыт — тегіс шеңбер.', 'Әр маусым — жаңа іс, жаңа детективтер. Бірінші маусымда Раст Коул мен Марти Харт Луизианадағы жұмбақ кісі өлтіруді он жеті жыл бойы тергейді.', 8.9, false, false),
('Біздің соңғымыз', 'The Last of Us', 'series', 2023, 55, 2, '18+', 'АҚШ', 'Крейг Мейзин, Нил Дракманн', 'Аман қал. Сүй. Жалғастыр.', 'Әлемді саңырауқұлақ індеті жайлаған. Тозған контрабандист Джоэлге он төрт жасар Эллиді қираған Америка арқылы жеткізу тапсырылады.', 8.6, false, false),
('Қараңғы', 'Dark', 'series', 2017, 53, 3, '16+', 'Германия', 'Баран бо Одар', 'Сұрақ «кім» емес, «қашан».', 'Неміс қалашығында балалардың жоғалуы төрт отбасының құпиясын ашады. Бұл хикая үш ұрпақ пен бірнеше уақытты байланыстырады.', 8.7, false, false),
('Шерлок', 'Sherlock', 'series', 2010, 88, 4, '12+', 'Ұлыбритания', 'Марк Гэтисс, Стивен Моффат', 'Ойын басталды.', 'Данышпан детектив Шерлок Холмс пен әскери дәрігер Джон Ватсон қазіргі Лондондағы ең күрделі қылмыстарды ашады.', 9.1, false, true),
('Өткір күнқағарлар', 'Peaky Blinders', 'series', 2013, 58, 6, '18+', 'Ұлыбритания', 'Стивен Найт', 'Бирмингем — біздің қала.', 'Бірінші дүниежүзілік соғыстан кейінгі Бирмингем. Томас Шелби бастаған отбасылық банда қаланың қылмыстық әлемінде билікке ұмтылады.', 8.8, false, false),
('Бөліну', 'Severance', 'series', 2022, 55, 2, '16+', 'АҚШ', 'Бен Стиллер', 'Жұмыс пен өмірдің мінсіз тепе-теңдігі.', 'Lumon компаниясының қызметкерлері жұмыс естелігін жеке өмірден хирургиялық жолмен бөлген. Марк бұл жүйенің құпиясын аша бастайды.', 8.7, false, false),
('Аю', 'The Bear', 'series', 2022, 32, 4, '18+', 'АҚШ', 'Кристофер Сторер', 'Иә, шеф!', 'Жас әрі дарынды аспаз Карми ағасынан қалған Чикагодағы шағын сэндвич дүкенін құтқаруға тырысады.', 8.5, false, false),
('Мұрагерлер', 'Succession', 'series', 2018, 62, 4, '18+', 'АҚШ', 'Джесси Армстронг', 'Билік ешкімге оңай берілмейді.', 'Медиа империяның иесі Логан Рой қартайған шақта оның балалары мұрагерлікке таласып, отбасылық тартысқа бой ұрады.', 8.9, false, false),
('Аркейн', 'Arcane', 'series', 2021, 40, 2, '16+', 'АҚШ, Франция', 'Кристиан Линке, Алекс Йи', 'Екі қала. Екі апалы-сіңлілі.', 'Бай Пилтовер мен түнекті Заун арасындағы тартыс аясында апалы-сіңлілі Вай мен Паудердің тағдыры екіге айырылады.', 9.0, false, false),
('Сёгун', 'Shogun', 'series', 2024, 60, 1, '18+', 'АҚШ', 'Рейчел Кондо, Джастин Маркс', 'Жапонияның тағдыры бір адамның қолында.', '1600 жыл. Ағылшын теңізшісі Жапония жағалауына келіп, қуатты даймё Торанаганың саяси ойынына тартылады.', 8.6, false, false),
('Қаскөй қыздар', 'Mean Girls', 'movie', 2004, 97, 0, '12+', 'АҚШ', 'Марк Уотерс', 'Бұл жерде бәрі пластик.', 'Африкада өскен Кэди алғаш рет америкалық мектепке келеді. Ол мектептің ең атақты әрі ең зұлым «Пластиктер» тобына кіріп, олардың көшбасшысы Реджинаны іштен құлатпақ болады. Бірақ ойын тым ұзаққа созылады.', 7.1, false, false),
('Қаскөй қыздар (мюзикл)', 'Mean Girls', 'movie', 2024, 112, 0, '12+', 'АҚШ', 'Саманта Джейн, Артуро Перес', 'Жаңа буын. Сол баяғы ережелер.', 'Сол әйгілі хикаяның музыкалық нұсқасы. Жаңа оқушы Кэди Реджина Джордж бастаған «Пластиктер» тобына қосылады. Әндер, TikTok және «Күйік кітабы» — бәрі қайта оралды.', 5.6, false, false),
('Фреддидегі бес түн', 'Five Nights at Freddy''s', 'movie', 2023, 110, 0, '12+', 'АҚШ', 'Эмма Тамми', 'Аман шыға аласың ба?', 'Майк жабылып қалған «Фредди Фазбердің пиццериясында» түнгі күзетші болып жұмысқа тұрады. Түн сайын сахнадағы аниматрондық қуыршақтар тіріліп, ғимараттың қорқынышты өткені ашыла бастайды.', 5.4, false, false),
('Фреддидегі бес түн 2', 'Five Nights at Freddy''s 2', 'movie', 2025, 104, 0, '12+', 'АҚШ', 'Эмма Тамми', 'Олар сені ұмытқан жоқ.', 'Пиццериядағы оқиғадан бір жыл өтті. Фредди туралы аңыз қалаға тарап, кішкентай Эбби өзінің аниматрондық достарын қайта іздейді. Ал ескі пиццерияда жаңа әрі одан да қауіпті қуыршақтар оянады.', 5.1, false, false),
('Одиссея', 'The Odyssey', 'movie', 2026, 172, 0, '16+', 'АҚШ', 'Кристофер Нолан', 'Құдайларға қарсы шық.', 'Троя соғысынан кейін Итака патшасы Одиссей үйіне оралмақ. Алдында он жылдық сапар, циклоптар, сиреналар мен құдайлардың қаһары тұр. Ал үйде оны әйелі Пенелопа мен ұлы Телемах әлі күтеді. Гомер дастанының Нолан көрген нұсқасы.', 8.5, true, false),
('Эйфория', 'Euphoria', 'series', 2019, 55, 3, '18+', 'АҚШ', 'Сэм Левинсон', 'Бұл сезімді есте сақта.', 'Он жеті жасар Ру емделуден кейін үйіне оралады. Ол жаңа келген Джулспен танысып, достары мен құрдастарының махаббат, тәуелділік және жалғыздық туралы шытырман әлемін бізге өз көзімен көрсетеді.', 8.3, false, false);

-- постер мен фон суреттерін id бойынша қою
update movies set poster = '/img/posters/p' || id || '.jpg', backdrop = '/img/backdrops/b' || id || '.jpg';
-- pinterest-тен алынған нақты постерлер мен фондар (жоқ болса жоғарыдағы салынған сурет қалады)
update movies set poster = 'https://i.pinimg.com/originals/be/be/75/bebe756af7d0472b957a19b1884a67b6.jpg', backdrop = 'https://i.pinimg.com/originals/9d/91/36/9d91365d2c9608fe751e67b42ddc9898.jpg' where id = 1;
update movies set poster = 'https://i.pinimg.com/originals/ae/8e/71/ae8e71d4be012beab8b355ac7e1639c0.jpg', backdrop = 'https://i.pinimg.com/originals/cd/04/1a/cd041a2e8870ea3bba805dc5194f1ad8.jpg' where id = 2;
update movies set poster = 'https://i.pinimg.com/originals/be/77/5b/be775b4108d4893ab548fa9d0e670c81.jpg', backdrop = 'https://i.pinimg.com/originals/0a/f6/47/0af647192fce6f0e0883dc5107cc00e8.jpg' where id = 3;
update movies set poster = 'https://i.pinimg.com/originals/d9/aa/6d/d9aa6d09cedea279ac0abbe786af2c62.jpg', backdrop = 'https://i.pinimg.com/originals/89/16/86/89168685f994a53b6316fa9fd50e01af.jpg' where id = 4;
update movies set poster = 'https://i.pinimg.com/originals/81/0c/4e/810c4e85b958417a8f98aed797fe3c84.jpg', backdrop = 'https://i.pinimg.com/originals/5e/0c/bb/5e0cbb12550b98cef0a9c5195dacf19c.jpg' where id = 5;
update movies set poster = 'https://i.pinimg.com/originals/91/97/3c/91973cca6b5741be7746a7c57da95df5.jpg', backdrop = 'https://i.pinimg.com/originals/00/72/ea/0072ea343458d25dfb11e9924c480e20.jpg' where id = 6;
update movies set poster = 'https://i.pinimg.com/originals/fb/6e/7c/fb6e7c5648a70bef3680a91c2483b4ca.jpg', backdrop = 'https://i.pinimg.com/originals/1f/63/d3/1f63d30c1687fc58130fa1be32f5219f.jpg' where id = 7;
update movies set poster = 'https://i.pinimg.com/originals/61/b2/36/61b23694390815a5b599e78b770a2fa1.jpg', backdrop = 'https://i.pinimg.com/originals/cc/8f/a8/cc8fa8ac49feceac92dd1bdd5d27112d.jpg' where id = 8;
update movies set poster = 'https://i.pinimg.com/originals/e6/de/03/e6de035cd3307b513e9bfe88a1457826.jpg', backdrop = 'https://i.pinimg.com/originals/1c/67/4c/1c674cb60a493e34e5c8938e0e4c2705.jpg' where id = 9;
update movies set poster = 'https://i.pinimg.com/originals/bb/5e/8d/bb5e8d05b3a159b24efce7fd86a33eab.jpg', backdrop = 'https://i.pinimg.com/originals/f9/f3/f5/f9f3f51d800b5b281693bea4573589a0.jpg' where id = 10;
update movies set poster = 'https://i.pinimg.com/originals/fb/ed/5b/fbed5b0ef2f83147795d3f7a1cd64d03.jpg', backdrop = 'https://i.pinimg.com/originals/1a/c2/34/1ac234f7450581828c9c5fe62733ed93.jpg' where id = 11;
update movies set poster = 'https://i.pinimg.com/originals/b4/fb/bc/b4fbbce5feea23a978f1d2d2f3eb737a.jpg', backdrop = 'https://i.pinimg.com/originals/c2/5e/70/c25e709b1e69cb5cd6728a508a8d7649.jpg' where id = 12;
update movies set poster = 'https://i.pinimg.com/originals/69/52/84/6952842a339e2e2f3daea4f505940bf7.jpg', backdrop = 'https://i.pinimg.com/originals/81/13/2c/81132c48bf3eaeb7be7b6d4e13e927be.jpg' where id = 13;
update movies set poster = 'https://i.pinimg.com/originals/a9/44/79/a944791e1475ea27de5ce198617949a9.jpg', backdrop = 'https://i.pinimg.com/originals/94/45/c1/9445c1ac728df9d9ffe3fa2e56fdf342.jpg' where id = 14;
update movies set poster = 'https://i.pinimg.com/originals/e8/7c/40/e87c400cf70eeb411eb0d454a3a819fc.jpg', backdrop = 'https://i.pinimg.com/originals/28/6a/fa/286afa2315853d55d355dd67a5fa0fbe.jpg' where id = 15;
update movies set poster = 'https://i.pinimg.com/originals/56/9f/83/569f83bcbc10e4401f016086eb0f52a7.jpg', backdrop = 'https://i.pinimg.com/originals/3d/d5/fd/3dd5fd5eaeac12844a629957b1633704.jpg' where id = 16;
update movies set poster = 'https://i.pinimg.com/originals/94/19/5c/94195c0c00b8dc2ab0304e26b6187c8a.jpg', backdrop = 'https://i.pinimg.com/originals/75/74/27/75742757252fe93668355b2310b01cb0.jpg' where id = 17;
update movies set poster = 'https://i.pinimg.com/originals/ae/c8/24/aec8246cff566e0ed8018a164e3da654.jpg', backdrop = 'https://i.pinimg.com/originals/92/36/b7/9236b7d1fe266527b788c0bbeb4d9de3.jpg' where id = 18;
update movies set poster = 'https://i.pinimg.com/originals/5e/bc/7e/5ebc7e5629d65e4c6417d39f6e412be7.jpg', backdrop = 'https://i.pinimg.com/originals/eb/14/00/eb140000807abc29220d6af863147cf0.jpg' where id = 19;
update movies set poster = 'https://i.pinimg.com/originals/ab/5e/13/ab5e13936fce1434248deec02a3f1084.jpg', backdrop = 'https://i.pinimg.com/originals/0f/4f/d5/0f4fd5681dbfe70d5643a4f9135bc6b6.jpg' where id = 20;
update movies set poster = 'https://i.pinimg.com/originals/a5/41/19/a54119005d2945c2c1954a4561b5e7e5.jpg', backdrop = 'https://i.pinimg.com/originals/75/7a/81/757a81000a184caecac6a525990c576a.jpg' where id = 21;
update movies set poster = 'https://i.pinimg.com/originals/5f/72/fb/5f72fbd03c0cac52571bed3b993ca67d.jpg', backdrop = 'https://i.pinimg.com/originals/7b/11/9c/7b119c5c6193fb50654be924101eba54.jpg' where id = 22;
update movies set poster = 'https://i.pinimg.com/originals/d5/2b/42/d52b4289f8e69eeea84e7f67db944c60.jpg', backdrop = 'https://i.pinimg.com/originals/1a/e7/06/1ae706a50faf0ff6462da336b58bc67e.jpg' where id = 23;
update movies set poster = 'https://i.pinimg.com/originals/f9/b7/29/f9b729f4d40e5058c624f064281ec35e.jpg', backdrop = 'https://i.pinimg.com/originals/e8/87/ef/e887ef37241be5e8831d287ffaef7bae.jpg' where id = 24;
update movies set poster = 'https://i.pinimg.com/originals/f0/f9/3c/f0f93cd1c71f25555f98b17d2b2d6a0e.jpg', backdrop = 'https://i.pinimg.com/originals/bf/cb/ab/bfcbab287494928d22b271bb24790aea.jpg' where id = 25;
update movies set backdrop = 'https://i.pinimg.com/originals/e3/c4/d0/e3c4d012186df00952b7ebd8a5c7092a.jpg' where id = 26;
update movies set poster = 'https://i.pinimg.com/originals/b7/7b/2c/b77b2c87d34d0749284a62389abd3b15.jpg', backdrop = 'https://i.pinimg.com/originals/de/93/21/de9321524c28493cb95dae9f2fbefc20.jpg' where id = 27;
update movies set poster = 'https://i.pinimg.com/originals/00/c2/d2/00c2d2f900f5d1c810fa7e543c30e15c.jpg', backdrop = 'https://i.pinimg.com/originals/2c/07/3e/2c073e8fa68d386f7914347d7fde2cb2.jpg' where id = 28;
update movies set poster = 'https://i.pinimg.com/originals/0b/92/82/0b92820ae74d3038cbfa6add79efdd71.jpg', backdrop = 'https://i.pinimg.com/originals/ce/a6/9a/cea69ac03effb6c9b1a30293c39a54f7.jpg' where id = 29;
update movies set poster = 'https://i.pinimg.com/originals/f1/16/e5/f116e519d2b981fb24fa01d543c19c71.jpg', backdrop = 'https://i.pinimg.com/originals/45/e5/2b/45e52b61ed97e251f2e53771b8c9ff85.jpg' where id = 30;
update movies set poster = 'https://i.pinimg.com/originals/e9/e1/0d/e9e10d7e77d89274417e72ae72ff6638.jpg', backdrop = 'https://i.pinimg.com/originals/51/e9/c9/51e9c96aaab9987f0d4426cc76777c76.jpg' where id = 31;
update movies set poster = 'https://i.pinimg.com/originals/cd/ac/25/cdac25907202528f6cc79c22aaf4fd44.jpg', backdrop = 'https://i.pinimg.com/originals/87/9f/4e/879f4edff90d6a9c377e1a77dab95d98.jpg' where id = 32;
update movies set poster = 'https://i.pinimg.com/originals/ba/3d/9a/ba3d9a7acdde41060a15f8a0bb5167eb.jpg', backdrop = 'https://i.pinimg.com/originals/eb/18/09/eb1809e5ace1bce8fb5deab1855debad.jpg' where id = 33;
update movies set poster = 'https://i.pinimg.com/originals/f8/21/87/f82187292fec23dbbaa815d01a263988.jpg', backdrop = 'https://i.pinimg.com/originals/9c/85/0b/9c850b7702f2b50dfb0d4a14dcd1f624.jpg' where id = 34;
update movies set poster = 'https://i.pinimg.com/originals/6e/a3/e6/6ea3e61f504c71e8def3cebbca244068.jpg', backdrop = 'https://i.pinimg.com/originals/f7/a0/2a/f7a02accaff026f0c02b5d2f6608d2a1.jpg' where id = 35;
update movies set poster = 'https://i.pinimg.com/originals/83/5c/f6/835cf6b2f737f6efdb044d716f21e662.jpg', backdrop = 'https://i.pinimg.com/originals/5c/30/38/5c3038bb108a578bba01e59f424d10a1.jpg' where id = 36;
update movies set poster = 'https://i.pinimg.com/originals/ff/b4/a4/ffb4a465681eaf168cfc6d619c73a143.jpg', backdrop = 'https://i.pinimg.com/originals/e6/43/23/e64323618f1a3016e6caf21106ac7cf8.jpg' where id = 37;
update movies set poster = 'https://i.pinimg.com/originals/43/93/71/4393712536aa0e1b42d33fc562deb3a6.jpg', backdrop = 'https://i.pinimg.com/originals/a6/7d/37/a67d37b6af5b7f945a6f1531e2121c2e.jpg' where id = 38;
update movies set poster = 'https://i.pinimg.com/originals/e3/a1/c5/e3a1c5af0a40d6fa86f5fd49ffe7220d.jpg', backdrop = 'https://i.pinimg.com/originals/53/f6/56/53f6560f14695cbf22bb5a50f5eff903.jpg' where id = 39;
update movies set poster = 'https://i.pinimg.com/originals/c9/43/85/c94385a9aca77e9636c94762b0220de3.jpg', backdrop = 'https://i.pinimg.com/originals/77/d4/03/77d403df77071210b43b2001d6b4a7bb.jpg' where id = 40;
update movies set poster = 'https://i.pinimg.com/originals/68/11/62/6811625660e6cb90a60b5d0cb7c68ab8.jpg', backdrop = 'https://i.pinimg.com/originals/e7/e7/98/e7e79855d5e1388f474b2a62c5bc7b40.jpg' where id = 41;
update movies set poster = 'https://i.pinimg.com/originals/4e/9e/ac/4e9eac855c625782b397cf2642d26881.jpg', backdrop = 'https://i.pinimg.com/originals/a4/3c/50/a43c50bb6a551a518bd46febcbbae85b.jpg' where id = 42;
update movies set poster = 'https://i.pinimg.com/originals/4a/5a/1d/4a5a1d8f6c03565c759442180ee112c2.jpg', backdrop = 'https://i.pinimg.com/originals/75/7a/10/757a10d827c5bb511e033eedbb15320b.jpg' where id = 43;
update movies set poster = 'https://i.pinimg.com/originals/8b/ba/59/8bba5996995d761ad88b5c06d86e1ef6.jpg', backdrop = 'https://i.pinimg.com/originals/14/8e/2c/148e2ced8b78994d1176669d9cc63fae.jpg' where id = 44;
update movies set poster = 'https://i.pinimg.com/originals/12/95/e5/1295e5e473a6f9383e91986d925bdd7c.jpg', backdrop = 'https://i.pinimg.com/originals/fb/b5/3b/fbb53b916110b0003603d34bc8ec8047.jpg' where id = 45;
update movies set poster = 'https://i.pinimg.com/originals/e0/94/85/e094850d9cca79d9ad31803de391312d.jpg', backdrop = 'https://i.pinimg.com/originals/5c/2a/0e/5c2a0eb05facba08c61817eee1de151b.jpg' where id = 46;
update movies set poster = 'https://i.pinimg.com/originals/c6/24/51/c624518f9e408235d92b8804149befbf.jpg', backdrop = 'https://i.pinimg.com/originals/89/52/97/8952972d40117a7acba8dcf8f225fb0b.jpg' where id = 47;
update movies set poster = 'https://i.pinimg.com/originals/85/63/ef/8563efa94925738acb96c4b0239d48ce.jpg', backdrop = 'https://i.pinimg.com/originals/68/65/0a/68650a9f37a2be305e62d2746c66e9b3.jpg' where id = 48;
-- жаңа қосылған фильмдер
update movies set poster = 'https://i.pinimg.com/originals/ad/34/05/ad34053466305b74bded132566e57be9.jpg', backdrop = 'https://i.pinimg.com/originals/b4/b9/e5/b4b9e5c97a0dcae7d4e80276a3ce4405.jpg' where id = 49;
update movies set poster = 'https://i.pinimg.com/originals/df/f3/6d/dff36d2fb5491a71d20a362a55b75181.jpg', backdrop = 'https://i.pinimg.com/originals/5a/b0/23/5ab0237f223f2c61431642d7b5a6776c.jpg' where id = 50;
update movies set poster = 'https://i.pinimg.com/originals/55/73/a5/5573a58efd94f6a00ad8f3e27c8c98ba.jpg', backdrop = 'https://i.pinimg.com/originals/e5/d3/65/e5d36540c61d9abdac306aa98064d557.jpg' where id = 51;
update movies set poster = 'https://i.pinimg.com/originals/bf/f7/81/bff781b7a8506fa70a68b9a490ae0c60.jpg', backdrop = 'https://i.pinimg.com/originals/ae/3f/46/ae3f46d0ddd2111afed1021746ea1b04.jpg' where id = 52;
update movies set poster = 'https://i.pinimg.com/originals/d4/d0/53/d4d053d329d82511878925b29448e341.jpg', backdrop = 'https://i.pinimg.com/originals/0f/11/3d/0f113d61ca7889a584951f18ee01cc14.jpg' where id = 53;
update movies set poster = 'https://i.pinimg.com/originals/a5/47/57/a547573e5cce4f252c51dd3ea5d820c4.jpg', backdrop = 'https://i.pinimg.com/originals/0f/c8/15/0fc8156500f21396abf668399e08ebe3.jpg' where id = 54;

-- қысқа атаулар, іздеуде табылу үшін
update movies set other_titles = 'FNAF, ФНАФ' where id = 51;
update movies set other_titles = 'FNAF 2, ФНАФ 2' where id = 52;
update movies set other_titles = 'Odyssey' where id = 53;

-- қаралым санын жасанды түрде толтыру
update movies set views = (id * 7919) % 5000 + 400;
update movies set views = views + 6000 where is_featured = true;

-- фильм мен жанр байланысы
insert into movie_genres (movie_id, genre_id)
select v.movie_id, g.id from (values
  (1,'scifi'),(1,'drama'),(1,'adventure'),
  (2,'scifi'),(2,'action'),(2,'thriller'),
  (3,'action'),(3,'crime'),(3,'drama'),
  (4,'biography'),(4,'drama'),(4,'history'),
  (5,'scifi'),(5,'adventure'),(5,'drama'),
  (6,'scifi'),(6,'adventure'),
  (7,'scifi'),(7,'drama'),(7,'thriller'),
  (8,'scifi'),(8,'drama'),
  (9,'drama'),(9,'thriller'),(9,'comedy'),
  (10,'drama'),(10,'crime'),(10,'thriller'),
  (11,'scifi'),(11,'action'),
  (12,'crime'),(12,'drama'),(12,'comedy'),
  (13,'drama'),(13,'thriller'),
  (14,'crime'),(14,'thriller'),(14,'detective'),
  (15,'drama'),(15,'crime'),
  (16,'history'),(16,'action'),(16,'drama'),
  (17,'action'),(17,'adventure'),(17,'scifi'),
  (18,'drama'),(18,'music'),
  (19,'romance'),(19,'music'),(19,'drama'),
  (20,'crime'),(20,'drama'),(20,'thriller'),
  (21,'romance'),(21,'scifi'),(21,'drama'),
  (22,'scifi'),(22,'comedy'),(22,'adventure'),
  (23,'comedy'),(23,'adventure'),(23,'crime'),
  (24,'detective'),(24,'comedy'),(24,'crime'),
  (25,'romance'),(25,'history'),(25,'drama'),
  (26,'history'),(26,'action'),(26,'adventure'),
  (27,'history'),(27,'action'),(27,'drama'),
  (28,'animation'),(28,'fantasy'),(28,'family'),
  (29,'animation'),(29,'family'),(29,'music'),
  (30,'animation'),(30,'action'),(30,'adventure'),
  (31,'animation'),(31,'family'),(31,'comedy'),
  (32,'animation'),(32,'adventure'),(32,'family'),
  (33,'animation'),(33,'scifi'),(33,'family'),
  (34,'animation'),(34,'comedy'),(34,'family'),
  (35,'crime'),(35,'drama'),(35,'thriller'),
  (36,'fantasy'),(36,'drama'),(36,'adventure'),
  (37,'scifi'),(37,'horror'),(37,'drama'),
  (38,'drama'),(38,'history'),(38,'thriller'),
  (39,'detective'),(39,'crime'),(39,'drama'),
  (40,'drama'),(40,'adventure'),(40,'horror'),
  (41,'scifi'),(41,'thriller'),(41,'detective'),
  (42,'detective'),(42,'crime'),(42,'drama'),
  (43,'crime'),(43,'drama'),(43,'history'),
  (44,'scifi'),(44,'thriller'),(44,'drama'),
  (45,'comedy'),(45,'drama'),
  (46,'drama'),(46,'comedy'),
  (47,'animation'),(47,'fantasy'),(47,'action'),
  (48,'history'),(48,'drama'),(48,'adventure'),
  (49,'comedy'),
  (50,'comedy'),(50,'music'),
  (51,'horror'),(51,'thriller'),
  (52,'horror'),(52,'thriller'),
  (53,'adventure'),(53,'fantasy'),(53,'action'),
  (54,'drama')
) as v(movie_id, slug)
join genres g on g.slug = v.slug;

-- актерлер
insert into people (name, country) values
('Мэттью Макконахи', 'АҚШ'), ('Энн Хэтэуэй', 'АҚШ'), ('Джессика Честейн', 'АҚШ'),
('Леонардо Ди Каприо', 'АҚШ'), ('Том Харди', 'Ұлыбритания'), ('Кристиан Бейл', 'Ұлыбритания'),
('Хит Леджер', 'Австралия'), ('Киллиан Мёрфи', 'Ирландия'), ('Эмили Блант', 'Ұлыбритания'),
('Тимоти Шаламе', 'АҚШ'), ('Зендея', 'АҚШ'), ('Ребекка Фергюсон', 'Швеция'),
('Райан Гослинг', 'Канада'), ('Харрисон Форд', 'АҚШ'), ('Эми Адамс', 'АҚШ'),
('Сон Кан Хо', 'Оңтүстік Корея'), ('Хоакин Феникс', 'АҚШ'), ('Киану Ривз', 'Канада'),
('Сэмюэл Л. Джексон', 'АҚШ'), ('Ума Турман', 'АҚШ'), ('Брэд Питт', 'АҚШ'),
('Эдвард Нортон', 'АҚШ'), ('Морган Фриман', 'АҚШ'), ('Тим Роббинс', 'АҚШ'),
('Рассел Кроу', 'Жаңа Зеландия'), ('Шарлиз Терон', 'Оңтүстік Африка'), ('Майлз Теллер', 'АҚШ'),
('Эмма Стоун', 'АҚШ'), ('Скарлетт Йоханссон', 'АҚШ'), ('Мишель Йео', 'Малайзия'),
('Рэйф Файнс', 'Ұлыбритания'), ('Дэниел Крейг', 'Ұлыбритания'), ('Ана де Армас', 'Куба'),
('Асанәлі Әшімов', 'Қазақстан'), ('Меруерт Өтекешова', 'Қазақстан'), ('Альмира Тұрсын', 'Қазақстан'),
('Куно Беккер', 'Мексика'), ('Брайан Крэнстон', 'АҚШ'), ('Аарон Пол', 'АҚШ'),
('Эмилия Кларк', 'Ұлыбритания'), ('Кит Харингтон', 'Ұлыбритания'), ('Питер Динклэйдж', 'АҚШ'),
('Милли Бобби Браун', 'Ұлыбритания'), ('Джаред Харрис', 'Ұлыбритания'), ('Вуди Харрельсон', 'АҚШ'),
('Педро Паскаль', 'Чили'), ('Белла Рамзи', 'Ұлыбритания'), ('Бенедикт Камбербэтч', 'Ұлыбритания'),
('Мартин Фриман', 'Ұлыбритания'), ('Адам Скотт', 'АҚШ'), ('Джереми Аллен Уайт', 'АҚШ'),
('Брайан Кокс', 'Ұлыбритания'), ('Луис Хофман', 'Германия'), ('Хироюки Санада', 'Жапония'),
('Джозеф Гордон-Левитт', 'АҚШ'), ('Кэри Маллиган', 'Ұлыбритания'), ('Джей Кей Симмонс', 'АҚШ'),
('Оскар Айзек', 'Гватемала'),
('Линдси Лохан', 'АҚШ'), ('Рэйчел Макадамс', 'Канада'), ('Тина Фей', 'АҚШ'),
('Ангури Райс', 'Австралия'), ('Рене Рапп', 'АҚШ'), ('Аулии Кравальо', 'АҚШ'),
('Джош Хатчерсон', 'АҚШ'), ('Элизабет Лейл', 'АҚШ'), ('Пайпер Рубио', 'АҚШ'),
('Мэттью Лиллард', 'АҚШ'), ('Маккенна Грейс', 'АҚШ'), ('Мэтт Деймон', 'АҚШ'),
('Том Холланд', 'Ұлыбритания'), ('Хантер Шафер', 'АҚШ'), ('Сидни Суини', 'АҚШ'),
('Джейкоб Элорди', 'Австралия');

-- актерлердің суреттері (pinterest). суреті жоқтарға монограмма шығады
update people set photo = 'https://i.pinimg.com/originals/1e/3c/38/1e3c384bf68a951fa0549bdd91b3a913.jpg' where id = 1;
update people set photo = 'https://i.pinimg.com/originals/b6/4f/79/b64f798bbe07418db6abd047f49c3fa0.jpg' where id = 2;
update people set photo = 'https://i.pinimg.com/originals/c5/fd/ad/c5fdad1e8d13d2bd0865bb83468c0874.jpg' where id = 3;
update people set photo = 'https://i.pinimg.com/originals/47/13/32/471332eaa6cea9fbf42766606fea1c4c.jpg' where id = 4;
update people set photo = 'https://i.pinimg.com/originals/c1/36/2e/c1362e32ca1fff4d407d17f61e36eee7.jpg' where id = 5;
update people set photo = 'https://i.pinimg.com/originals/66/a7/81/66a781ba66d27c051a4bc123e184d137.jpg' where id = 6;
update people set photo = 'https://i.pinimg.com/originals/24/af/a0/24afa06ff7515fecf8cae676f4b84835.jpg' where id = 7;
update people set photo = 'https://i.pinimg.com/originals/75/cb/e2/75cbe23a0600a3592d740471185c90e6.jpg' where id = 8;
update people set photo = 'https://i.pinimg.com/originals/8b/12/2c/8b122ce7fc832fd9a2d2409c7a915e74.jpg' where id = 9;
update people set photo = 'https://i.pinimg.com/originals/e7/85/3a/e7853a49a903cb2715d8a28c6a1aca5e.jpg' where id = 10;
update people set photo = 'https://i.pinimg.com/originals/b4/f4/cd/b4f4cda49f8147e091f9a9eb3c34abfc.jpg' where id = 11;
update people set photo = 'https://i.pinimg.com/originals/73/24/b4/7324b4845ac0daa045a261926570011b.jpg' where id = 12;
update people set photo = 'https://i.pinimg.com/originals/55/e6/56/55e6565d83f410de5042283b384276ea.jpg' where id = 13;
update people set photo = 'https://i.pinimg.com/originals/30/60/77/30607701479feec30689cc1308562edc.jpg' where id = 14;
update people set photo = 'https://i.pinimg.com/originals/b6/c7/0c/b6c70c04169b1dbca6ccc1c0e7769af3.jpg' where id = 15;
update people set photo = 'https://i.pinimg.com/originals/a0/3e/56/a03e56fc85db037c11e41da21986e1cb.jpg' where id = 17;
update people set photo = 'https://i.pinimg.com/originals/5e/19/ba/5e19ba40e81ef92c2119c7ec589689fe.jpg' where id = 18;
update people set photo = 'https://i.pinimg.com/originals/0c/7b/f8/0c7bf81aa0891032d6f3b18b67d657c7.jpg' where id = 19;
update people set photo = 'https://i.pinimg.com/originals/0b/17/d0/0b17d089ffe15a41860c08e4ad92d4a2.jpg' where id = 20;
update people set photo = 'https://i.pinimg.com/originals/dd/ff/61/ddff61e3162dce870f044b240cda6d60.jpg' where id = 21;
update people set photo = 'https://i.pinimg.com/originals/f6/cc/76/f6cc76c2e3ab4f71091df4cd49200d31.jpg' where id = 22;
update people set photo = 'https://i.pinimg.com/originals/26/3a/5f/263a5fe2ca572cc25f3eaa33329fec49.jpg' where id = 23;
update people set photo = 'https://i.pinimg.com/originals/78/46/12/7846124686c95694dec1dc90af7e16e0.jpg' where id = 24;
update people set photo = 'https://i.pinimg.com/originals/8d/b1/25/8db1252f0139412f2e54d26f1c16f980.jpg' where id = 25;
update people set photo = 'https://i.pinimg.com/originals/67/09/6b/67096bdc91a7ac5a50ae320d68839130.jpg' where id = 26;
update people set photo = 'https://i.pinimg.com/originals/8d/3c/1b/8d3c1b19ccd4e59578ed92ad1c51bb05.jpg' where id = 27;
update people set photo = 'https://i.pinimg.com/originals/b3/19/a8/b319a848457688fb31791dfd87a155be.jpg' where id = 28;
update people set photo = 'https://i.pinimg.com/originals/a1/64/45/a16445e98896d6b2d685c7b6dd75aa98.jpg' where id = 29;
update people set photo = 'https://i.pinimg.com/originals/28/3a/90/283a90e13f5b4ffb9b9a643b841ccc3e.jpg' where id = 30;
update people set photo = 'https://i.pinimg.com/originals/fb/d0/b0/fbd0b0bd51a33e2df82c8f888edd6b66.jpg' where id = 31;
update people set photo = 'https://i.pinimg.com/originals/b6/61/dc/b661dc27e158f64f83ec708aa47e02f0.jpg' where id = 32;
update people set photo = 'https://i.pinimg.com/originals/94/9c/55/949c553c5f177dc4c4e7b58b75e90d82.jpg' where id = 33;
update people set photo = 'https://i.pinimg.com/originals/0c/11/28/0c112847262c3e78c10f788d04332c65.jpg' where id = 35;
update people set photo = 'https://i.pinimg.com/originals/1f/19/66/1f19666d83f51288a64dac5b11db0a58.jpg' where id = 36;
update people set photo = 'https://i.pinimg.com/originals/5f/5d/4e/5f5d4e6272e7ca3a443716c834402e68.jpg' where id = 37;
update people set photo = 'https://i.pinimg.com/originals/49/62/7d/49627ddc3b0051a51e406868a5820a71.jpg' where id = 38;
update people set photo = 'https://i.pinimg.com/originals/4f/4b/f8/4f4bf8096cc1a72ea5c35492b86d9387.jpg' where id = 39;
update people set photo = 'https://i.pinimg.com/originals/c3/e7/f1/c3e7f1fae75b672f1406f367a5357f40.jpg' where id = 40;
update people set photo = 'https://i.pinimg.com/originals/ac/c0/b4/acc0b46e0eb4910ab49d6b24b3886a49.jpg' where id = 41;
update people set photo = 'https://i.pinimg.com/originals/20/81/70/208170e6bbd596128f9c325e66029160.jpg' where id = 42;
update people set photo = 'https://i.pinimg.com/originals/62/74/2e/62742e159994050f5cc7f6b7e29f564f.jpg' where id = 43;
update people set photo = 'https://i.pinimg.com/originals/b7/4c/4a/b74c4afc48e83d115bf33dd783eaa3d7.jpg' where id = 44;
update people set photo = 'https://i.pinimg.com/originals/d7/2f/e3/d72fe326db7e9e5a29325d241991f9c4.jpg' where id = 45;
update people set photo = 'https://i.pinimg.com/originals/5f/cb/8f/5fcb8ffd1cde6a95925caeac8d1c2d6d.jpg' where id = 46;
update people set photo = 'https://i.pinimg.com/originals/8b/e4/a0/8be4a036e2cf97363bffd94bc744ceaa.jpg' where id = 47;
update people set photo = 'https://i.pinimg.com/originals/c1/84/be/c184be0d13fcafebfba950979de73e1a.jpg' where id = 48;
update people set photo = 'https://i.pinimg.com/originals/9d/fd/10/9dfd108aaaac1ea2010476666819d10f.jpg' where id = 49;
update people set photo = 'https://i.pinimg.com/originals/f5/c9/32/f5c932949dcdf403bce6564bf84699ce.jpg' where id = 50;
update people set photo = 'https://i.pinimg.com/originals/0b/62/4b/0b624bb5e7d7683f2d3984be7e993a1c.jpg' where id = 51;
update people set photo = 'https://i.pinimg.com/originals/bf/66/6b/bf666b3deb151c6281bb7467387f21cd.jpg' where id = 52;
update people set photo = 'https://i.pinimg.com/originals/55/ce/19/55ce194bc92a0917bbec246696d7a8e3.jpg' where id = 53;
update people set photo = 'https://i.pinimg.com/originals/2e/ef/bb/2eefbb3a087612b96ead01802a4ebb20.jpg' where id = 54;
update people set photo = 'https://i.pinimg.com/originals/e0/d5/24/e0d524b3aa2133c319bd2d3d247da858.jpg' where id = 55;
update people set photo = 'https://i.pinimg.com/originals/5f/56/76/5f56763f883145227ebb2d2438d4e662.jpg' where id = 56;
update people set photo = 'https://i.pinimg.com/originals/95/4e/31/954e3190959386653a12449b26e357b4.jpg' where id = 57;
update people set photo = 'https://i.pinimg.com/originals/ef/bb/39/efbb39af779428c3a464f8e93021087c.jpg' where id = 58;
update people set photo = 'https://i.pinimg.com/originals/d4/6f/9a/d46f9a7001d6230dccebf747b9871c47.jpg' where id = 59;
update people set photo = 'https://i.pinimg.com/originals/9b/9b/2f/9b9b2f68b3622e218e2092b24e2c997f.jpg' where id = 60;
update people set photo = 'https://i.pinimg.com/originals/b1/90/42/b19042284972f1ba3a59e829bce52c4f.jpg' where id = 61;
update people set photo = 'https://i.pinimg.com/originals/79/58/b9/7958b9caeb735976ea2c0a1c7a60b364.jpg' where id = 62;
update people set photo = 'https://i.pinimg.com/originals/a9/77/fc/a977fc3958eab0dd1eeaf53c38693b99.jpg' where id = 63;
update people set photo = 'https://i.pinimg.com/originals/17/51/6b/17516ba8f257d017ae30fc8b35bc2de3.jpg' where id = 64;
update people set photo = 'https://i.pinimg.com/originals/c6/02/f8/c602f8fdfe9ad574984e839e0633f535.jpg' where id = 65;
update people set photo = 'https://i.pinimg.com/originals/74/61/a3/7461a3f3593240d8bd96030c24ad0486.jpg' where id = 66;
update people set photo = 'https://i.pinimg.com/originals/14/24/86/14248677c04c2ba3984a20f8dc25e8f8.jpg' where id = 67;
update people set photo = 'https://i.pinimg.com/originals/15/82/86/15828615ee49ad759a8fcb8d67e5da50.jpg' where id = 68;
update people set photo = 'https://i.pinimg.com/originals/ee/2a/7b/ee2a7b6bd74d98d6ccb33e70a5984645.jpg' where id = 69;
update people set photo = 'https://i.pinimg.com/originals/3d/9e/7e/3d9e7e244b345eb944ae062eff518f91.jpg' where id = 70;
update people set photo = 'https://i.pinimg.com/originals/9e/26/bc/9e26bc4a74dc3deea536eb6608a7ecd5.jpg' where id = 71;
update people set photo = 'https://i.pinimg.com/originals/3b/36/94/3b36940fc5a969806adff48d2c957bab.jpg' where id = 72;
update people set photo = 'https://i.pinimg.com/originals/0d/7f/83/0d7f83e5435168a8d1f62ffa66734776.jpg' where id = 73;
update people set photo = 'https://i.pinimg.com/originals/55/7f/5e/557f5ee9778979d8630817c17e7da604.jpg' where id = 74;

-- актерлердің рөлдері
insert into movie_people (movie_id, person_id, character) values
(1,1,'Купер'),(1,2,'Амелия Бранд'),(1,3,'Мёрф'),
(2,4,'Кобб'),(2,55,'Артур'),(2,5,'Имс'),
(3,6,'Брюс Уэйн'),(3,7,'Джокер'),
(4,8,'Роберт Оппенгеймер'),(4,9,'Китти Оппенгеймер'),
(5,10,'Пол Атрейдес'),(5,11,'Чани'),(5,12,'Леди Джессика'),
(6,10,'Пол Атрейдес'),(6,12,'Леди Джессика'),(6,58,'Герцог Лето'),
(7,13,'К'),(7,14,'Рик Декард'),(7,33,'Джой'),
(8,15,'Луиза Бэнкс'),
(9,16,'Ким Ки Тэк'),
(10,17,'Артур Флек'),
(11,18,'Нео'),
(12,19,'Джулс'),(12,20,'Миа Уоллес'),
(13,21,'Тайлер Дерден'),(13,22,'Баяндаушы'),
(14,21,'Дэвид Миллс'),(14,23,'Уильям Сомерсет'),
(15,24,'Энди Дюфрейн'),(15,23,'Ред'),
(16,25,'Максимус'),(16,17,'Коммод'),
(17,5,'Макс'),(17,26,'Фуриоса'),
(18,27,'Эндрю Нейман'),(18,57,'Теренс Флетчер'),
(19,13,'Себастьян'),(19,28,'Миа'),
(20,13,'Жүргізуші'),(20,56,'Айрин'),
(21,17,'Теодор'),(21,29,'Саманта'),
(22,30,'Эвелин'),
(23,31,'Мсье Густав'),
(24,32,'Бенуа Блан'),(24,33,'Марта'),
(25,35,'Жібек'),(25,34,'Бекежан'),
(26,37,'Мансұр'),
(27,36,'Томирис'),
(35,38,'Уолтер Уайт'),(35,39,'Джесси Пинкман'),
(36,40,'Дейенерис'),(36,41,'Джон Сноу'),(36,42,'Тирион'),
(37,43,'Он бір'),
(38,44,'Валерий Легасов'),
(39,1,'Раст Коул'),(39,45,'Марти Харт'),
(40,46,'Джоэл'),(40,47,'Элли'),
(41,53,'Йонас'),
(42,48,'Шерлок Холмс'),(42,49,'Джон Ватсон'),
(43,8,'Томас Шелби'),
(44,50,'Марк Скаут'),
(45,51,'Карми'),
(46,52,'Логан Рой'),
(48,54,'Торанага'),
(49,59,'Кэди Херон'),(49,60,'Реджина Джордж'),(49,61,'Норбери ханым'),
(50,62,'Кэди Херон'),(50,63,'Реджина Джордж'),(50,64,'Джэнис'),(50,61,'Норбери ханым'),
(51,65,'Майк Шмидт'),(51,66,'Ванесса'),(51,67,'Эбби'),(51,68,'Стив Рейглер'),
(52,65,'Майк Шмидт'),(52,66,'Ванесса'),(52,67,'Эбби'),(52,69,'Лиза'),
(53,70,'Одиссей'),(53,71,'Телемах'),(53,2,'Пенелопа'),(53,11,'Афина'),
(54,11,'Ру Беннетт'),(54,72,'Джулс Вон'),(54,73,'Кэсси Ховард'),(54,74,'Нейт Джейкобс');

-- сериал бөлімдерін автоматты түрде жасау (әр маусымда 8 бөлім, чернобыльде 5)
insert into episodes (movie_id, season, num, title, duration)
select m.id, s, e, e || '-бөлім', m.duration + (e * 7) % 11 - 5
from movies m,
  generate_series(1, m.seasons) as s,
  generate_series(1, case when m.id = 38 then 5 else 8 end) as e
where m.kind = 'series'
order by m.id, s, e;

-- пікірлер
insert into reviews (movie_id, user_id, score, body, created_at) values
(1, 2, 10, 'Әр көрген сайын жаңа нәрсе табамын. Саундтрек пен су планетасындағы көрініс — киноның шыңы.', now() - interval '20 days'),
(1, 8, 9, 'Ғылыми жағы мықты, эмоциясы одан да мықты. Тек ортасы сәл созылыңқы.', now() - interval '18 days'),
(1, 5, 10, 'Әке мен қыздың хикаясы жүректі жаралайды. Жыладым, мойындаймын.', now() - interval '3 days'),
(2, 2, 9, 'Түс ішіндегі түс — бұл идея әлі күнге дейін ойландырады. Шыңы айналып тұр ма, жоқ па?', now() - interval '16 days'),
(3, 6, 10, 'Леджердің Джокері — тарихтағы ең үздік злодей. Талас жоқ.', now() - interval '15 days'),
(3, 8, 9, 'Супербатыр фильмі емес, нағыз криминалды драма.', now() - interval '11 days'),
(4, 8, 8, 'Үш сағат ұшып өтеді. Мёрфидің ойыны керемет, бірақ соңғы сағаты ауырлау.', now() - interval '9 days'),
(5, 2, 10, 'Үлкен экранда көру керек фильм. Масштабы мен дыбысы адам сенгісіз.', now() - interval '7 days'),
(5, 6, 9, 'Құм құрттарына мінген сахна — жылдың ең әсерлі көрінісі.', now() - interval '6 days'),
(9, 8, 10, 'Жанрдан жанрға секіретін, бірақ бір сәт те жалықтырмайтын шедевр.', now() - interval '14 days'),
(9, 7, 9, 'Таптық теңсіздік туралы ең ақылды фильмдердің бірі.', now() - interval '2 days'),
(10, 6, 8, 'Феникс керемет ойнады, бірақ көргеннен кейін көңіл-күй түсіп кетеді.', now() - interval '13 days'),
(15, 4, 10, 'Үміт туралы ең жақсы фильм. Әр жыл сайын қайта көремін.', now() - interval '25 days'),
(19, 5, 9, 'Түстері, әуені, соңғы он минуты... Махаббат осындай болуы керек.', now() - interval '12 days'),
(18, 5, 9, 'Соңғы барабан соло — тынысымды тарылтты.', now() - interval '10 days'),
(25, 4, 10, 'Қазақ киносының алтын қоры. Әр кадры сурет сияқты.', now() - interval '22 days'),
(27, 4, 8, 'Масштабы мен костюмдері керемет. Қазақ киносы мұндай деңгейге жеткеніне қуаныштымын.', now() - interval '8 days'),
(26, 6, 7, 'Шайқас сахналары жақсы, сценарийі сәл әлсіз.', now() - interval '19 days'),
(28, 4, 10, 'Миядзаки — данышпан. Балаларға да, үлкендерге де.', now() - interval '17 days'),
(35, 3, 10, 'Ең үздік сериал. Уолтердің өзгерісі — телевизия тарихындағы ең мықты кейіпкер доғасы.', now() - interval '21 days'),
(35, 7, 10, 'Бір демалыс күні бірінші маусымды тауыстым. Тоқтау мүмкін емес.', now() - interval '5 days'),
(36, 3, 8, 'Алғашқы алты маусымы — 10/10. Соңғысы туралы айтпай-ақ қояйын.', now() - interval '20 days'),
(38, 3, 10, 'Ауыр, бірақ міндетті түрде көру керек. Әр бөлім сайын төбе шашың тік тұрады.', now() - interval '4 days'),
(38, 8, 10, 'Тарихи дәлдік пен драманың мінсіз үйлесімі.', now() - interval '1 days'),
(42, 7, 9, 'Камбербэтч пен Фриманның жұбы — керемет химия.', now() - interval '6 days'),
(41, 3, 9, 'Блокнотқа сызба сызып отырып көрдім. Миға арналған жаттығу.', now() - interval '9 days'),
(47, 4, 10, 'Анимация өнерінің жаңа деңгейі. Әр кадры — картина.', now() - interval '3 days'),
(17, 6, 10, 'Екі сағат тоқтаусыз адреналин. Экшн осылай түсірілуі керек.', now() - interval '15 days'),
(44, 7, 9, 'Жұмыс туралы ең қорқынышты сериал. Таңғаларлық атмосфера.', now() - interval '2 days'),
(21, 5, 8, 'Нәзік, мұңды, өте әдемі. Жалғыздық туралы ойландырады.', now() - interval '11 days');

-- таңдаулылар
insert into favorites (user_id, movie_id) values
(2,1),(2,2),(2,5),(2,7),(2,8),
(3,35),(3,38),(3,39),(3,41),(3,42),
(4,25),(4,27),(4,28),(4,29),(4,47),
(5,19),(5,21),(5,18),
(6,17),(6,3),(6,16),
(7,35),(7,44),(7,42),
(8,9),(8,15),(8,12),(8,1);

-- көру тарихы
insert into history (user_id, movie_id, progress, watched_at) values
(2,5,100, now() - interval '7 days'),(2,1,64, now() - interval '1 days'),(2,8,30, now() - interval '3 hours'),
(3,35,72, now() - interval '2 days'),(3,38,100, now() - interval '4 days'),(3,41,45, now() - interval '5 hours'),
(4,27,100, now() - interval '8 days'),(4,47,58, now() - interval '1 days'),(4,25,100, now() - interval '22 days'),
(5,19,100, now() - interval '12 days'),(6,17,100, now() - interval '15 days'),(7,44,80, now() - interval '2 days');

-- жинақтар
insert into collections (title, slug, description) values
('Нолан әлемі', 'nolan', 'Уақыт, сана және жады туралы — Кристофер Ноланның ең үздік туындылары бір жерде.'),
('Ғарыш және уақыт', 'space', 'Жұлдыздар арасындағы саяхат, бөтен әлемдер және болашақ туралы фантастика.'),
('Қазақ киносы', 'qazaq', 'Ұлы даланың тарихы мен аңыздары — отандық киноның маржандары.'),
('Оскар жеңімпаздары', 'oscar', '«Үздік фильм» номинациясында Оскар алған туындылар.'),
('Отбасымен көретін', 'family', 'Балаларға да, ата-аналарға да ұнайтын мультфильмдер.'),
('Аңыз сериалдар', 'legends', 'Телевизияның алтын ғасырын жасаған, бір демалыста тауысатын сериалдар.'),
('Түнгі триллерлер', 'night', 'Түнде, жарықты сөндіріп көруге арналған шиеленісті фильмдер.'),
('Райан Гослинг кеші', 'gosling', 'Үнсіз кейіпкер, неон түстер және керемет саундтрек.');

insert into collection_movies (collection_id, movie_id) values
(1,1),(1,2),(1,3),(1,4),(1,53),
(2,1),(2,5),(2,6),(2,7),(2,8),(2,11),(2,33),
(3,25),(3,26),(3,27),
(4,4),(4,9),(4,16),(4,22),
(5,28),(5,29),(5,30),(5,31),(5,32),(5,33),(5,34),
(6,35),(6,36),(6,38),(6,42),(6,43),(6,46),(6,54),
(7,7),(7,10),(7,13),(7,14),(7,20),(7,41),(7,51),(7,52),
(8,7),(8,19),(8,20);

-- жинақ мұқабасы ретінде алғашқы фильмнің фонын алу
update collections c set cover = (
  select m.backdrop from collection_movies cm join movies m on m.id = cm.movie_id
  where cm.collection_id = c.id order by cm.movie_id limit 1
);

-- жаңалықтар
insert into news (title, summary, body, image, movie_id, created_at) values
('KINOX іске қосылды', 'Жаңа қазақстандық стриминг платформасы — фильмдер, сериалдар және мультфильмдер бір жерде.', 'Бүгіннен бастап KINOX платформасы барлық көрермендерге қолжетімді. Каталогта әлем киносының классикасы, соңғы жылдардың премьералары, аңыз сериалдар мен отандық фильмдер бар.

Тіркелу өте оңай: тек логин ойлап табыңыз. Құпиясөз де, электрондық пошта да керек емес.

Алдағы айларда каталог әр апта сайын жаңарып отырады.', 'https://i.pinimg.com/originals/5e/0c/bb/5e0cbb12550b98cef0a9c5195dacf19c.jpg', null, now() - interval '30 days'),
('Қазақ киносы жинағы жарыққа шықты', '«Қыз Жібек», «Көшпенділер» және «Томирис» — енді тегін.', 'Отандық киноны қолдау мақсатында «Қазақ киносы» жинағындағы барлық фильмдер тіркелген қолданушыларға тегін қолжетімді болды.

Жинақ тұрақты түрде жаңа туындылармен толықтырылады.', 'https://i.pinimg.com/originals/de/93/21/de9321524c28493cb95dae9f2fbefc20.jpg', 27, now() - interval '20 days'),
('Апта сериалы: «Чернобыль»', 'Редакция таңдауы: тарихи дәлдігі мен драмасы бойынша ең үздік мини-сериал.', 'Бұл аптада біз «Чернобыль» мини-сериалын ұсынамыз. Бес бөлімнен тұратын бұл туынды 1986 жылғы апатты және оның салдарын жою үшін өмірін қатерге тіккен адамдарды көрсетеді.

Сериал көрермендер мен сыншылардан ең жоғары бағалар алды.', 'https://i.pinimg.com/originals/a6/7d/37/a67d37b6af5b7f945a6f1531e2121c2e.jpg', 38, now() - interval '12 days'),
('Отбасылық тариф іске қосылды', 'Алты профиль, балалар режимі және 4k сапа — бір жазылымда.', 'Жаңа «Отбасылық» тарифі бүкіл отбасына арналған. Әр мүшенің өз профилі, өз тізімі және өз көру тарихы болады.

Тарифті «Жазылым» бетінде таңдауға болады.', 'https://i.pinimg.com/originals/ce/a6/9a/cea69ac03effb6c9b1a30293c39a54f7.jpg', null, now() - interval '8 days'),
('«Дюна: екінші бөлім» каталогта', 'Дени Вильнёвтің эпикалық фантастикасы енді премиум жазылымда.', 'Ұзақ күткен «Дюна: екінші бөлім» KINOX каталогына қосылды. Фильмді 4k hdr сапасында көруге болады.

Көрмес бұрын бірінші бөлімді еске түсіруді ұмытпаңыз.', 'https://i.pinimg.com/originals/00/72/ea/0072ea343458d25dfb11e9924c480e20.jpg', 5, now() - interval '4 days'),
('Пікір жазу байқауы', 'Ең үздік пікір авторы бір жылдық премиум жазылым ұтып алады.', 'Сүйікті фильміңізге пікір жазыңыз! Ай соңында команда ең қызықты әрі терең пікірді таңдап, авторына бір жылдық премиум жазылым сыйлайды.

Пікір жазу үшін кез келген фильм бетіне кіріп, «Пікір жазу» батырмасын басыңыз.', 'https://i.pinimg.com/originals/1c/67/4c/1c674cb60a493e34e5c8938e0e4c2705.jpg', null, now() - interval '1 days');

-- қолдау қызметіне келген хабарламалар
insert into messages (name, topic, message, status, created_at) values
('Аида', 'question', 'Сериалдарды субтитрмен көруге бола ма? Қай жерден қосамын?', 'done', now() - interval '6 days'),
('Диас', 'bug', 'Телефонда ойнатқыш кейде қара экран көрсетеді, бет қайта жүктелгенде түзеледі.', 'in_progress', now() - interval '2 days'),
('Мадина', 'idea', 'Түрік сериалдарын қосуды ұсынамын, анам сұрап жатыр.', 'new', now() - interval '5 hours');
