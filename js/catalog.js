/* catalog.js — каталог, рендеримый из window.PRODUCTS_DB (js/products.js).
   Не редактировать products.js вручную: он генерируется build_products*.ps1. */
(function () {
    'use strict';

    var DB = window.PRODUCTS_DB || {};
    var FAV_KEY = 'santehnika_fav';
    var PAGE_SIZE = 48;

    // Упорядоченная таблица «основание слова → категория» (первое совпадение побеждает).
    // Синхронизировано с классификатором; fallback — 'misc'.
    var CAT_ORDER = [
        ['bathroom', 'Сантехника и смесители', '🚿', ['унитаз', 'биде', 'смыв', 'инсталляц', 'смесител', 'душ', 'раковин', 'умывальник', 'сифон', 'трап', 'шланг', 'водорозетк', 'держател', 'крючок', 'крышк', 'сидени', 'дверц', 'гигиен', 'лейк', 'ванн', 'излив', 'полотенцесуш', 'тэн', 'тда']],
        ['ventilation', 'Вентиляция и климат', '💨', ['вентил', 'канал', 'решет', 'решётк', 'диффузор', 'воздуховод', 'заслонк', 'кондицион', 'увлажнител', 'осушител']],
        ['heating', 'Отопление и котлы', '🔥', ['котл', 'котёл', 'водонагреват', 'бойлер', 'насос', 'станци', 'циркуляц', 'радиатор', 'секци', 'батаре', 'регистр', 'конвектор', 'термостат', 'терморегулятор', 'термоголовк', 'коллектор', 'нагревател', 'тепл', 'тёпл']],
        ['engineering', 'Инженерные системы и трубы', '🔧', ['труб', 'канализац', 'фитинг', 'муфт', 'тройник', 'отвод', 'переход', 'заглуш', 'крестовин', 'ниппель', 'штуцер', 'обвод', 'бурт', 'гильз', 'адаптер', 'вставк', 'седло', 'колпачк', 'пресс', 'угол', 'соединител', 'хомут', 'сгон', 'ответв', 'манжет', 'фланец', 'патруб', 'колен', 'эксцентрик', 'megapress', 'клапан', 'задвиж', 'обратн', 'манометр', 'предохранител', 'счетчик', 'счётчик', 'кран', 'картридж', 'фильтр', 'редуктор']],
        ['electric_tools', 'Электрика и инструмент', '⚡', ['розетк', 'выключател', 'светильник', 'ламп', 'кабел', 'wago', 'этюд', 'скоб', 'удлинител', 'клемм', 'подрозетник', 'автомат', 'провод', 'штекер', 'отражател', 'дюбель', 'саморез', 'шуруп', 'гвозд', 'болт', 'гайк', 'шайб', 'заклепк', 'стяжк', 'прокладк', 'кольц', 'шпильк', 'ключ', 'сварочн', 'паяльник', 'тиски', 'сверл', 'бур', 'абразив']],
        ['misc', 'Прочее', '📦', []]
    ];
    // Старые слаги (закладки, ?category=… в URL, внешние ссылки) → новые разделы.
    var SLUG_ALIAS = {
        devices: 'electric_tools', electric: 'electric_tools', fasteners: 'electric_tools', tools: 'electric_tools',
        pipes: 'engineering', valves: 'engineering',
        boilers: 'heating', pumps: 'heating', radiators: 'heating',
        towel: 'bathroom', bathroom: 'bathroom', ventilation: 'ventilation',
        heating: 'heating', engineering: 'engineering', electric_tools: 'electric_tools', misc: 'misc'
    };

    // Второй уровень фильтрации: категория → [ [название подкатегории, [маски], имя фото], ... ].
    // Первое совпадение по подстроке в названии товара побеждает.
    // Третий элемент — имя фото: images/products/<имя>.jpg (файлы существуют, products.js не трогаем).
    var SUBCATS = {
        bathroom: [
            ['Ванны акриловые', ['акрил'], 'bath-acrylic'],
            ['Ванны стальные и чугунные', ['ванна сталь', 'чугун'], 'bath-steel'],
            ['Душевые уголки и поддоны', ['душевой уголок', 'поддон', 'огражден'], 'shower'],
            ['Унитазы и инсталляции', ['унитаз', 'инсталл', 'писсуар', 'сиденье'], 'toilet'],
            ['Смесители', ['смесител', 'излив'], 'faucet'],
            ['Душевые системы и лейки', ['лейка', 'душ'], 'shower'],
            ['Умывальники и мебель', ['умывальн', 'раковин', 'тумба', 'зеркал'], 'sink'],
            ['Сифоны, трапы и прокладки', ['сифон', 'трап', 'прокладк', 'гофра', 'манжет'], 'siphon'],
            ['Полотенцесушители', ['полотенцесуш', 'тда', 'тэн', 'м-обр', 'фокстрот', 'держател', 'муфта для п/суш', 'крепление'], 'towel-rail']
        ],
        ventilation: [
            ['Вентиляторы', ['вентилятор'], 'vent-fan'],
            ['Каналы и воздуховоды', ['канал', 'воздуховод', 'колено', 'плоск'], 'vent-duct'],
            ['Решётки, анемостаты и дверцы', ['решетк', 'решётк', 'анемостат', 'дверца', 'люк'], 'vent-duct']
        ],
        heating: [
            ['Котлы и водонагреватели', ['котл', 'котёл', 'водонагреват', 'бойлер', 'thermex', 'ariston', 'edisson'], 'boiler'],
            ['Насосы и насосные станции', ['насос', 'цирк', 'станц', 'гидроаккумулятор', 'бак', 'реле', 'shinhoo', 'unipump', 'grundfos'], 'pump'],
            ['Погружные и дренажные', ['погруж', 'дренаж', 'джилекс', 'jemix'], 'pump'],
            ['Радиаторы биметаллические', ['биметал', 'bimetta', 'biliner'], 'radiator-bimetal'],
            ['Радиаторы стальные', ['радиатор стал', 'purmo', 'heaton', 'лидея', 'k-profil'], 'radiator-steel'],
            ['Тёплый пол и греющий кабель', ['мат', 'греющ', 'терморегулятор', 'тёпл', 'тепл'], 'warm-floor'],
            ['Комплектующие отопления', ['термоголов', 'кронштейн', 'теплоносител', 'воздухоотвод', 'конвектор', 'коллектор', 'секци', 'батаре', 'регистр'], 'valve']
        ],
        engineering: [
            ['Трубы полипропиленовые', ['труба pp', 'ppr', 'pn20', 'pn25', 'faser', 'stabi'], 'pipe-ppr'],
            ['Трубы металлопластиковые и PEX', ['м/п', 'pex', 'henco'], 'pipe-pex'],
            ['Канализация', ['канал', 'синикон', 'ostendorf'], 'pipe-sewer'],
            ['Уголки и тройники', ['угол', 'тройник', 'крестовин'], 'fitting'],
            ['Муфты, ниппели и сгоны', ['муфт', 'ниппел', 'сгон', 'футорк', 'американк', 'переход', 'заглуш', 'штуцер', 'адаптер', 'вставк'], 'fitting'],
            ['Краны шаровые', ['кран'], 'valve'],
            ['Клапаны и редукторы', ['клапан', 'редуктор', 'обратн', 'задвиж'], 'valve'],
            ['Фильтры и картриджи', ['фильтр', 'картридж', 'манометр', 'счетчик', 'счётчик', 'предохранител'], 'filter'],
            ['Подводки и шланги', ['подводк', 'шланг'], 'hose'],
            ['Изоляция и хомуты', ['energoflex', 'хомут', 'гильз', 'бурт'], 'fastener']
        ],
        electric_tools: [
            ['Розетки и выключатели', ['розетк', 'выключател', 'подрозетник'], 'electric'],
            ['Кабели, провода и клеммы', ['кабел', 'провод', 'wago', 'клемм', 'этюд', 'удлинител', 'штекер', 'автомат', 'скоб'], 'electric'],
            ['Освещение и лампы', ['светильник', 'ламп', 'отражател'], 'electric'],
            ['Дюбели и саморезы', ['дюбель', 'саморез', 'шуруп'], 'fastener'],
            ['Болты, гайки и шайбы', ['болт', 'гайк', 'шайб', 'шпильк', 'заклепк', 'кольц'], 'fastener'],
            ['Стяжки, гвозди и прокладки', ['стяжк', 'гвозд', 'прокладк'], 'fastener'],
            ['Ключи и тиски', ['ключ', 'тиски'], 'tool'],
            ['Сверление и бурение', ['сверл', 'бур'], 'tool'],
            ['Сварка и пайка', ['сварочн', 'паяльник'], 'tool'],
            ['Абразивы и расходники', ['абразив'], 'tool']
        ]
    };

    // Подкатегория товара по названию (product.title / product.name).
    function resolveSubcat(cat, title) {
        var defs = SUBCATS[cat];
        if (!defs) return null;
        var hay = String(title || '').toLowerCase();
        for (var i = 0; i < defs.length; i++) {
            var stems = defs[i][1];
            for (var j = 0; j < stems.length; j++) {
                if (hay.indexOf(stems[j]) !== -1) return defs[i][0];
            }
        }
        return null;
    }

    function resolveCat(title) {
        var words = String(title || '').toLowerCase().split(/[^a-zа-яё0-9]+/).filter(Boolean);
        for (var i = 0; i < CAT_ORDER.length; i++) {
            var stems = CAT_ORDER[i][3];
            for (var j = 0; j < words.length; j++) {
                for (var k = 0; k < stems.length; k++) {
                    if (words[j].indexOf(stems[k]) === 0) return CAT_ORDER[i][0];
                }
            }
        }
        return 'misc';
    }

    function esc(s) {
        return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
        });
    }

    function plural(n, one, few, many) {
        var m10 = n % 10, m100 = n % 100;
        if (m10 === 1 && m100 !== 11) return one;
        if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return few;
        return many;
    }

    function stockNum(p) { var n = parseInt(p && p.stock, 10); return isNaN(n) ? 0 : n; }
    function fmtPrice(n) { return Number(n || 0).toLocaleString('ru') + ' ₽'; }
    function getFavList() { try { return JSON.parse(localStorage.getItem(FAV_KEY)) || []; } catch (e) { return []; } }

    // Единый обогащённый список: ключ, товар, категория
    var ALL = Object.keys(DB).map(function (key) {
        var cat = resolveCat(DB[key].title);
        return { key: key, p: DB[key], cat: cat, sub: resolveSubcat(cat, DB[key].title) };
    });

    var state = { cat: 'all', subcat: null, search: '', sort: 'default', stockOnly: false, shown: PAGE_SIZE };
    var grid = null, chipsEl = null, subchipsEl = null, infoEl = null, moreWrap = null, searchInput = null;

    function readUrl() {
        try {
            var params = new URLSearchParams(window.location.search);
            var cat = params.get('category');
            if (cat) {
                cat = SLUG_ALIAS[cat] || cat;
                if (CAT_ORDER.some(function (c) { return c[0] === cat; })) state.cat = cat;
            }
            state.search = (params.get('search') || '').trim();
        } catch (e) { /* старый браузер — просто без URL-параметров */ }
    }

    // Совпадение товара с текущим поиском + «Только в наличии» (без учёта выбранной категории).
    function matchesQuery(it) {
        if (state.stockOnly && stockNum(it.p) <= 0) return false;
        var q = state.search.toLowerCase();
        if (q) {
            var hay = (it.p.title + ' ' + (it.p.brand || '') + ' ' + (it.p.sku || '')).toLowerCase();
            if (hay.indexOf(q) === -1) return false;
        }
        return true;
    }

    function getFiltered() {
        var list = ALL.filter(function (it) {
            if (state.cat !== 'all' && it.cat !== state.cat) return false;
            if (state.subcat && it.sub !== state.subcat) return false;
            return matchesQuery(it);
        });
        var s = state.sort;
        if (s === 'price-asc') list.sort(function (a, b) { return (a.p.price || 0) - (b.p.price || 0); });
        else if (s === 'price-desc') list.sort(function (a, b) { return (b.p.price || 0) - (a.p.price || 0); });
        else if (s === 'name') list.sort(function (a, b) { return String(a.p.title).localeCompare(String(b.p.title), 'ru'); });
        else if (s === 'stock') list.sort(function (a, b) { return stockNum(b.p) - stockNum(a.p); });
        return list;
    }

    function catTitle(slug) {
        if (slug === 'all') return 'Все товары';
        for (var i = 0; i < CAT_ORDER.length; i++) if (CAT_ORDER[i][0] === slug) return CAT_ORDER[i][1];
        return slug;
    }

    function cardHtml(it) {
        var p = it.p, key = it.key;
        var stock = stockNum(p);
        var brand = String(p.brand || '').trim();
        var meta = [];
        if (brand) meta.push(esc(brand));
        if (p.sku) meta.push('Арт. ' + esc(p.sku));
        if (p.unit) meta.push(esc(p.unit));
        var isFav = getFavList().indexOf(key) !== -1;
        var badge = stock > 0
            ? '<span class="stock-badge stock-badge--in">В наличии: ' + stock + (p.unit ? ' ' + esc(p.unit) : '') + '</span>'
            : '<span class="stock-badge stock-badge--out">Под заказ</span>';
        var imgSrc = window.getProductImage ? window.getProductImage(p) : '';
        var imgHtml = imgSrc ? '<img src="' + imgSrc + '" alt="' + esc(p.title).replace(/"/g, '&quot;') + '" loading="lazy">' : esc(p.img || '📦');
        return '<a class="product-card" data-key="' + esc(key) + '" href="product.html?id=' + encodeURIComponent(key) + '">'
            + '<div class="product-card__image">' + imgHtml + '</div>'
            + '<div class="product-card__brand">' + (brand ? esc(brand) : 'Сантехника и вентиляция') + '</div>'
            + '<h3 class="product-card__title">' + esc(p.title) + '</h3>'
            + '<p class="product-card__desc">' + meta.join(' • ') + '</p>'
            + '<div class="product-card__footer">'
            + '<span class="product-card__price">' + fmtPrice(p.price) + '</span>'
            + badge
            + '<button class="btn btn--cart btn--sm" type="button">В корзину</button>'
            + '</div>'
            + '<button class="fav-heart-btn' + (isFav ? ' active' : '') + '" type="button" data-id="' + esc(key) + '" title="' + (isFav ? 'Убрать из избранного' : 'В избранное') + '">' + (isFav ? '♥' : '♡') + '</button>'
            + '</a>';
    }

    function renderChips() {
        // Счётчики учитывают текущий поиск и «Только в наличии» (но не выбранную категорию).
        var counts = {};
        var total = 0;
        ALL.forEach(function (it) {
            if (!matchesQuery(it)) return;
            counts[it.cat] = (counts[it.cat] || 0) + 1;
            total++;
        });
        var html = '<button class="chip' + (state.cat === 'all' ? ' active' : '') + '" type="button" data-cat="all">🗂️ Все товары <span class="chip__count">' + total + '</span></button>';
        CAT_ORDER.forEach(function (c) {
            var n = counts[c[0]] || 0;
            // Категории с 0 товаров по текущему фильтру не скрываем, а приглушаем.
            var dim = n === 0 ? ' chip--dim' : '';
            html += '<button class="chip' + (state.cat === c[0] ? ' active' : '') + dim + '" type="button" data-cat="' + c[0] + '"' + (n === 0 ? ' style="opacity:0.45"' : '') + '>' + c[2] + ' ' + esc(c[1]) + ' <span class="chip__count">' + n + '</span></button>';
        });
        chipsEl.innerHTML = html;
        // Синхронизировать счётчики в выпадающем меню «Каталог товаров» со счётчиками чипов.
        if (window.updateMenuCounts) window.updateMenuCounts(counts);
    }

    // Второй уровень фильтрации: витрина крупных квадратных плиток с фото.
    // Скрывается при категории «Все товары», при текстовом поиске и если
    // не осталось ни одной подкатегории с товарами. Плитки с n === 0 пропускаются.
    function renderSubchips() {
        if (!subchipsEl) return;
        var defs = state.cat !== 'all' ? SUBCATS[state.cat] : null;
        if (!defs || state.search) { subchipsEl.innerHTML = ''; subchipsEl.style.display = 'none'; return; }
        var counts = {};
        ALL.forEach(function (it) {
            if (it.cat !== state.cat) return;
            if (!matchesQuery(it)) return;
            if (it.sub) counts[it.sub] = (counts[it.sub] || 0) + 1;
        });
        var html = '';
        defs.forEach(function (d) {
            var n = counts[d[0]] || 0;
            if (n <= 0) return;
            html += '<button type="button" class="subcat-tile' + (state.subcat === d[0] ? ' active' : '') + '" data-sub="' + esc(d[0]) + '">'
                + '<div class="subcat-tile__img"><img src="images/products/' + esc(d[2]) + '.jpg" alt="' + esc(d[0]) + '" loading="lazy"></div>'
                + '<div class="subcat-tile__title">' + esc(d[0]) + '</div>'
                + '<span class="subcat-tile__count">' + n + '</span>'
                + '</button>';
        });
        subchipsEl.innerHTML = html;
        subchipsEl.style.display = html ? '' : 'none';
    }

    function renderGrid() {
        var list = getFiltered();
        var slice = list.slice(0, state.shown);
        grid.innerHTML = slice.map(cardHtml).join('');

        var n = list.length;
        var searchNote = state.search ? ' по запросу «' + esc(state.search) + '»' : '';
        var catNote = state.cat !== 'all' ? ' в разделе «' + esc(catTitle(state.cat)) + '»' : '';
        infoEl.innerHTML = 'Найдено: <b>' + n + '</b> ' + plural(n, 'товар', 'товара', 'товаров') + searchNote + catNote;

        var rest = n - slice.length;
        if (rest > 0) {
            moreWrap.innerHTML = '<button class="btn btn--more" type="button">Показать ещё (осталось ' + rest + ')</button>';
            moreWrap.style.display = '';
        } else {
            moreWrap.innerHTML = '';
            moreWrap.style.display = 'none';
        }

        var subtitle = document.getElementById('pageSubtitle');
        if (subtitle) subtitle.textContent = 'Найдено ' + n + ' ' + plural(n, 'товар', 'товара', 'товаров') + (state.cat !== 'all' ? ' — ' + catTitle(state.cat) : '');

        var empty = document.getElementById('catalogEmpty');
        if (empty) empty.style.display = n === 0 ? '' : 'none';
    }

    function setCategory(cat) {
        cat = SLUG_ALIAS[cat] || cat;
        if (cat !== 'all' && !CAT_ORDER.some(function (c) { return c[0] === cat; })) cat = 'all';
        state.cat = cat;
        state.subcat = null;
        state.shown = PAGE_SIZE;
        renderChips();
        renderSubchips();
        renderGrid();
        if (grid) grid.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    // Публичный API: навигационное меню вызывает filterCategory('<slug>')
    window.filterCategory = setCategory;
    window.showAllCategories = function () { setCategory('all'); };
    window.catalogSearch = function (input) {
        state.search = String(input == null ? '' : input).trim();
        state.shown = PAGE_SIZE;
        renderChips();
        renderSubchips();
        renderGrid();
    };

    function init() {
        grid = document.getElementById('catalogGrid');
        if (!grid) return; // скрипт подключён не на странице каталога — ничего не делаем
        chipsEl = document.getElementById('catalogChips');
        subchipsEl = document.getElementById('catalogSubchips');
        infoEl = document.getElementById('catalogInfo');
        moreWrap = document.getElementById('catalogMore');
        searchInput = document.getElementById('catalogSearch');
        var sortSel = document.getElementById('catalogSort');
        var stockCb = document.getElementById('catalogStockOnly');

        readUrl();
        if (searchInput) searchInput.value = state.search;
        if (sortSel) sortSel.value = state.sort;

        renderChips();
        renderSubchips();
        renderGrid();

        // Чипы категорий (делегирование)
        chipsEl.addEventListener('click', function (e) {
            var chip = e.target.closest('.chip');
            if (chip) setCategory(chip.getAttribute('data-cat'));
        });

        // Плитки подкатегорий (делегирование): повторный клик снимает фильтр
        if (subchipsEl) {
            subchipsEl.addEventListener('click', function (e) {
                var tile = e.target.closest('.subcat-tile');
                if (!tile) return;
                var sub = tile.getAttribute('data-sub');
                state.subcat = state.subcat === sub ? null : sub;
                state.shown = PAGE_SIZE;
                renderSubchips();
                renderGrid();
            });
        }

        // Живой поиск с задержкой
        if (searchInput) {
            var t = null;
            searchInput.addEventListener('input', function () {
                clearTimeout(t);
                t = setTimeout(function () { window.catalogSearch(searchInput.value); }, 250);
            });
        }

        // Сортировка
        if (sortSel) {
            sortSel.addEventListener('change', function () {
                state.sort = sortSel.value;
                state.shown = PAGE_SIZE;
                renderGrid();
            });
        }

        // Только в наличии
        if (stockCb) {
            stockCb.addEventListener('change', function () {
                state.stockOnly = stockCb.checked;
                state.shown = PAGE_SIZE;
                renderChips();
                renderSubchips();
                renderGrid();
            });
        }

        // «Показать ещё»
        if (moreWrap) {
            moreWrap.addEventListener('click', function (e) {
                if (!e.target.closest('.btn--more')) return;
                var y = window.pageYOffset;
                state.shown += PAGE_SIZE;
                renderGrid();
                window.scrollTo(0, y);
            });
        }

        // Клик по карточке: сердечко / «В корзину» (делегирование)
        grid.addEventListener('click', function (e) {
            var heart = e.target.closest('.fav-heart-btn');
            if (heart) {
                e.preventDefault();
                e.stopPropagation();
                if (window.toggleFav) window.toggleFav(heart.getAttribute('data-id'));
                return;
            }
            var cartBtn = e.target.closest('.btn--cart');
            if (cartBtn) {
                e.preventDefault();
                e.stopPropagation();
                var card = cartBtn.closest('.product-card');
                if (card && window.addToCart) window.addToCart(card.getAttribute('data-key'), 1);
            }
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();