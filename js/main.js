document.addEventListener('DOMContentLoaded', function() {
    
    // ==================== БАЗА ТОВАРОВ ====================
    // Основной датасет (3613 товаров) подключается файлом js/products.js (window.PRODUCTS_DB).
    // Он должен идти ПЕРЕД main.js на всех страницах.
    // Legacy-демо товары ниже сохранены: в catalog.html карточки жёстко привязаны к этим id.
    const LEGACY_PRODUCTS = {
        "rehaupexa": { brand: "Rehau", title: "Труба PEX-a RAUTITAN 16x2.0 мм", sku: "RH-1620-50", price: 4850, unit: "за бухту", img: "🔩" },
        "valtecfiber": { brand: "Valtec", title: "Труба PP-Fiber 20x3.4 мм", sku: "VT.FIBER.20", price: 89, unit: "за метр", img: "🔧" },
        "valtecfitting": { brand: "Valtec", title: "Фитинг переходной 20x1/2\" НР", sku: "VT.FIT.20H", price: 65, unit: "за шт", img: "⚙️" },
        "fvplast": { brand: "FV-Plast", title: "Муфта соединительная 25 мм", sku: "FV.MUF.25", price: 42, unit: "за шт", img: "🔌" },
        "mpmetal": { brand: "VALTEC", title: "Труба металлопластиковая 16 мм", sku: "VT.MP.16", price: 52, unit: "за метр", img: "🪛" },
        "coppermep": { brand: "KME", title: "Труба медная мягкая 15 мм", sku: "KME.CU.15", price: 380, unit: "за метр", img: "🟤" },
        "danfossthermo": { brand: "Danfoss", title: "Термоголовка RTS 15-0132", sku: "DAN.RTS.15", price: 1450, unit: "за шт", img: "🔥" },
        "oventropunit": { brand: "Oventrop", title: "Узел нижнего подключения", sku: "OV.UNIT.50", price: 2890, unit: "за комплект", img: "🔧" },
        "valtecvalve": { brand: "Valtec", title: "Термостатический вентиль 1/2\"", sku: "VT.THERM.15", price: 580, unit: "за шт", img: "⚙️" },
        "herzcrane": { brand: "HERZ", title: "Кран шаровой с термостатом", sku: "HERZ.BALL.T", price: 1200, unit: "за шт", img: "🔩" },
        "grundfosups": { brand: "Grundfos", title: "Насос циркуляционный UPS 25-40", sku: "GRU.UPS.2540", price: 6200, unit: "за шт", img: "⚙️" },
        "wiloyonos": { brand: "Wilo", title: "Насос Yonos PARA 25/6-130", sku: "WIL.PARA.256", price: 12500, unit: "за шт", img: "💧" },
        "dzhilexstation": { brand: "Джилекс", title: "Насосная станция Джамбо 70/50", sku: "DZH.JAMBO.70", price: 14800, unit: "за шт", img: "📦" },
        "pedrollodrain": { brand: "Pedrollo", title: "Насос дренажный PCP 250", sku: "PED.PCP.250", price: 4300, unit: "за шт", img: "🔩" },
        "systemairfan": { brand: "Systemair", title: "Вентилятор канальный TD 250", sku: "SYS.TD.250", price: 8900, unit: "за шт", img: "💨" },
        "ventsrecuperator": { brand: "Vents", title: "Рекуператор ВУТ 400", sku: "VENT.VUT.400", price: 32000, unit: "за шт", img: "🌀" },
        "airduthcduct": { brand: "AirDuct", title: "Воздуховод гибкий 125 мм", sku: "AIR.FLEX.125", price: 1200, unit: "за бухту", img: "📦" },
        "ventsgrille": { brand: "Vents", title: "Решётка вентиляционная 150x150", sku: "VENT.GR.150", price: 280, unit: "за шт", img: "🔳" },
        "baxieco": { brand: "Baxi", title: "Котёл газовый ECO Nova 24F", sku: "BAX.ECO.24F", price: 42000, unit: "за шт", img: "🔥" },
        "prothermscat": { brand: "Protherm", title: "Котёл электрический Скат 9 KE", sku: "PRO.SCAT.9KE", price: 28500, unit: "за шт", img: "⚡" },
        "stropuvas20": { brand: "Stropuva", title: "Котёл твердотопливный S20", sku: "STR.S20", price: 65000, unit: "за шт", img: "🪵" },
        "hoffmanngroup": { brand: "Hoffmann", title: "Группа безопасности котла 3/4\"", sku: "HOF.GRUP.34", price: 3200, unit: "за шт", img: "📦" },
        "terminuseuromix": { brand: "Terminus", title: "Полотенцесушитель Евромикс 500x800", sku: "TERM.EURO.5080", price: 8900, unit: "за шт", img: "🚿" },
        "energyelectric": { brand: "Energy", title: "Электрический E 500", sku: "EN.ELEC.500", price: 12500, unit: "за шт", img: "⚡" },
        "sunerzhabohema": { brand: "Сунержа", title: "Полотенцесушитель Богема 600x400", sku: "SUN.BOHEM.6040", price: 5400, unit: "за шт", img: "🪜" },
        "terminuskit": { brand: "Terminus", title: "Комплект подключения П-образный", sku: "TERM.KIT.P", price: 1800, unit: "за комплект", img: "🔧" },
        "bugattiball": { brand: "Bugatti", title: "Кран шаровой 1\" ВР/ВР", sku: "BUG.BALL.1", price: 420, unit: "за шт", img: "🔩" },
        "valteccheck": { brand: "Valtec", title: "Клапан обратный пружинный 1/2\"", sku: "VT.CHECK.15", price: 180, unit: "за шт", img: "⚙️" },
        "danfossbalancing": { brand: "Danfoss", title: "Вентиль балансовочный MSV-BD 2\"", sku: "DAN.MSVD.50", price: 2800, unit: "за шт", img: "🔧" },
        "genebregate": { brand: "Genebre", title: "Задвижка клиновая 1\" PN16", sku: "GEN.GATE.1", price: 1650, unit: "за шт", img: "🪛" },
        "wattsmanometer": { brand: "Watts", title: "Манометр 0–6 бар 1/2\"", sku: "WAT.MAN.6", price: 380, unit: "за шт", img: "📊" },
        "danfossthermogauge": { brand: "Danfoss", title: "Термометр биметаллический 0–120°C", sku: "DAN.THERM.120", price: 520, unit: "за шт", img: "🌡️" },
        "valteccounter": { brand: "Valtec", title: "Счётчик воды ВКМ-G 15", sku: "VT.VKM.G15", price: 890, unit: "за шт", img: "💧" },
        "teplocomheat": { brand: "Теплоком", title: "Теплосчётчик СТ-Э-01", sku: "TEP.STE.01", price: 8500, unit: "за шт", img: "📈" }
    };
    // Итоговая база: внешний датасет (3613 товаров) — основа, legacy-товары добавляются сверху (id не конфликтуют).
    const productsDB = Object.assign({}, window.PRODUCTS_DB || {}, LEGACY_PRODUCTS);

    // ==================== РЕАЛЬНЫЕ ФОТО ТОВАРОВ (images/products/) ====================
    // Подбирает фото по ключевым словам в названии товара. Порядок проверок важен:
    // сначала самые специфичные признаки, общие — в конце. Возвращает '' если
    // совпадений нет — тогда вызывающий код откатывается на эмодзи из p.img.
    window.getProductImage = function (p) {
        if (!p) return '';
        // 1) Живые фото по артикулу (js/custom-photos.js) — приоритет над студийным подбором
        const customList = getCustomPhotosList(p);
        if (customList) return 'images/products/' + customList[0];
        // 2) Фоллбэк: подбор по ключевым словам в названии
        const s = String(p.title || '').toLowerCase();
        const f = name => 'images/products/' + name + '.jpg';
        if (/полотенцесушител/.test(s)) return f('towel-rail');
        if (/тепл[ыё] пол|нагревательный мат|греющ|терморегул/.test(s)) return f('warm-floor');
        if (/вентилятор/.test(s)) return f('vent-fan');
        if (/вентиляц|воздуховод|рекуператор|вентканал|дефлеклятор|зонт|гофра/.test(s)) return f('vent-duct');
        if (/бойлер|водонагревател|водонаг|накопительн/.test(s)) return f('boiler');
        if (/насос|циркуляцион|помпа/.test(s)) return f('pump');
        if (/счетчик|счётчик|манометр|термометр|расходомер|прибор учит|прибор учет/.test(s)) return f('meter');
        if (/биметал/.test(s)) return f('radiator-bimetal');
        if (/радиатор|батарея/.test(s)) return f('radiator-steel');
        if (/унитаз|инсталл|писуар|биде/.test(s)) return /подвесн|инсталл|скрыт|кнопка смыв|кнопка слив|сливной/.test(s) ? f('toilet-wall') : f('toilet');
        if (/смесител|миксер|узел.*подключен/.test(s)) return f('faucet');
        if (/шланг|подводк|рукав/.test(s)) return f('hose');
        if (/уголок|угольник|фитинг|муфт|тройник|отвод|переход|американк|ниппел|штуцер|вставк|крестовин|колен|заглушк|комплект подключен/.test(s)) return f('fitting');
        if (/душев|кабин|поддон|перегородк|шторк/.test(s)) return f('shower');
        if (/мойка|раковин|умывальник/.test(s)) return f('sink');
        if (/сифон|гидрозатвор|трап|перелив/.test(s)) return f('siphon');
        if (/кран|задвижк|клапан|вентил|золотник|термоголовк|предохранит/.test(s)) return f('valve');
        if (/фильтр|очистк|обратн/.test(s)) return f('filter');
        if (/розетк|выключател|автомат/.test(s)) return f('electric');
        if (/герметик|силикон|анаэроб|пакля|серн/.test(s)) return f('sealant');
        if (/ключ|пассатиж|инструмент|экстрактор/.test(s)) return f('tool');
        if (/хомут|кронштейн|саморез|дюбель|стяжк|клипс|кольцо/.test(s)) return f('fastener');
        if (/труб|пвх|пнд|канализа/.test(s)) {
            if (/пвх|канализа|слив/.test(s)) return f('pipe-sewer');
            if (/pex|пек|сшит|раутитан|rausan|geberit/.test(s)) return f('pipe-pex');
            return f('pipe-ppr');
        }
        if (/ванн/.test(s)) return /сталь|чугун|чуг/.test(s) ? f('bath-steel') : f('bath-acrylic');
        return '';
    };

    // ==================== ЖИВЫЕ ФОТО ПО АРТИКУЛУ (js/custom-photos.js) ====================
    // Индекс словаря CUSTOM_PHOTOS в нижнем регистре — поиск по артикулу нечувствителен
    // к регистру и пробелам по краям. Возвращает массив имён файлов или null.
    let _customPhotosIndex = null;
    function getCustomPhotosList(p) {
        if (!p || !p.sku) return null;
        if (!_customPhotosIndex) {
            _customPhotosIndex = Object.create(null);
            const src = window.CUSTOM_PHOTOS || {};
            Object.keys(src).forEach(function (k) {
                _customPhotosIndex[String(k).trim().toLowerCase()] = src[k];
            });
        }
        const list = _customPhotosIndex[String(p.sku).trim().toLowerCase()];
        if (!Array.isArray(list)) return null;
        const files = list.map(function (n) { return String(n || '').trim(); }).filter(Boolean);
        return files.length ? files : null;
    }

    // Галерея товара для карточки: 2–3 живых ракурса по артикулу, иначе одно фото getProductImage.
    window.getProductGallery = function (p) {
        const custom = getCustomPhotosList(p);
        if (custom && custom.length >= 2) {
            return custom.slice(0, 3).map(function (n) { return 'images/products/' + n; });
        }
        const main = window.getProductImage(p);
        return main ? [main] : [];
    };

    // HTML изображения товара: реальный <img> при наличии фото, иначе эмодзи из p.img.
    function productImageHtml(p) {
        const src = window.getProductImage ? window.getProductImage(p) : '';
        if (!src) return p.img || '';
        const alt = String(p.title || '').replace(/"/g, '&quot;');
        return `<img src="${src}" alt="${alt}" loading="lazy">`;
    }

    // ==================== LOCALSTORAGE & TOOLS ====================
    const CART_KEY = 'santehnika_cart';
    const FAV_KEY = 'santehnika_fav';

    function getCart() { try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; } catch { return []; } }
    function saveCart(c) { localStorage.setItem(CART_KEY, JSON.stringify(c)); updateCartBadge(); }
    function getFav() { try { return JSON.parse(localStorage.getItem(FAV_KEY)) || []; } catch { return []; } }
    function saveFav(f) { localStorage.setItem(FAV_KEY, JSON.stringify(f)); updateFavCounter(); }

    function showToast(msg) {
        const t = document.createElement('div');
        t.style.cssText = 'position:fixed;bottom:20px;right:20px;background:#0f172a;color:#fff;padding:12px 20px;border-radius:8px;z-index:9999;animation:fadeIn 0.3s;font-size:14px;box-shadow:0 4px 12px rgba(0,0,0,0.2);';
        t.textContent = msg;
        document.body.appendChild(t);
        setTimeout(() => t.remove(), 2000);
    }

    function updateCartBadge() {
        const cart = getCart();
        const count = cart.reduce((s, i) => s + i.qty, 0);
        const el = document.getElementById('cartCount');
        if (el) el.textContent = count;
    }

    // ==================== ГЛОБАЛЬНЫЕ ФУНКЦИИ ДЛЯ КНОПОК ====================
    window.addToCart = function(id, qty) {
        if (!id || !productsDB[id]) return;
        qty = Math.max(1, parseInt(qty) || 1);
        let cart = getCart();
        let item = cart.find(i => i.id === id);
        if (item) item.qty += qty;
        else cart.push({ id, qty });
        saveCart(cart);
        showToast('✅ Добавлено в корзину');
    };

    window.toggleFav = function(id) {
        if (!id || !productsDB[id]) return;
        let favs = getFav();
        let idx = favs.indexOf(id);
        if (idx > -1) { favs.splice(idx, 1); showToast('🤍 Убрано из избранного'); }
        else { favs.push(id); showToast('💙 Добавлено в избранное'); }
        saveFav(favs);
        updateFavBtn(id);
    };

    function updateFavBtn(id) {
        // Синхронизирует все сердечки и кнопку на странице товара с localStorage
        if (!id) return;
        const isFav = getFav().includes(id);
        document.querySelectorAll('.fav-heart-btn[data-id="' + id + '"]').forEach(function (btn) {
            btn.classList.toggle('active', isFav);
            btn.textContent = isFav ? '♥' : '♡';
            btn.title = isFav ? 'Убрать из избранного' : 'В избранное';
        });
        const prodBtn = document.getElementById('prodFavBtn');
        if (prodBtn) {
            prodBtn.dataset.id = id;
            prodBtn.innerHTML = isFav ? '♥ В избранном' : '♡ В избранное';
            prodBtn.style.background = isFav ? '#EFF6FF' : '';
            prodBtn.style.color = isFav ? 'var(--logo-blue)' : '';
            prodBtn.style.border = isFav ? '1px solid #93C5FD' : '';
        }
    }

    // Живой счётчик избранного в шапке (#favCount) — на всех страницах
    function updateFavCounter() {
        const el = document.getElementById('favCount');
        if (!el) return;
        const n = getFav().length;
        el.textContent = n;
        el.style.display = n > 0 ? '' : 'none';
    }

    // Вставляет сердечко-кнопку на каждую карточку .product-card (id берётся из href ссылки)
    function injectFavHearts() {
        document.querySelectorAll('.product-card').forEach(function (card) {
            if (card.querySelector('.fav-heart-btn')) return;
            const href = card.getAttribute('href') || '';
            const m = href.match(/[?&]id=([^&#]+)/);
            if (!m) return;
            const id = decodeURIComponent(m[1]);
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'fav-heart-btn';
            btn.dataset.id = id;
            btn.textContent = '♡';
            btn.title = 'В избранное';
            btn.addEventListener('click', function (e) {
                e.preventDefault();
                e.stopPropagation();
                window.toggleFav(id);
            });
            card.appendChild(btn);
        });
        // Восстановить состояние всех сердечек (включая только что созданные)
        const favs = getFav();
        document.querySelectorAll('.fav-heart-btn').forEach(function (btn) {
            const isFav = favs.includes(btn.dataset.id);
            btn.classList.toggle('active', isFav);
            btn.textContent = isFav ? '♥' : '♡';
            btn.title = isFav ? 'Убрать из избранного' : 'В избранное';
        });
    }

    // ==================== ВЫПАДАЮЩЕЕ МЕНЮ «КАТАЛОГ ТОВАРОВ» ====================
    // Меню строится в рантайме из сгенерированного дерева js/catalog-tree.js
    // (window.CATALOG_TREE: 21 категория). Классификация существует только в дереве,
    // поэтому цифры в меню на всех страницах совпадают с цифрами чипов в catalog.html.
    const MENU_TREE = window.CATALOG_TREE || null;
    const MENU_SKU2ENTRY = (MENU_TREE && MENU_TREE.sku_map) || {};

    // Заполняет #catalogDropdown: «Все категории» + по пункту на категорию дерева.
    // На catalog.html пункты фильтруют страницу на месте (filterCategory),
    // на остальных страницах переходят на catalog.html?category=<slug>.
    function menuBuild() {
        const drop = document.getElementById('catalogDropdown');
        if (!drop || !MENU_TREE) return;
        const isCatalogPage = !!document.getElementById('catalogGrid');
        const allHref = isCatalogPage ? '#catalog' : 'catalog.html';
        const allOnclick = isCatalogPage ? ' onclick="showAllCategories(); return false;"' : '';
        let html = '<a href="' + allHref + '" class="catalog__item" data-cat="all"' + allOnclick + '>🗂️ Все категории<span class="catalog__count" style="display:none"></span></a>';
        MENU_TREE.categories.forEach(function (c) {
            const href = isCatalogPage ? '#' + c.slug : 'catalog.html?category=' + encodeURIComponent(c.slug);
            const onclick = isCatalogPage ? ' onclick="filterCategory(\'' + c.slug + '\'); return false;"' : '';
            html += '<a href="' + href + '" class="catalog__item" data-cat="' + c.slug + '"' + onclick + '>' + (c.icon || '📦') + ' ' + c.name + '<span class="catalog__count" style="display:none"></span></a>';
        });
        drop.innerHTML = html;
    }
    // Цифры рядом с названиями категорий в выпадающем меню «Каталог товаров».
    // countsOverride — готовая карта «slug → количество» (её передаёт catalog.js при поиске,
    // чтобы цифры в меню совпадали с цифрами чипов). Без аргумента считает по всей базе через sku_map дерева.
    window.updateMenuCounts = function (countsOverride) {
        const drop = document.getElementById('catalogDropdown');
        if (!drop) return;
        let counts;
        if (countsOverride) {
            counts = countsOverride;
        } else if (MENU_TREE) {
            const DB = window.PRODUCTS_DB || {};
            counts = {};
            Object.keys(DB).forEach(function (key) {
                const skuKey = String(DB[key].sku != null ? DB[key].sku : key).replace(/^p_/, '');
                const entry = MENU_SKU2ENTRY[skuKey];
                const cat = entry ? entry.cat : 'other';
                counts[cat] = (counts[cat] || 0) + 1;
            });
        } else {
            return;
        }
        let total = 0;
        Object.keys(counts).forEach(function (c) { total += counts[c] || 0; });
        drop.querySelectorAll('.catalog__item').forEach(function (a) {
            const key = a.getAttribute('data-cat');
            if (!key) return;
            const n = key === 'all' ? total : (counts[key] || 0);
            const badge = a.querySelector('.catalog__count');
            if (!badge) return;
            badge.textContent = n;
            badge.style.display = n > 0 ? '' : 'none';
        });
    };

    window.changeCartQty = function(id, delta) {
        let cart = getCart();
        let item = cart.find(i => i.id === id);
        if (item) {
            item.qty = Math.max(1, item.qty + delta);
            saveCart(cart);
            renderCart();
        }
    };

    window.removeCartItem = function(id) {
        saveCart(getCart().filter(i => i.id !== id));
        renderCart();
    };

    window.clearCart = function() {
        if (confirm('Очистить корзину?')) { saveCart([]); renderCart(); }
    };

    window.removeFavItem = function(id) {
        saveFav(getFav().filter(i => i !== id));
        renderFav();
    };

    window.moveFavToCart = function(id) {
        addToCart(id); // addToCart уже показывает toast; избранное не трогаем
    };

    // ==================== РЕНДЕР СТРАНИЦ ====================
    function renderCart() {
        const box = document.getElementById('cartContainer');
        const summary = document.getElementById('cartSummary');
        if (!box) return;

        let cart = getCart();
        if (cart.length === 0) {
            box.innerHTML = `<div class="empty-state"><div class="empty-state__icon">🛒</div><h2>Корзина пуста</h2><p>Добавьте товары из каталога</p><a href="catalog.html" class="btn btn--cart" style="margin-top:16px;">В каталог</a></div>`;
            if(summary) summary.style.display = 'none';
            return;
        }

        let html = `<table class="cart-table"><thead><tr><th>Товар</th><th>Цена</th><th>Кол-во</th><th>Сумма</th><th></th></tr></thead><tbody>`;
        let total = 0;
        let count = 0;

        cart.forEach(item => {
            const p = productsDB[item.id];
            if (!p) return;
            const sum = p.price * item.qty;
            total += sum;
            count += item.qty;
            html += `<tr>
                <td><div class="cart-item"><div class="cart-item__img">${productImageHtml(p)}</div><div><div class="cart-item__title">${p.title}</div><div class="cart-item__sku">${p.sku}</div></div></div></td>
                <td>${p.price.toLocaleString('ru')} ₽</td>
                <td><div class="qty-control"><button onclick="changeCartQty('${item.id}', -1)">−</button><span>${item.qty}</span><button onclick="changeCartQty('${item.id}', 1)">+</button></div></td>
                <td><strong>${sum.toLocaleString('ru')} ₽</strong></td>
                <td><button class="btn-remove" onclick="removeCartItem('${item.id}')">✕</button></td>
            </tr>`;
        });
        html += `</tbody></table>`;
        box.innerHTML = html;
        
        document.getElementById('cartTotal').textContent = total.toLocaleString('ru') + ' ₽';
        document.getElementById('cartCountSummary').textContent = count + ' шт.';
        if(summary) summary.style.display = 'flex';
    }

    function renderFav() {
        const box = document.getElementById('favContainer');
        if (!box) return;
        let favs = getFav();
        if (favs.length === 0) {
            box.innerHTML = `<div class="empty-state"><div class="empty-state__icon">💙</div><h2>Избранное пусто</h2><p>Сохраняйте товары, чтобы не потерять</p><a href="catalog.html" class="btn btn--cart" style="margin-top:16px;">В каталог</a></div>`;
            return;
        }
        let html = `<div class="fav-grid">`;
        favs.forEach(id => {
            const p = productsDB[id];
            if (!p) return;
            html += `<div class="fav-card">
                <div class="fav-card__img">${productImageHtml(p)}</div>
                <div class="fav-card__brand">${p.brand}</div>
                <h3 class="fav-card__title">${p.title}</h3>
                <div class="fav-card__price">${p.price.toLocaleString('ru')} ₽ ${p.unit}</div>
                <div class="fav-card__actions">
                    <button class="btn btn--cart btn--sm" onclick="moveFavToCart('${id}')">🛒 В корзину</button>
                    <button class="btn btn--outline btn--sm" onclick="removeFavItem('${id}')">🗑 Удалить</button>
                </div>
            </div>`;
        });
        box.innerHTML = html + `</div>`;
    }

    // ==================== ИНИЦИАЛИЗАЦИЯ ====================
    updateCartBadge();
    updateFavCounter();
    injectFavHearts();
    menuBuild();
    updateMenuCounts();

    // Кнопка «Корзина» в шапке (#cartBtn) — переход на cart.html с любой страницы
    const cartBtn = document.getElementById('cartBtn');
    if (cartBtn) cartBtn.addEventListener('click', () => { window.location.href = 'cart.html'; });

    // Лайтбокс: полноэкранный просмотр фото товара (клик по фону / ✕ / Escape)
    function openPhotoLightbox(src, alt) {
        const overlay = document.createElement('div');
        overlay.className = 'photo-lightbox';
        overlay.innerHTML =
            '<button type="button" class="photo-lightbox__close" aria-label="Закрыть">✕</button>' +
            '<img class="photo-lightbox__img" src="' + src + '" alt="' + String(alt || '').replace(/"/g, '&quot;') + '">';
        function close() {
            overlay.remove();
            document.removeEventListener('keydown', onKey);
        }
        function onKey(e) { if (e.key === 'Escape') close(); }
        overlay.addEventListener('click', function (e) {
            if (e.target === overlay || e.target.classList.contains('photo-lightbox__close')) close();
        });
        document.addEventListener('keydown', onKey);
        document.body.appendChild(overlay);
    }

    // Страница товара
    const params = new URLSearchParams(window.location.search);
    const pid = params.get('id');
    if (pid && productsDB[pid] && document.getElementById('productTitle')) {
        const p = productsDB[pid];
        document.title = p.title + ' | Сантехника и Вентиляция';
        document.getElementById('breadcrumbCategory').textContent = p.brand;
        document.getElementById('breadcrumbCategory').href = `catalog.html`;
        document.getElementById('breadcrumbProduct').textContent = p.title;
        // Галерея: живые фото по артикулу (js/custom-photos.js) либо одно фото getProductImage
        const gallery = window.getProductGallery(p);
        const mainBox = document.getElementById('productImage');
        const thumbsBox = document.getElementById('productThumbs') || document.querySelector('.product-thumbnails');
        const altText = String(p.title || '').replace(/"/g, '&quot;');
        mainBox.innerHTML = productImageHtml(p) || '📦';
        mainBox.classList.toggle('has-photo', !!mainBox.querySelector('img'));

        function showMainPhoto(src) {
            mainBox.innerHTML = '<img src="' + src + '" alt="' + altText + '">';
            mainBox.classList.add('has-photo');
        }

        if (thumbsBox) {
            if (gallery.length <= 1) {
                thumbsBox.innerHTML = '';
                thumbsBox.style.display = 'none';
            } else {
                thumbsBox.style.display = '';
                thumbsBox.innerHTML = gallery.map(function (src, i) {
                    return '<div class="thumb' + (i === 0 ? ' active' : '') + '" data-src="' + src + '" title="Показать фото ' + (i + 1) + '">' +
                        '<img src="' + src + '" alt="' + altText + ' — ракурс ' + (i + 1) + '" loading="lazy"></div>';
                }).join('');
                thumbsBox.querySelectorAll('.thumb').forEach(function (th) {
                    th.addEventListener('click', function () {
                        thumbsBox.querySelectorAll('.thumb').forEach(function (t) { t.classList.remove('active'); });
                        th.classList.add('active');
                        showMainPhoto(th.getAttribute('data-src'));
                    });
                });
            }
        }

        // Лайтбокс по клику на главное фото
        mainBox.addEventListener('click', function () {
            const img = mainBox.querySelector('img');
            if (!img) return;
            openPhotoLightbox(img.getAttribute('src'), img.alt || '');
        });

        document.getElementById('productBrand').textContent = p.brand;
        document.getElementById('productTitle').textContent = p.title;
        document.getElementById('productSku').textContent = p.sku;
        document.getElementById('productDesc').textContent = `Высококачественное оборудование ${p.brand}. Артикул: ${p.sku}. Подходит для профессионального монтажа. Гарантия производителя.`;
        document.getElementById('productPrice').textContent = p.price.toLocaleString('ru') + ' ₽';
        document.getElementById('productUnit').textContent = p.unit;
        
        // Характеристики: артикул, бренд, ед. изм. и наличие из данных товара
        const stockCount = parseInt(p.stock, 10);
        const stockHtml = stockCount > 0
            ? '<span style="color:#16a34a;font-weight:600">✅ В наличии: ' + stockCount + ' ' + (p.unit || 'шт.') + '</span>'
            : '<span style="color:#d97706;font-weight:600">🕒 Под заказ (уточняйте наличие)</span>';
        document.getElementById('productSpecsList').innerHTML = `<li><span>Артикул:</span> <span>${p.sku}</span></li><li><span>Бренд:</span> <span>${p.brand}</span></li><li><span>Единица измерения:</span> <span>${p.unit || 'шт.'}</span></li><li><span>Наличие:</span> ${stockHtml}</li>`;
        document.getElementById('productBenefits').innerHTML = `<span>🚚 Доставка 1 день</span><span>📜 Сертификат</span><span>🔄 Возврат 14 дней</span>`;
        
        updateFavBtn(pid);
    }

    // Страницы корзины/избранного
    if (document.getElementById('cartContainer')) renderCart();
    if (document.getElementById('favContainer')) renderFav();

    // Поиск: регистронезависимо по названию, бренду и артикулу
    const searchForm = document.getElementById('searchForm');
    if (searchForm) {
        searchForm.addEventListener('submit', e => {
            e.preventDefault();
            const rawQuery = searchForm.querySelector('.top-bar__search-input').value.trim();
            const q = rawQuery.toLowerCase();
            if (!q) return;
            const matches = Object.keys(productsDB).filter(id => {
                const p = productsDB[id];
                return [p.title, p.brand, p.sku].some(field => String(field).toLowerCase().includes(q));
            });
            if (matches.length === 1) {
                window.location.href = `product.html?id=${encodeURIComponent(matches[0])}`;
            } else if (matches.length > 1) {
                window.location.href = `catalog.html?search=${encodeURIComponent(rawQuery)}`;
            } else {
                showToast('❌ Ничего не найдено по запросу «' + rawQuery + '»');
            }
        });

        // Живые выпадающие подсказки (autocomplete) при вводе текста
        const searchInputEl = searchForm.querySelector('.top-bar__search-input');
        let searchDropdown = null;

        const escapeHtml = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
        const highlight = (text, q) => {
            const idx = text.toLowerCase().indexOf(q);
            if (idx === -1) return escapeHtml(text);
            return escapeHtml(text.slice(0, idx)) + '<mark>' + escapeHtml(text.slice(idx, idx + q.length)) + '</mark>' + escapeHtml(text.slice(idx + q.length));
        };

        const closeSearchDropdown = () => {
            if (searchDropdown) { searchDropdown.remove(); searchDropdown = null; }
        };

        const showSearchDropdown = (matches, q) => {
            closeSearchDropdown();
            searchDropdown = document.createElement('div');
            searchDropdown.className = 'search-dropdown';
            if (!matches.length) {
                searchDropdown.innerHTML = '<div class="search-dropdown__empty">Ничего не найдено</div>';
            } else {
                searchDropdown.innerHTML = matches.map(({ id, p }) => `
                    <div class="search-dropdown__item" data-id="${encodeURIComponent(id)}">
                        <div class="search-dropdown__info">
                            <div class="search-dropdown__title">${highlight(p.title, q)}</div>
                            <div class="search-dropdown__meta">${escapeHtml(p.brand)} • арт. ${escapeHtml(p.sku)}</div>
                        </div>
                        <div class="search-dropdown__price">${p.price.toLocaleString('ru')} ₽</div>
                    </div>`).join('');
                searchDropdown.querySelectorAll('.search-dropdown__item').forEach(item => {
                    item.addEventListener('click', () => {
                        window.location.href = 'product.html?id=' + item.getAttribute('data-id');
                    });
                });
            }
            searchForm.appendChild(searchDropdown);
        };

        // Дебаунс 130 мс: фильтруем по базе только после паузы в наборе
        let searchDebounceTimer = null;
        searchInputEl.addEventListener('input', () => {
            clearTimeout(searchDebounceTimer);
            searchDebounceTimer = setTimeout(() => {
                const q = searchInputEl.value.trim().toLowerCase();
                if (!q) { closeSearchDropdown(); return; }
                const matches = Object.keys(productsDB).filter(id => {
                    const p = productsDB[id];
                    return [p.title, p.brand, p.sku].some(field => String(field).toLowerCase().includes(q));
                }).slice(0, 7).map(id => ({ id, p: productsDB[id] }));
                showSearchDropdown(matches, q);
            }, 130);
        });

        // Скрытие подсказок: клик вне формы поиска или Escape
        document.addEventListener('click', e => {
            if (searchDropdown && !searchForm.contains(e.target)) closeSearchDropdown();
        });
        document.addEventListener('keydown', e => {
            if (e.key === 'Escape') closeSearchDropdown();
        });
    }

    // Каталог рендерится в js/catalog.js из window.PRODUCTS_DB (#catalogGrid).
    // Старые filterCategory/showAllCategories удалены — их предоставляет catalog.js.

    // Dropdown
    const cBtn = document.getElementById('catalogBtn');
    const cDrop = document.getElementById('catalogDropdown');
    if (cBtn && cDrop) {
        cBtn.addEventListener('click', e => { e.stopPropagation(); cDrop.classList.toggle('active'); cBtn.classList.toggle('active'); });
        document.addEventListener('click', e => { if (!cBtn.contains(e.target) && !cDrop.contains(e.target)) { cDrop.classList.remove('active'); cBtn.classList.remove('active'); } });
    }

    // ==================== МОДАЛЬНОЕ ОКНО ОФОРМЛЕНИЯ ЗАКАЗА (cart.html) ====================
    window.openOrderModal = function() {
        const cart = getCart();
        if (cart.length === 0) { showToast('🛒 Корзина пуста'); return; }

        let total = 0, count = 0;
        cart.forEach(i => { const p = productsDB[i.id]; if (p) { total += p.price * i.qty; count += i.qty; } });

        // Удаляем предыдущее окно, если оно есть
        let old = document.getElementById('orderModalOverlay');
        if (old) old.remove();

        const overlay = document.createElement('div');
        overlay.id = 'orderModalOverlay';
        overlay.style.cssText = 'position:fixed;inset:0;background:rgba(15,23,42,0.6);z-index:10000;display:flex;align-items:center;justify-content:center;padding:16px;';
        document.body.appendChild(overlay);
        overlay.addEventListener('click', e => { if (e.target === overlay) overlay.remove(); });
        const onEsc = e => { if (e.key === 'Escape') { overlay.remove(); document.removeEventListener('keydown', onEsc); } };
        document.addEventListener('keydown', onEsc);

        // Адаптив: на мобильных шрифт 16px (iOS не зумит поле) и плотнее отступы
        const mobile = window.innerWidth <= 768;
        const fs = mobile ? '16px' : '14px';
        const lbl = `display:block;font-size:${fs};font-weight:600;color:#0f172a;margin-top:${mobile ? '12px' : '14px'};`;
        const inp = `width:100%;padding:${mobile ? '12px' : '10px 12px'};border:1px solid #cbd5e1;border-radius:8px;font-size:${fs};box-sizing:border-box;margin-top:4px;font-family:inherit;`;
        const rad = `display:flex;align-items:center;gap:8px;padding:${mobile ? '11px 12px' : '9px 12px'};border:1px solid #e2e8f0;border-radius:8px;margin-top:6px;cursor:pointer;font-size:${fs};background:#fff;`;
        const btnMain = 'width:100%;margin-top:12px;padding:13px;border:none;border-radius:10px;background:#dc2626;color:#fff;font-size:16px;font-weight:700;cursor:pointer;font-family:inherit;';
        const btnGhost = 'width:100%;margin-top:8px;padding:11px;border:1px solid #cbd5e1;border-radius:10px;background:#fff;color:#334155;font-size:14px;cursor:pointer;font-family:inherit;';

        const DELIVERY_LABELS = { pickup: 'Самовывоз из Мурманска', city: 'Доставка по Мурманску', russia: 'Доставка по России ТК' };
        const PAYMENT_LABELS = { cash: 'Наличные / карта при получении', transfer: 'Безналичный перевод', invoice: 'Оплата по счёту (без НДС)' };

        // Черновик данных (чтобы кнопка «Назад» не теряла введённое)
        const draft = { name: '', phone: '', email: '', comment: '', delivery: 'pickup', address: '', city: '', transport: 'СДЭК', payment: 'cash' };
        function renderForm() {
            overlay.innerHTML = `
            <div style="background:#fff;border-radius:14px;max-width:520px;width:100%;max-height:90vh;overflow:auto;padding:${mobile ? '16px' : '24px'};box-shadow:0 20px 50px rgba(0,0,0,0.3);">
                <div style="display:flex;justify-content:space-between;align-items:center;">
                    <h2 style="margin:0;font-size:20px;color:#0f172a;">📋 Оформление заказа</h2>
                    <button type="button" class="ordClose" style="border:none;background:none;font-size:20px;cursor:pointer;color:#64748b;">✕</button>
                </div>
                <div style="margin-top:14px;padding:12px 14px;background:#FEF3C7;color:#92400E;border:1px solid #FDE68A;border-radius:8px;font-size:13px;font-weight:500;line-height:1.4;text-align:center;">⚠️ Внимание: сайт работает в тестовом режиме, онлайн-заказы временно не обрабатываются. Пожалуйста, уточняйте наличие товаров по телефону <a href="tel:+78152520074" style="color:#92400E;font-weight:700;text-decoration:underline;">+7 (8152) 52-00-74</a></div>
                <label style="${lbl}">Имя *</label>
                <input type="text" id="ordName" value="${draft.name.replace(/"/g, '&quot;')}" placeholder="Иванов Иван Иванович" style="${inp}">
                <label style="${lbl}">Телефон *</label>
                <input type="tel" id="ordPhone" value="${draft.phone.replace(/"/g, '&quot;')}" placeholder="+7 (___) ___-__-__" style="${inp}">
                <label style="${lbl}">Электронная почта (необязательно)</label>
                <input type="email" id="ordEmail" value="${(draft.email || '').replace(/"/g, '&quot;')}" placeholder="mail@example.ru" style="${inp}">

                <label style="${lbl}">Способ доставки</label>
                <label style="${rad}"><input type="radio" name="ordDelivery" value="pickup" ${draft.delivery === 'pickup' ? 'checked' : ''}> 🏬 Самовывоз из Мурманска (бесплатно)</label>
                <label style="${rad}"><input type="radio" name="ordDelivery" value="city" ${draft.delivery === 'city' ? 'checked' : ''}> 🚚 Доставка по Мурманску</label>
                <label style="${rad}"><input type="radio" name="ordDelivery" value="russia" ${draft.delivery === 'russia' ? 'checked' : ''}> 📦 Доставка по России ТК</label>

                <div id="ordAddressBlock" style="${draft.delivery === 'city' ? '' : 'display:none'}">
                    <label style="${lbl}">Адрес доставки</label>
                    <input type="text" id="ordAddress" value="${draft.address.replace(/"/g, '&quot;')}" placeholder="Улица, дом, квартира" style="${inp}">
                </div>
                <div id="ordCityBlock" style="${draft.delivery === 'russia' ? '' : 'display:none'}">
                    <label style="${lbl}">Город</label>
                    <input type="text" id="ordCity" value="${draft.city.replace(/"/g, '&quot;')}" placeholder="Город доставки" style="${inp}">
                    <label style="${lbl}">Транспортная компания</label>
                    <select id="ordTransport" style="${inp}">
                        ${['СДЭК', 'Деловые Линии', 'ПЭК', 'Почта России'].map(t => `<option value="${t}" ${draft.transport === t ? 'selected' : ''}>${t}</option>`).join('')}
                    </select>
                </div>

                <label style="${lbl}">Способ оплаты</label>
                <label style="${rad}"><input type="radio" name="ordPayment" value="cash" ${draft.payment === 'cash' ? 'checked' : ''}> 💳 Наличные / карта при получении</label>
                <label style="${rad}"><input type="radio" name="ordPayment" value="transfer" ${draft.payment === 'transfer' ? 'checked' : ''}> 🏦 Безналичный перевод</label>
                <label style="${rad}"><input type="radio" name="ordPayment" value="invoice" ${draft.payment === 'invoice' ? 'checked' : ''}> 📄 Оплата по счёту (без НДС)</label>

                <label style="${lbl}">Комментарий к заказу (необязательно)</label>
                <textarea id="ordComment" rows="2" placeholder="Например: позвонить за час до доставки" style="${inp}resize:vertical;">${draft.comment || ''}</textarea>

                <div style="margin-top:18px;padding:12px;background:#f8fafc;border-radius:8px;font-size:14px;">
                    Позиций: <strong>${count} шт.</strong> &nbsp;|&nbsp; Итого: <strong style="color:#dc2626;">${total.toLocaleString('ru')} ₽</strong>
                </div>
                <div id="ordError" style="color:#dc2626;font-size:13px;margin-top:8px;"></div>
                <button type="button" id="ordContinue" style="${btnMain}">Перейти к подтверждению →</button>
            </div>`;

            overlay.querySelector('.ordClose').addEventListener('click', () => overlay.remove());
            overlay.querySelectorAll('input[name="ordDelivery"]').forEach(r => r.addEventListener('change', () => {
                draft.delivery = overlay.querySelector('input[name="ordDelivery"]:checked').value;
                overlay.querySelector('#ordAddressBlock').style.display = draft.delivery === 'city' ? '' : 'none';
                overlay.querySelector('#ordCityBlock').style.display = draft.delivery === 'russia' ? '' : 'none';
            }));
            overlay.querySelector('#ordContinue').addEventListener('click', submitStep);
        }
        function submitStep() {
            draft.name = overlay.querySelector('#ordName').value.trim();
            draft.phone = overlay.querySelector('#ordPhone').value.trim();
            const emailEl = overlay.querySelector('#ordEmail');
            if (emailEl) draft.email = emailEl.value.trim();
            const commentEl = overlay.querySelector('#ordComment');
            if (commentEl) draft.comment = commentEl.value.trim();
            draft.payment = overlay.querySelector('input[name="ordPayment"]:checked').value;
            const addrEl = overlay.querySelector('#ordAddress');
            const cityEl = overlay.querySelector('#ordCity');
            const trEl = overlay.querySelector('#ordTransport');
            if (addrEl) draft.address = addrEl.value.trim();
            if (cityEl) draft.city = cityEl.value.trim();
            if (trEl) draft.transport = trEl.value;

            const errBox = overlay.querySelector('#ordError');
            errBox.textContent = '';
            if (draft.name.length < 2) { errBox.textContent = 'Укажите имя'; return; }
            if (!/^[\d+()\-\s]{7,20}$/.test(draft.phone)) { errBox.textContent = 'Укажите корректный телефон'; return; }
            if (draft.delivery === 'city' && !draft.address) { errBox.textContent = 'Укажите адрес доставки по Мурманску'; return; }
            if (draft.delivery === 'russia' && !draft.city) { errBox.textContent = 'Укажите город доставки'; return; }

            let deliveryText = DELIVERY_LABELS[draft.delivery];
            if (draft.delivery === 'city') deliveryText += ': ' + draft.address;
            if (draft.delivery === 'russia') deliveryText += ' — ' + draft.transport + ', г. ' + draft.city;

            let itemsHtml = '';
            getCart().forEach(i => {
                const p = productsDB[i.id];
                if (p) itemsHtml += `<div style="display:flex;justify-content:space-between;gap:10px;padding:6px 0;border-bottom:1px dashed #e2e8f0;font-size:14px;"><span>${p.title} × ${i.qty}</span><strong style="white-space:nowrap;">${(p.price * i.qty).toLocaleString('ru')} ₽</strong></div>`;
            });

            overlay.innerHTML = `
            <div style="background:#fff;border-radius:14px;max-width:520px;width:100%;max-height:90vh;overflow:auto;padding:${mobile ? '16px' : '24px'};box-shadow:0 20px 50px rgba(0,0,0,0.3);">
                <h2 style="margin:0 0 12px;font-size:20px;color:#0f172a;">✅ Подтверждение заказа</h2>
                <div style="font-size:14px;color:#334155;line-height:1.7;border-bottom:1px solid #e2e8f0;padding-bottom:12px;">
                    <div><strong>Имя:</strong> ${draft.name}</div>
                    <div><strong>Телефон:</strong> ${draft.phone}</div>
                    ${draft.email ? `<div><strong>Email:</strong> ${draft.email}</div>` : ''}
                    <div><strong>Доставка:</strong> ${deliveryText}</div>
                    <div><strong>Оплата:</strong> ${PAYMENT_LABELS[draft.payment]}</div>
                    ${draft.comment ? `<div><strong>Комментарий:</strong> ${draft.comment}</div>` : ''}
                </div>
                <div style="max-height:220px;overflow:auto;margin-top:12px;">${itemsHtml}</div>
                <div style="margin-top:12px;padding:12px;background:#f8fafc;border-radius:8px;font-size:15px;">
                    Позиций: <strong>${count} шт.</strong> &nbsp;|&nbsp; Итого: <strong style="color:#dc2626;">${total.toLocaleString('ru')} ₽</strong>
                </div>
                <div id="ordSendError" style="display:none;margin-top:10px;padding:10px 12px;background:#fef2f2;border:1px solid #fecaca;border-radius:8px;color:#b91c1c;font-size:13px;line-height:1.6;"></div>
                <button type="button" id="ordConfirmBtn" style="${btnMain}">Подтвердить заказ</button>
                <button type="button" id="ordBackBtn" style="${btnGhost}">← Вернуться к данным</button>
                <p style="font-size:12px;color:var(--color-text-light);text-align:center;margin-top:8px;">Нажимая кнопку „Подтвердить заказ“, вы даёте согласие на обработку персональных данных (ФЗ-152) для связи по вашему заказу.</p>
                <input type="text" id="ordBotcheck" name="botcheck" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px;top:-9999px;width:1px;height:1px;opacity:0;pointer-events:none;">
            </div>`;

            overlay.querySelector('#ordConfirmBtn').addEventListener('click', async () => {
                const btn = overlay.querySelector('#ordConfirmBtn');
                const backBtn = overlay.querySelector('#ordBackBtn');

                // Honeypot: если скрытое поле-ловушка заполнено — это бот, блокируем отправку
                const honey = overlay.querySelector('#ordBotcheck');
                if (honey && honey.value.trim()) return;

                // Блокируем кнопку на время отправки
                btn.disabled = true;
                btn.textContent = 'Отправка заказа...';
                btn.style.opacity = '0.65';
                btn.style.cursor = 'wait';
                if (backBtn) backBtn.disabled = true;
                const errBox = overlay.querySelector('#ordSendError');
                errBox.style.display = 'none';
                errBox.textContent = '';

                // Формируем читаемый состав заказа
                const itemLines = [];
                let itemsTotal = 0, itemsCount = 0;
                getCart().forEach((i, idx) => {
                    const p = productsDB[i.id];
                    if (!p) return;
                    const sum = p.price * i.qty;
                    itemsTotal += sum; itemsCount += i.qty;
                    itemLines.push(`${idx + 1}. ${p.title} (артикул: ${p.sku || '—'}) — ${p.price.toLocaleString('ru')} ₽ за ${p.unit || 'шт.'} × ${i.qty} = ${sum.toLocaleString('ru')} ₽`);
                });

                const messageParts = [
                    '=== НОВЫЙ ЗАКАЗ ===',
                    'Сайт: Сантехника и Вентиляция (Мурманск)',
                    '',
                    'КЛИЕНТ:',
                    `Имя / ФИО: ${draft.name || '—'}`,
                    `Телефон: ${draft.phone || '—'}`,
                    `Email: ${draft.email || 'не указана'}`,
                    '',
                    'ДОСТАВКА И ОПЛАТА:',
                    `Доставка: ${deliveryText}`,
                    `Оплата: ${PAYMENT_LABELS[draft.payment] || draft.payment} (без онлайн-эквайринга)`,
                    `Комментарий: ${draft.comment || '—'}`,
                    '',
                    'СОСТАВ ЗАКАЗА:',
                    ...(itemLines.length ? itemLines : ['(корзина пуста)']),
                    '',
                    `ИТОГ: ${itemsTotal.toLocaleString('ru')} ₽ (позиций: ${itemsCount} шт.)`,
                    `Дата оформления: ${new Date().toLocaleString('ru-RU')}`
                ];

                const payload = {
                    access_key: '9596a235-a475-40c3-b05d-7ce00be22a77',
                    subject: 'Новый заказ с сайта Сантехника и Вентиляция (Мурманск)',
                    from_name: 'Сайт Сантехника и Вентиляция',
                    botcheck: '',
                    name: draft.name,
                    phone: draft.phone,
                    email: draft.email || '',
                    message: messageParts.join('\n')
                };
                try {
                    const resp = await fetch('https://api.web3forms.com/submit', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
                        body: JSON.stringify(payload)
                    });
                    const result = await resp.json().catch(() => ({}));
                    if (resp.ok && result && result.success === true) {
                        // Успех: очищаем корзину, обновляем счётчик и страницу корзины, закрываем модалку, показываем подтверждение
                        saveCart([]);
                        renderCart();
                        updateCartBadge();
                        document.removeEventListener('keydown', onEsc);
                        overlay.innerHTML = `
                        <div style="background:#fff;border-radius:14px;max-width:460px;width:100%;padding:32px 24px;box-shadow:0 20px 50px rgba(0,0,0,0.3);text-align:center;">
                            <div style="width:72px;height:72px;margin:0 auto 16px;border-radius:50%;background:#dcfce7;display:flex;align-items:center;justify-content:center;font-size:36px;">✅</div>
                            <h2 style="margin:0 0 8px;font-size:22px;color:#0f172a;">Заявка принята!</h2>
                            <p style="margin:0 0 6px;font-size:15px;color:#334155;line-height:1.6;">Спасибо за заказ на сумму <strong style="color:#dc2626;">${itemsTotal.toLocaleString('ru')} ₽</strong>.</p>
                            <p style="margin:0 0 20px;font-size:15px;color:#334155;line-height:1.6;">Менеджер скоро свяжется с вами по телефону <strong>${draft.phone}</strong> для подтверждения.</p>
                            <p style="margin:0 0 20px;font-size:13px;color:#64748b;">Если возникнут вопросы — звоните: <a href="tel:+78152520074" style="color:#dc2626;font-weight:600;">+7 (8152) 52-00-74</a></p>
                            <button type="button" class="ordSuccessClose" style="width:100%;padding:13px;border:none;border-radius:10px;background:#16a34a;color:#fff;font-size:16px;font-weight:700;cursor:pointer;font-family:inherit;">Отлично, закрыть</button>
                        </div>`;
                        overlay.querySelector('.ordSuccessClose').addEventListener('click', () => overlay.remove());
                        return;
                    }
                    throw new Error('сервер отклонил отправку');
                } catch (e) {
                    // Ошибка сети/сервера: возвращаем кнопку и показываем понятное сообщение
                    btn.disabled = false;
                    btn.textContent = 'Подтвердить заказ';
                    btn.style.opacity = '';
                    btn.style.cursor = 'pointer';
                    if (backBtn) backBtn.disabled = false;
                    errBox.style.display = 'block';
                    errBox.innerHTML = `⚠️ Не удалось отправить заказ (${e.message || 'ошибка сети'}). Попробуйте ещё раз или позвоните нам по телефону: <a href="tel:+78152520074" style="color:#b91c1c;font-weight:700;">+7 (8152) 52-00-74</a>`;
                }
            });
            overlay.querySelector('#ordBackBtn').addEventListener('click', renderForm);
        }

        renderForm();
    };
    console.log('✅ v4.0 Cart & Fav Fixed');

    // ==================== COOKIE-УВЕДОМЛЕНИЕ (все страницы) ====================
    const COOKIE_KEY = 'santehnika_cookies_accepted';
    function acceptCookies() {
        try { localStorage.setItem(COOKIE_KEY, 'true'); } catch (e) {}
        const banner = document.getElementById('cookieBanner');
        if (banner) banner.remove();
    }
    function showCookieModal() {
        if (document.getElementById('cookieModalOverlay')) return;
        const modal = document.createElement('div');
        modal.id = 'cookieModalOverlay';
        modal.className = 'cookie-modal-overlay';
        modal.innerHTML = `
            <div class="cookie-modal">
                <h3 class="cookie-modal__title">🍪 Об использовании файлов cookie</h3>
                <div class="cookie-modal__text">
                    <p>ИП — магазин «Сантехника и Вентиляция» (г. Мурманск, пр-кт Кольский, д. 174, к. 1) использует файлы cookie и локальное хранилище браузера (localStorage) исключительно для технических нужд:</p>
                    <ul>
                        <li>сохранение корзины и избранного в вашем браузере;</li>
                        <li>запоминание принятия данного уведомления;</li>
                        <li>корректное отображение сайта.</li>
                    </ul>
                    <p>Рекламные и аналитические трекеры не используются.</p>
                    <p>При оформлении заказа указанные вами имя и телефон обрабатываются исключительно для связи по вашему заказу в соответствии с ФЗ-152 «О персональных данных».</p>
                </div>
                <button type="button" class="cookie-modal__close">Понятно, закрыть</button>
            </div>`;
        document.body.appendChild(modal);
        modal.querySelector('.cookie-modal__close').addEventListener('click', () => { modal.remove(); acceptCookies(); });
        modal.addEventListener('click', e => { if (e.target === modal) { modal.remove(); acceptCookies(); } });
    }
    (function initCookieBanner() {
        let accepted = false;
        try { accepted = localStorage.getItem(COOKIE_KEY) === 'true'; } catch (e) {}
        if (accepted) return;
        const banner = document.createElement('div');
        banner.id = 'cookieBanner';
        banner.className = 'cookie-banner';
        banner.innerHTML = `
            <div class="cookie-banner__text">Мы используем файлы cookie и хранилище браузера для работы корзины, избранного и корректного отображения сайта. Продолжая пользоваться сайтом, вы соглашаетесь с этим.</div>
            <div class="cookie-banner__actions">
                <button type="button" class="cookie-banner__more">Подробнее</button>
                <button type="button" class="cookie-banner__ok">Хорошо</button>
            </div>`;
        document.body.appendChild(banner);
        banner.querySelector('.cookie-banner__more').addEventListener('click', showCookieModal);
        banner.querySelector('.cookie-banner__ok').addEventListener('click', acceptCookies);
    })();

    // Fallback для страниц без catalog.js (brands.html и т.п.): в выпадающем меню
    // категорий inline-onclick вызывает filterCategory/showAllCategories — эти хуки
    // определяет catalog.js, который на данных страницах не подключён. Здесь они
    // реализованы как переход в каталог с нужным фильтром. На catalog.html
    // catalog.js (ниже в порядке загрузки) перезаписывает их на локальные версии.
    if (typeof window.filterCategory !== 'function') {
        window.filterCategory = slug => {
            window.location.href = 'catalog.html?category=' + encodeURIComponent(slug || 'all');
        };
    }
    if (typeof window.showAllCategories !== 'function') {
        window.showAllCategories = () => { window.location.href = 'catalog.html'; };
    }

    // ==================== РЕЖИМ ПРАВКИ ФОТО (localhost + локальная сеть) ====================
    // Кнопка в футере + горячая клавиша Alt+E. В режиме правки на каждой
    // карточке с живым фото (js/custom-photos.js) появляются кнопки удаления:
    // «✕ Убрать» — только этот артикул, «✕ Все похожие» — все артикулы,
    // использующие те же файлы. Запросы уходят на POST /api/remove-photo
    // (serve.ps1), который принимает их только с localhost/приватных LAN
    // (192.168.*, 10.*, 172.16-31.*) и только с PIN 1234.
    (function () {
        const host = location.hostname;
        const isLocalHost = (host === 'localhost' || host === '127.0.0.1' || host === '[::1]' || host === '::1');
        const isPrivateLAN = /^(192\.168\.\d{1,3}\.\d{1,3}|10\.\d{1,3}\.\d{1,3}\.\d{1,3}|172\.(1[6-9]|2\d|3[01])\.\d{1,3}\.\d{1,3})$/.test(host);
        if (!isLocalHost && !isPrivateLAN) return;

        const PIN_KEY = 'santehnika_edit_pin';
        const PIN_DEFAULT = '1234';
        let active = false;
        let entryBtn = null;

        function getPin(force) {
            if (!force) {
                try {
                    const v = sessionStorage.getItem(PIN_KEY);
                    if (v) return v;
                } catch (e) {}
            } else {
                try { sessionStorage.removeItem(PIN_KEY); } catch (e) {}
            }
            const v = window.prompt('PIN для режима правки фото:', PIN_DEFAULT);
            if (v === null) return null;
            try { sessionStorage.setItem(PIN_KEY, v); } catch (e) {}
            return v;
        }

        function cardId(card) {
            const href = card.getAttribute('href') || '';
            const m = href.match(/[?&]id=([^&#]+)/);
            return m ? decodeURIComponent(m[1]) : '';
        }

        function skuOfCard(card) {
            const id = cardId(card);
            if (id) {
                const p = productsDB[id];
                if (p && p.sku) return String(p.sku).trim();
                return id; // фоллбэк: если товара нет в базе — используем сам id
            }
            return card.getAttribute('data-key') || '';
        }

        function hasCustomPhotos(card) {
            const id = cardId(card);
            if (!id) return false;
            return !!getCustomPhotosList(productsDB[id]);
        }

        function postRemove(sku, allSame, pin) {
            return fetch('/api/remove-photo', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ sku: sku, all_same: allSame, pin: pin })
            }).then(function (r) {
                if (r.status === 403) { const err = new Error('forbidden'); err.forbidden = true; throw err; }
                if (!r.ok) { const err = new Error('http ' + r.status); err.status = r.status; throw err; }
                return r.json();
            });
        }

        function doRemove(card, allSame) {
            const sku = skuOfCard(card);
            if (!sku) { showToast('Не удалось определить артикул товара'); return; }
            let pin = getPin(false);
            if (pin === null) return; // пользователь отменил
            function send(p) {
                postRemove(sku, allSame, p).then(function (result) {
                    markCardDone(card);
                    if (allSame) {
                        showToast('Удалено артикулов: ' + (result.removed || 0) + ', файлов: ' + (result.files || 0));
                    } else {
                        showToast('Фото удалено (артикулов: ' + (result.removed || 0) + ', файлов: ' + (result.files || 0) + ')');
                    }
                }).catch(function (err) {
                    if (err && err.forbidden) {
                        // неверный PIN — спросить заново один раз
                        pin = getPin(true);
                        if (pin === null) return;
                        postRemove(sku, allSame, pin).then(function (result) {
                            markCardDone(card);
                            showToast('Удалено (артикулов: ' + (result.removed || 0) + ', файлов: ' + (result.files || 0) + ')');
                        }).catch(function (err2) {
                            showToast('Ошибка удаления: ' + (err2 && err2.message ? err2.message : err2));
                        });
                    } else {
                        showToast('Ошибка удаления: ' + (err && err.message ? err.message : err));
                    }
                });
            }
            send(pin);
        }

        function markCardDone(card) {
            card.classList.add('photo-edit-done');
            const img = card.querySelector('.product-card__image img, .product-card img');
            if (img) img.style.visibility = 'hidden';
        }
        function refreshEditButtons() {
            if (!active) {
                document.querySelectorAll('.photo-edit-btn').forEach(function (b) { b.remove(); });
                document.querySelectorAll('.product-card.photo-edit-done').forEach(function (c) { c.classList.remove('photo-edit-done'); });
                return;
            }
            document.querySelectorAll('.product-card').forEach(function (card) {
                if (card.querySelector('.photo-edit-btn')) return;
                if (!hasCustomPhotos(card)) return;
                const wrap = document.createElement('div');
                wrap.className = 'photo-edit-btn';
                const b1 = document.createElement('button');
                b1.type = 'button';
                b1.className = 'photo-edit-btn__remove';
                b1.textContent = '✕ Убрать';
                b1.title = 'Удалить фото этого товара (артикул ' + skuOfCard(card) + ')';
                b1.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); doRemove(card, false); });
                const b2 = document.createElement('button');
                b2.type = 'button';
                b2.className = 'photo-edit-btn__remove-all';
                b2.textContent = '✕ Все похожие';
                b2.title = 'Удалить фото у всех товаров, использующих эти же файлы';
                b2.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); doRemove(card, true); });
                wrap.appendChild(b1);
                wrap.appendChild(b2);
                card.appendChild(wrap);
            });
        }

        function setActive(on) {
            active = on;
            document.body.classList.toggle('edit-mode-active', on);
            if (entryBtn) {
                entryBtn.textContent = on ? '🖼 Выйти из правки фото' : '🖼 Режим правки фото';
                entryBtn.classList.toggle('active', on);
            }
            if (on) getPin(false); // спросить PIN сразу, чтобы не прерываться на каждом удалении
            refreshEditButtons();
        }

        function toggle() { setActive(!active); }

        function createEntryButton() {
            const footer = document.querySelector('footer') || document.querySelector('.footer') || document.body;
            entryBtn = document.createElement('button');
            entryBtn.type = 'button';
            entryBtn.className = 'photo-edit-entry';
            entryBtn.textContent = '🖼 Режим правки фото';
            entryBtn.title = 'Режим правки фото (Alt+E). Только для локальной сети.';
            entryBtn.addEventListener('click', toggle);
            footer.appendChild(entryBtn);
        }

        document.addEventListener('keydown', function (e) {
            if (e.altKey && !e.ctrlKey && !e.shiftKey && !e.metaKey &&
                (e.code === 'KeyE' || e.key === 'e' || e.key === 'E' || e.key === 'у' || e.key === 'У')) {
                e.preventDefault();
                toggle();
            }
        });

        // Карточки рендерятся асинхронно (ленивый рендер, фильтры) — следим за DOM
        const mo = new MutationObserver(function () { refreshEditButtons(); });
        mo.observe(document.body, { childList: true, subtree: true });

        createEntryButton();
    })();
});