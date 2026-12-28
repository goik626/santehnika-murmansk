/* catalog.js — каталог, рендеримый из window.PRODUCTS_DB (js/products.js).
   Не редактировать products.js вручную: он генерируется build_products*.ps1. */
(function () {
    'use strict';

    var DB = window.PRODUCTS_DB || {};
    var FAV_KEY = 'santehnika_fav';
    var PAGE_SIZE = 48;

    // Единый источник истины о категориях — js/catalog-tree.js (window.CATALOG_TREE,
    // генерируется build_catalog_tree.py из 1C-прайса). CAT_ORDER, SUBCATS и привязка
    // товара к категории выводятся из дерева: sku_map даёт «sku → {cat: слаг, subcat: имя}».
    var TREE = window.CATALOG_TREE || null;
    var SKU2ENTRY = (TREE && TREE.sku_map) || {};

    // [слаг, «человеческое» название, иконка] — порядок чипов = порядок категорий в дереве.
    var CAT_ORDER = TREE
        ? TREE.categories.map(function (c) { return [c.slug, c.name, c.icon || '📦']; })
        : [['other', 'Прочее', '📦']];

    // Обложки плиток корневых групп: первое превью из подкатегорий категории
    // (в самом дереве у категорий уровня 1 поля preview нет).
    var CAT_IMG = {};
    (function () {
        if (!TREE) return;
        TREE.categories.forEach(function (c) {
            var src = '';
            (c.subcategories || []).forEach(function (s) { if (!src && s.preview) src = s.preview; });
            CAT_IMG[c.slug] = src;
        });
    })();

    // Старые слаги (закладки, ?category=… в URL, внешние ссылки) → слаги дерева.
    // Целевые значения — корневые слаги sanriks_tree.json (см. build_catalog_tree.py).
    var SLUG_ALIAS = {
        // Инструменты и расходные материалы
        devices: 'instrumenty_i_raskhodnye_materialy',
        electric: 'instrumenty_i_raskhodnye_materialy',
        elec: 'instrumenty_i_raskhodnye_materialy',
        electric_tools: 'instrumenty_i_raskhodnye_materialy',
        tools: 'instrumenty_i_raskhodnye_materialy',
        tool: 'instrumenty_i_raskhodnye_materialy',
        fasteners: 'instrumenty_i_raskhodnye_materialy',
        fast: 'instrumenty_i_raskhodnye_materialy',
        // Инженерная сантехника (трубы, арматура, вентиляция)
        pipes: 'inzhenernaya_santekhnika',
        ppr: 'inzhenernaya_santekhnika',
        valves: 'inzhenernaya_santekhnika',
        val: 'inzhenernaya_santekhnika',
        engineering: 'inzhenernaya_santekhnika',
        ventilation: 'inzhenernaya_santekhnika',
        vent: 'inzhenernaya_santekhnika',
        // Отопление и насосное оборудование
        boilers: 'otopitelnoe_i_nasosnoe_oborudovanie',
        boil: 'otopitelnoe_i_nasosnoe_oborudovanie',
        heating: 'otopitelnoe_i_nasosnoe_oborudovanie',
        radiators: 'otopitelnoe_i_nasosnoe_oborudovanie',
        rad: 'otopitelnoe_i_nasosnoe_oborudovanie',
        pumps: 'otopitelnoe_i_nasosnoe_oborudovanie',
        pump: 'otopitelnoe_i_nasosnoe_oborudovanie',
        // Бытовая сантехника (смесители, ванна)
        towel: 'bytovaya_santekhnika',
        bathroom: 'bytovaya_santekhnika',
        faucet: 'bytovaya_santekhnika',
        fauc: 'bytovaya_santekhnika',
        // Прочее
        misc: 'tovary_dlya_doma_i_sada',
        other: 'tovary_dlya_doma_i_sada'
    };

    // Подкатегории категории → список троек [«Человеческое название», основание слова, фото].
    // Источник данных — дерево: CATALOG_TREE.categories[].subcategories[] ({name, count, preview}).
    // Третий элемент — полный путь к превью (images/products/item_xxx.jpg или '' — тогда
    // плитка рисуется без картинки).
    var SUBCATS = {};
    (function () {
        if (!TREE) return;
        TREE.categories.forEach(function (c) {
            SUBCATS[c.slug] = (c.subcategories || []).map(function (s) {
                return [s.name, [], s.preview || ''];
            });
        });
    })();

    // resolveSubcat/resolveCat больше не нужны: категория и подкатегория товара
    // приходят прямо из дерева через sku_map (см. построение ALL ниже).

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

    // Единый обогащённый список: ключ, товар, категория, подкатегория — всё из дерева
    // по sku (ключи sku_map — «3002», ключи PRODUCTS_DB — «p_3002», поэтому срезаем префикс).
    var ALL = Object.keys(DB).map(function (key) {
        var skuKey = String(DB[key].sku != null ? DB[key].sku : key).replace(/^p_/, '');
        var entry = SKU2ENTRY[skuKey];
        return { key: key, p: DB[key], cat: entry ? entry.cat : 'other', sub: entry ? entry.subcat : null, subsub: entry ? (entry.subsubcat || null) : null };
    });

    // Третий уровень: для каждой подкатегории — список её подподкатегорий.
    // Ключ — «слаг категории \0 имя подкатегории» (имена подкатегорий могут
    // повторяться в разных группах, поэтому ключ троичный).
    var SUBSUB = {};
    (function () {
        if (!TREE) return;
        TREE.categories.forEach(function (c) {
            (c.subcategories || []).forEach(function (s) {
                if (s.subsubcategories && s.subsubcategories.length) {
                    SUBSUB[c.slug + '\u0000' + s.name] = s.subsubcategories.map(function (x) { return { name: x.name, preview: x.preview || null }; });
                }
            });
        });
    })();

    var state = { cat: 'all', subcat: null, subsubcat: null, search: '', sort: 'default', stockOnly: false, shown: PAGE_SIZE, groupSizes: true };
    var grid = null, chipsEl = null, subchipsEl = null, subsubchipsEl = null, infoEl = null, moreWrap = null, searchInput = null;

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
            if (state.subsubcat && it.subsub !== state.subsubcat) return false;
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

    // ===== Группировка размеров в карточку серии (этап 2) =====
    // Нормализация названия: отбрасываем токены размеров/диаметров, чтобы
    // «Труба ПНД d.50*500», «Труба ПНД d.110*50» и т.п. дали общий базовый ключ.
    function baseName(title) {
        var s = String(title == null ? '' : title);
        // d.50*500, Ду50*500 — полный токен с парным размером
        s = s.replace(/[дdуy]\.?\s*\d+(?:[.,]\d+)?\s*[хx*×]\s*\d+(?:[.,]\d+)?/gi, ' ');
        // дроби: 1/2", 3/4", 1/2
        s = s.replace(/\b\d+\s*\/\s*\d+\s*(?:"|″|”)?/g, ' ');
        // 25мм / 25 mm
        s = s.replace(/\b\d+(?:[.,]\d+)?\s*(?:мм|mm)\b/gi, ' ');
        // 110*50, 20х2,8
        s = s.replace(/\b\d+\s*[хx*×]\s*\d+(?:[.,]\d+)?/g, ' ');
        // одиночный дюйм: 1" / 2"
        s = s.replace(/\b\d+\s*(?:"|″|”)(?=\s|$)/g, ' ');
        // одиночное «d50» / «Ду50» без парного числа
        s = s.replace(/[дdуy]\.?\s*\d+(?![хx*×0-9])/gi, ' ');
        // остаётся только текст: схлопываем пробелы и висячую пунктуацию
        s = s.replace(/\s+/g, ' ').replace(/^[\s,;:–\-—]+|[\s,;:–\-—]+$/g, '').trim();
        return s;
    }

    // Метка размера для чипа: хвост названия после базовой части.
    function sizeLabel(title, base) {
        var t = String(title == null ? '' : title).trim();
        var b = String(base == null ? '' : base).trim();
        if (!b) return t;
        var re = new RegExp('^\\s*' + b.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '[\\s,;:–\\-]*', 'i');
        var rest = t.replace(re, '').trim();
        return rest || t;
    }

    // Превращает отфильтрованный список товаров в «юниты» отрисовки:
    // одиночная карточка либо серия из ≥2 размеров внутри одной (кат, подкат).
    function buildUnits(list) {
        if (!state.groupSizes) return list.map(function (it) { return { type: 'single', item: it }; });
        var buckets = {}, order = [];
        list.forEach(function (it) {
            var b = baseName(it.p.title);
            if (!b) { order.push({ type: 'single', item: it }); return; }
            var bk = (it.cat || '') + '\u0000' + (it.sub || '') + '\u0000' + b.toLowerCase().replace(/\s+/g, ' ');
            if (!buckets[bk]) { buckets[bk] = { type: 'series', items: [], base: b }; order.push(buckets[bk]); }
            buckets[bk].items.push(it);
        });
        // Группируем только если в «серии» реально ≥2 варианта.
        return order.map(function (u) {
            if (u.type === 'series' && u.items.length < 2) return { type: 'single', item: u.items[0] };
            return u;
        });
    }

    // Карточка серии: фото варианта по умолчанию, цена «от min ₽», чипы размеров.
    function seriesCardHtml(u) {
        var items = u.items.slice().sort(function (a, b) { return (a.p.price || 0) - (b.p.price || 0); });
        var first = items[0], p0 = first.p;
        var brand = String(p0.brand || '').trim();
        var minPrice = 0;
        for (var i = 0; i < items.length; i++) {
            var pr = items[i].p.price || 0;
            if (pr > 0 && (minPrice === 0 || pr < minPrice)) minPrice = pr;
        }
        var priceText = minPrice > 0 ? 'от ' + fmtPrice(minPrice) : 'Цена по запросу';
        var isFav = getFavList().indexOf(first.key) !== -1;
        var imgSrc = window.getProductImage ? window.getProductImage(p0) : '';
        var imgHtml = imgSrc ? '<img src="' + esc(imgSrc) + '" alt="' + esc(p0.title) + '" loading="lazy">' : esc(p0.img || '📦');
        var stock = stockNum(p0);
        var meta = [];
        if (brand) meta.push(esc(brand));
        if (p0.sku) meta.push('Арт. ' + esc(p0.sku));
        if (p0.unit) meta.push(esc(p0.unit));
        var chipsHtml = items.map(function (it) {
            var p = it.p;
            var lab = sizeLabel(p.title, u.base);
            return '<button type="button" class="size-chip" data-key="' + esc(it.key)
                + '" data-title="' + esc(p.title) + '" data-price="' + (p.price || 0)
                + '" data-sku="' + esc(p.sku || '') + '" data-unit="' + esc(p.unit || '')
                + '" data-brand="' + esc(p.brand || '') + '" data-stock="' + stockNum(p)
                + '" title="' + esc(p.title) + '">' + esc(lab) + '</button>';
        }).join('');
        return '<a class="product-card product-card--series" data-key="' + esc(first.key) + '" href="product.html?id=' + encodeURIComponent(first.key) + '">'
            + '<div class="product-card__image">' + imgHtml + '</div>'
            + '<div class="product-card__brand">' + (brand ? esc(brand) : 'Сантехника и вентиляция') + '</div>'
            + '<h3 class="product-card__title">' + esc(u.base) + ' <span class="product-card__series-note">' + plural(items.length, 'размер', 'размера', 'размеров') + '</span></h3>'
            + '<p class="product-card__desc">' + meta.join(' • ') + '</p>'
            + '<div class="size-chips">' + chipsHtml + '</div>'
            + '<div class="product-card__footer">'
            + '<span class="product-card__price">' + priceText + '</span>'
            + '<span class="stock-badge ' + (stock > 0 ? 'stock-badge--in' : 'stock-badge--out') + '">' + (stock > 0 ? 'В наличии: ' + stock : 'Под заказ') + '</span>'
            + '<button class="btn btn--cart btn--sm" type="button">В корзину</button>'
            + '</div>'
            + '<button class="fav-heart-btn' + (isFav ? ' active' : '') + '" type="button" data-id="' + esc(first.key) + '" title="' + (isFav ? 'Убрать из избранного' : 'В избранное') + '">' + (isFav ? '♥' : '♡') + '</button>'
            + '</a>';
    }

    // Хлебные крошки в стиле проводника Windows: многоуровневая кликабельная цепочка
    // «Главная › Каталог › Группа › Подгруппа › Подподгруппа». Каждый уровень,
    // кроме текущего, — ссылка: клик возвращает пользователя на этот уровень
    // (обработчики data-crumb — в init()). Текущий уровень выделен полужирным.
    function renderBreadcrumbs() {
        var el = document.getElementById('breadcrumbs');
        if (!el) return;
        var parts = ['<a href="index.html">Главная</a>'];
        if (state.cat === 'all') {
            parts.push('<span class="breadcrumbs__current">Каталог</span>');
        } else {
            // «Каталог» — кликабельный корень цепочки (сброс на уровень групп).
            parts.push('<a href="#" data-crumb="reset" title="Вернуться в каталог">Каталог</a>');
            var catName = catTitle(state.cat);
            if (state.subcat) parts.push('<a href="#" data-crumb="cat" title="Сбросить подкатегорию">' + esc(catName) + '</a>');
            else parts.push('<span class="breadcrumbs__current">' + esc(catName) + '</span>');
            if (state.subsubcat) {
                parts.push('<a href="#" data-crumb="subsub" title="Сбросить подподкатегорию">' + esc(state.subcat) + '</a>');
                parts.push('<span class="breadcrumbs__current">' + esc(state.subsubcat) + '</span>');
            } else if (state.subcat) {
                parts.push('<span class="breadcrumbs__current">' + esc(state.subcat) + '</span>');
            }
        }
        el.innerHTML = parts.join('<span class="breadcrumbs__sep">›</span>');
    }

    function renderChips() {
        // Счётчики учитывают текущий поиск и «Только в наличии» (но не выбранную категорию).
        var counts = {};
        ALL.forEach(function (it) {
            if (!matchesQuery(it)) return;
            counts[it.cat] = (counts[it.cat] || 0) + 1;
        });
        // Плитки корневых групп показываем только на уровне «все категории, без поиска»
        // (аналогично витрине подкатегорий: при выборе группы они скрываются,
        // навигация назад — через хлебные крошки).
        var showTiles = state.cat === 'all' && !state.search;
        if (chipsEl) {
            chipsEl.style.display = showTiles ? 'grid' : 'none';
            if (!showTiles) {
                chipsEl.innerHTML = '';
            } else {
                var html = '';
                CAT_ORDER.forEach(function (c) {
                    var n = counts[c[0]] || 0;
                    var img = CAT_IMG[c[0]];
                    // Категории с 0 товаров по текущему фильтру не скрываем, а приглушаем.
                    html += '<button type="button" class="subcat-tile main-tile' + (n === 0 ? ' subsub-tile--dim' : '') + '" data-cat="' + esc(c[0]) + '">'
                        + '<div class="subcat-tile__img">' + (img ? '<img src="' + esc(img) + '" alt="' + esc(c[1]) + '" loading="lazy">' : '<span class="main-tile__icon">' + c[2] + '</span>') + '</div>'
                        + '<div class="subcat-tile__title">' + c[2] + ' ' + esc(c[1]) + '</div>'
                        + '<span class="subcat-tile__count">' + n + '</span>'
                        + '</button>';
                });
                chipsEl.innerHTML = html;
            }
        }
        // Синхронизировать счётчики в выпадающем меню «Каталог товаров» со счётчиками плиток.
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
                + '<div class="subcat-tile__img">' + (d[2] ? '<img src="' + esc(d[2]) + '" alt="' + esc(d[0]) + '" loading="lazy">' : '') + '</div>'
                + '<div class="subcat-tile__title">' + esc(d[0]) + '</div>'
                + '<span class="subcat-tile__count">' + n + '</span>'
                + '</button>';
        });
        subchipsEl.innerHTML = html;
        subchipsEl.style.display = html ? '' : 'none';
    }

    // Третий уровень: витрина квадратных плиток (фото + название + счётчик).
    // Показывается вместо витрины уровня 2, когда выбрана подкатегория и у неё
    // есть уровень 3 в дереве (subs[].subsubcategories). Первая плитка-кнопка —
    // возврат к подкатегориям. Счётчики учитывают поиск/наличие.
    function renderSubsubchips() {
        if (!subsubchipsEl) return;
        var defs = state.subcat ? SUBSUB[state.cat + '\u0000' + state.subcat] : null;
        if (!defs) { subsubchipsEl.innerHTML = ''; subsubchipsEl.style.display = 'none'; return; }
        var counts = {};
        ALL.forEach(function (it) {
            if (it.cat !== state.cat || it.sub !== state.subcat) return;
            if (!matchesQuery(it)) return;
            if (it.subsub) counts[it.subsub] = (counts[it.subsub] || 0) + 1;
        });
        var html = '<button type="button" class="subsub-back-btn">&larr; Назад в «' + esc(state.subcat) + '»</button>';
        defs.forEach(function (d) {
            var n = counts[d.name] || 0;
            html += '<button type="button" class="subcat-tile subsub-tile' + (state.subsubcat === d.name ? ' active' : '') + (n === 0 ? ' subsub-tile--dim' : '') + '" data-subsub="' + esc(d.name) + '">'
                + '<div class="subcat-tile__img">' + (d.preview ? '<img src="' + esc(d.preview) + '" alt="' + esc(d.name) + '" loading="lazy">' : '') + '</div>'
                + '<div class="subcat-tile__title">' + esc(d.name) + '</div>'
                + '<span class="subcat-tile__count">' + n + '</span>'
                + '</button>';
        });
        subsubchipsEl.innerHTML = html;
        subsubchipsEl.style.display = '';
        if (subchipsEl) subchipsEl.style.display = 'none';
    }

    function renderGrid() {
        var list = getFiltered();
        var units = buildUnits(list);
        var slice = units.slice(0, state.shown);
        grid.innerHTML = slice.map(function (u) { return u.type === 'series' ? seriesCardHtml(u) : cardHtml(u.item); }).join('');

        var n = list.length;
        var searchNote = state.search ? ' по запросу «' + esc(state.search) + '»' : '';
        var catNote = state.cat !== 'all' ? ' в разделе «' + esc(catTitle(state.cat)) + '»' : '';
        var groupNote = '';
        if (units.length < list.length) {
            var sc = 0;
            units.forEach(function (u) { if (u.type === 'series') sc++; });
            if (sc > 0) groupNote = ' · карточек серий: ' + sc;
        }
        infoEl.innerHTML = 'Найдено: <b>' + n + '</b> ' + plural(n, 'товар', 'товара', 'товаров') + searchNote + catNote + groupNote;
        renderBreadcrumbs();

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
        state.subsubcat = null;
        state.shown = PAGE_SIZE;
        renderChips();
        renderSubchips();
        renderSubsubchips();
        renderGrid();
        var subVisible = !!(subchipsEl && subchipsEl.style.display !== 'none' && subchipsEl.innerHTML);
        var target = (cat !== 'all' && subVisible)
            ? (document.getElementById('catalogSubNav') || subchipsEl)
            : (document.querySelector('.catalog-section') || chipsEl || grid);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // Публичный API: навигационное меню вызывает filterCategory('<slug>')
    window.filterCategory = setCategory;
    window.showAllCategories = function () { setCategory('all'); };
    window.catalogSearch = function (input) {
        state.search = String(input == null ? '' : input).trim();
        state.shown = PAGE_SIZE;
        renderChips();
        renderSubchips();
        renderSubsubchips();
        renderGrid();
    };

    function init() {
        grid = document.getElementById('catalogGrid');
        if (!grid) return; // скрипт подключён не на странице каталога — ничего не делаем
        chipsEl = document.getElementById('catalogChips');
        subchipsEl = document.getElementById('catalogSubchips');
        subsubchipsEl = document.getElementById('catalogSubsubchips');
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
        renderSubsubchips();
        renderGrid();

        // Чипы категорий (делегирование)
        chipsEl.addEventListener('click', function (e) {
            var chip = e.target.closest('[data-cat]');
            if (chip) setCategory(chip.getAttribute('data-cat'));
        });

        // Плитки подкатегорий (делегирование): повторный клик снимает фильтр
        if (subchipsEl) {
            subchipsEl.addEventListener('click', function (e) {
                var tile = e.target.closest('.subcat-tile');
                if (!tile) return;
                var sub = tile.getAttribute('data-sub');
                state.subcat = state.subcat === sub ? null : sub;
                state.subsubcat = null;
                state.shown = PAGE_SIZE;
                renderSubchips();
                renderSubsubchips();
                renderGrid();
                // Уровень 2: НЕ улетать вниз к сетке товаров и НЕ прыгать к подподгруппам.
                // Если у подгруппы открылись плитки Подподгрупп (Уровень 3) —
                // остаёмся в самом верху каталога, прокрутка только к .breadcrumbs;
                // прокрутка вниз к #catalogInfo — только когда 3-го уровня нет вовсе.
                if (state.subcat !== null) {
                    var l3open = !!(subsubchipsEl && subsubchipsEl.style.display !== 'none' && subsubchipsEl.innerHTML);
                    if (l3open) {
                        var bc = document.querySelector('.breadcrumbs');
                        if (bc) bc.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    } else if (infoEl) {
                        infoEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }
                }
            });
        }

        // Плитки уровня 3 (делегирование): кнопка «назад» и выбор подподкатегории
        if (subsubchipsEl) {
            subsubchipsEl.addEventListener('click', function (e) {
                var back = e.target.closest('.subsub-back-btn');
                if (back) {
                    state.subcat = null;
                    state.subsubcat = null;
                    state.shown = PAGE_SIZE;
                    renderSubchips();
                    renderSubsubchips();
                    renderGrid();
                    if (subchipsEl) subchipsEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    return;
                }
                var tile = e.target.closest('.subcat-tile');
                if (!tile) return;
                var name = tile.getAttribute('data-subsub');
                state.subsubcat = state.subsubcat === name ? null : name;
                state.shown = PAGE_SIZE;
                renderSubsubchips();
                renderGrid();
                if (state.subsubcat !== null && infoEl) {
                    infoEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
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

        // Группировка размеров в серии (включена по умолчанию)
        var groupCb = document.getElementById('groupSizesCb');
        if (groupCb) {
            groupCb.checked = state.groupSizes;
            groupCb.addEventListener('change', function () {
                state.groupSizes = groupCb.checked;
                state.shown = PAGE_SIZE;
                renderGrid();
            });
        }

        // Хлебные крошки: сброс подкатегории / всех фильтров
        var bcEl = document.getElementById('breadcrumbs');
        if (bcEl) {
            bcEl.addEventListener('click', function (e) {
                var crumb = e.target.closest('[data-crumb]');
                if (!crumb) return;
                e.preventDefault();
                var what = crumb.getAttribute('data-crumb');
                if (what === 'reset') { setCategory('all'); return; }
                if (what === 'cat') {
                    state.subcat = null;
                    state.subsubcat = null;
                    state.shown = PAGE_SIZE;
                    renderSubchips();
                    renderSubsubchips();
                    renderGrid();
                } else if (what === 'subsub') {
                    state.subsubcat = null;
                    state.shown = PAGE_SIZE;
                    renderSubsubchips();
                    renderGrid();
                }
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
            // Чип размера внутри серии: выбрать конкретный вариант
            var chip = e.target.closest('.size-chip');
            if (chip) {
                e.preventDefault();
                e.stopPropagation();
                var card = chip.closest('.product-card');
                if (!card) return;
                card.querySelectorAll('.size-chip').forEach(function (c) { c.classList.toggle('active', c === chip); });
                card.setAttribute('data-key', chip.getAttribute('data-key'));
                var priceEl = card.querySelector('.product-card__price');
                if (priceEl) priceEl.textContent = fmtPrice(Number(chip.getAttribute('data-price')) || 0);
                var descEl = card.querySelector('.product-card__desc');
                if (descEl) {
                    var meta = [];
                    var b = (chip.getAttribute('data-brand') || '').trim();
                    var sk = (chip.getAttribute('data-sku') || '').trim();
                    var un = (chip.getAttribute('data-unit') || '').trim();
                    if (b) meta.push(esc(b));
                    if (sk) meta.push('Арт. ' + esc(sk));
                    if (un) meta.push(esc(un));
                    descEl.textContent = meta.join(' • ');
                }
                var badgeEl = card.querySelector('.stock-badge');
                if (badgeEl) {
                    var st = Number(chip.getAttribute('data-stock')) || 0;
                    badgeEl.className = 'stock-badge ' + (st > 0 ? 'stock-badge--in' : 'stock-badge--out');
                    badgeEl.textContent = st > 0 ? 'В наличии: ' + st : 'Под заказ';
                }
                if (card.tagName === 'A') card.setAttribute('href', 'product.html?id=' + encodeURIComponent(chip.getAttribute('data-key')));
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