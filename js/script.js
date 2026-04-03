document.addEventListener("DOMContentLoaded", () => {
    const STORAGE_KEY = "brewed-bliss-cart-v1";
    const DEFAULT_PRODUCT_ID = "black-tea";
    const PRODUCTS = {
        "black-tea": {
            id: "black-tea",
            name: "Чорний чай",
            price: 245,
            unit: "100 г",
            description: "Чорний чай отримують із листя чайного куща після повної ферментації. Завдяки цьому напій має глибокий бурштиновий колір, щільне тіло та виразний аромат. У нашій добірці є як класичні ранкові бленди, так і більш делікатні сорти для спокійного вечірнього заварювання.",
            profile: "Смаковий профіль: насичений, з легкою терпкістю, нотами сухофруктів, меду та шоколаду. Добре поєднується з молоком, медом або прянощами.",
            details: [
                "Температура води: 95–98°C.",
                "Пропорція: 2–3 г на 200 мл.",
                "Час настоювання: 3–4 хвилини.",
                "Фасування: 100 г у герметичному пакеті."
            ],
            gallery: [
                { src: "assets/img/detail-main.jpeg", alt: "Чорний чай у чашці" },
                { src: "assets/img/detail-thumb-1.jpg", alt: "Подача чорного чаю" },
                { src: "assets/img/detail-thumb-2.jpg", alt: "Чорний чай у склянці" },
                { src: "assets/img/detail-thumb-3.jpg", alt: "Чорний чай у чашці зблизька" }
            ]
        },
        "green-herbal-tea": {
            id: "green-herbal-tea",
            name: "Зелений, фруктовий та трав'яні чаї",
            price: 230,
            unit: "100 г",
            description: "Ця категорія зібрана для легких щоденних ритуалів: класичний зелений чай, квіткові купажі, трав'яні збори та фруктові мікси. Напої дають м'яку свіжість, освіжають смак і добре підходять як для ранку, так і для вечора.",
            profile: "Смаковий профіль: свіжа зелень, цитрус, квіти та солодкуватий фруктовий шлейф. Найкраще розкривається при делікатному заварюванні.",
            details: [
                "Температура води: 80–85°C.",
                "Пропорція: 2 г на 200 мл.",
                "Час настоювання: 2–3 хвилини.",
                "Фасування: 100 г, суміш можна заварювати 2–3 рази."
            ],
            gallery: [
                { src: "assets/img/catalog-green.jpg", alt: "Зелений та трав'яний чай" },
                { src: "assets/img/catalog-black.jpg", alt: "Листяний чай у каталозі" },
                { src: "assets/img/catalog-matcha.jpg", alt: "Пудровий зелений чай" }
            ]
        },
        matcha: {
            id: "matcha",
            name: "Матча",
            price: 320,
            unit: "80 г",
            description: "Матча виготовляється з ніжних листків тенча, які висушують і перемелюють до тонкого порошку. Вона підходить для класичного японського способу заварювання, матча-лате, смузі та десертів. Напій дає тривалу, м'яку бадьорість без різкого піку.",
            profile: "Смаковий профіль: вершковий, трав'яний, з природною солодкістю та легкою умамі-нотою. Ідеальна для лате та кондитерських рецептів.",
            details: [
                "Температура води: 75–80°C.",
                "Пропорція: 1–2 г на 70 мл.",
                "Збивання вінчиком: 20–30 секунд до легкої піни.",
                "Фасування: 80 г у банці з кришкою."
            ],
            gallery: [
                { src: "assets/img/catalog-matcha.jpg", alt: "Матча у чашці" },
                { src: "assets/img/catalog-green.jpg", alt: "Зелений чай для заварювання" },
                { src: "assets/img/catalog-black.jpg", alt: "Чайне листя у каталозі" }
            ]
        },
        arabica: {
            id: "arabica",
            name: "Арабіка",
            price: 410,
            unit: "250 г",
            description: "Арабіка дає м'який і збалансований профіль з природною солодкістю та приємною кислинкою. Ми пропонуємо зерно для фільтра, турки та автоматичних кавомашин, щоб можна було обрати свій формат без компромісів у свіжості.",
            profile: "Смаковий профіль: карамель, горіх, молочний шоколад і легка цитрусова свіжість. Підходить для щоденного заварювання.",
            details: [
                "Рекомендований помел: середній для фільтра, дрібний для турки.",
                "Пропорція: 16 г на 250 мл води.",
                "Оптимальний спосіб: воронка, френч-прес або еспресо-машина.",
                "Фасування: 250 г у пакеті з дегазаційним клапаном."
            ],
            gallery: [
                { src: "assets/img/catalog-arabica.jpg", alt: "Арабіка у зернах" },
                { src: "assets/img/catalog-espresso.jpg", alt: "Чашка еспресо" },
                { src: "assets/img/catalog-robusta.jpg", alt: "Кава у зернах робуста" }
            ]
        },
        robusta: {
            id: "robusta",
            name: "Робуста",
            price: 360,
            unit: "250 г",
            description: "Робуста має щільніше тіло, вище природне вміст кофеїну та яскравішу гірчинку. Її часто обирають для міцного еспресо або сумішей, де потрібна виразна крема й насичений післясмак.",
            profile: "Смаковий профіль: темний шоколад, спеції, деревні ноти та довгий міцний післясмак. Влучний варіант для ранкового еспресо.",
            details: [
                "Рекомендований помел: дрібний для еспресо та турки.",
                "Пропорція: 17 г на подвійну порцію еспресо.",
                "Добре працює в сумішах для молочних напоїв.",
                "Фасування: 250 г у пакеті з дегазаційним клапаном."
            ],
            gallery: [
                { src: "assets/img/catalog-robusta.jpg", alt: "Робуста у зернах" },
                { src: "assets/img/catalog-espresso.jpg", alt: "Кава еспресо" },
                { src: "assets/img/catalog-arabica.jpg", alt: "Кава арабіка у зернах" }
            ]
        },
        espresso: {
            id: "espresso",
            name: "Еспресо",
            price: 295,
            unit: "250 г",
            description: "Еспресо-бленд створений для короткого, інтенсивного напою з густою кремою та збалансованою міцністю. Він добре працює і в чистому вигляді, і як база для капучино чи лате, де кава не губиться за молоком.",
            profile: "Смаковий профіль: щільний, шоколадно-горіховий, з делікатною карамеллю та виразною солодкістю в післясмаку.",
            details: [
                "Рекомендований помел: під еспресо-машину або гейзер.",
                "Пропорція: 18 г на 36–40 г напою.",
                "Час екстракції: 25–30 секунд.",
                "Фасування: 250 г, обсмаження під еспресо."
            ],
            gallery: [
                { src: "assets/img/catalog-espresso.jpg", alt: "Еспресо у чашці" },
                { src: "assets/img/catalog-arabica.jpg", alt: "Зерна арабіки" },
                { src: "assets/img/catalog-robusta.jpg", alt: "Зерна робусти" }
            ]
        }
    };

    const state = {
        cart: loadCart(),
        checkoutMessage: "",
        cartUi: null
    };

    const cartButton = document.querySelector(".cart");
    const badge = document.querySelector(".cart-badge");

    initProductPage();
    initCartUi();
    syncCartUi();

    function initProductPage() {
        const detailRoot = document.querySelector("[data-product-detail]");
        if (!detailRoot) {
            return;
        }

        const params = new URLSearchParams(window.location.search);
        const productId = params.get("product");
        const product = PRODUCTS[productId] || PRODUCTS[DEFAULT_PRODUCT_ID];
        const mainImage = detailRoot.querySelector("[data-detail-main]");
        const thumbs = detailRoot.querySelector("[data-detail-thumbs]");
        const name = detailRoot.querySelector("[data-product-name]");
        const price = detailRoot.querySelector("[data-product-price]");
        const unit = detailRoot.querySelector("[data-product-unit]");
        const description = detailRoot.querySelector("[data-product-description]");
        const profile = detailRoot.querySelector("[data-product-profile]");
        const details = detailRoot.querySelector("[data-product-details]");
        const status = detailRoot.querySelector("[data-order-status]");
        const addToCartButton = detailRoot.querySelector("[data-add-to-cart]");

        document.title = `Brewed Bliss — ${product.name}`;
        name.textContent = product.name;
        price.textContent = formatPrice(product.price);
        unit.textContent = product.unit;
        description.textContent = product.description;
        profile.textContent = product.profile;
        details.innerHTML = product.details.map((item) => `<li>${item}</li>`).join("");

        renderGallery(mainImage, thumbs, product.gallery);

        addToCartButton.addEventListener("click", () => {
            addToCart(product.id);
            status.textContent = `${product.name} додано до кошика. Можна оформити замовлення у кошику.`;
        });
    }

    function renderGallery(mainImage, thumbsContainer, gallery) {
        if (!mainImage || !thumbsContainer || !Array.isArray(gallery) || gallery.length === 0) {
            return;
        }

        let selectedIndex = 0;

        const renderThumbs = () => {
            const activeImage = gallery[selectedIndex];
            mainImage.src = activeImage.src;
            mainImage.alt = activeImage.alt;

            thumbsContainer.innerHTML = gallery.map((image, index) => {
                const activeClass = index === selectedIndex ? " is-active" : "";
                return `
                    <button class="thumb-btn${activeClass}" type="button" data-thumb-index="${index}" aria-label="Показати фото товару ${index + 1}">
                        <img src="${image.src}" alt="${image.alt}">
                    </button>
                `;
            }).join("");
        };

        renderThumbs();

        thumbsContainer.addEventListener("click", (event) => {
            const button = event.target.closest("[data-thumb-index]");
            if (!button) {
                return;
            }

            selectedIndex = Number(button.dataset.thumbIndex);
            renderThumbs();
        });
    }

    function initCartUi() {
        if (!cartButton) {
            return;
        }

        const overlay = document.createElement("div");
        overlay.className = "cart-overlay";
        overlay.innerHTML = `
            <aside class="cart-panel" role="dialog" aria-modal="true" aria-labelledby="cart-title">
                <div class="cart-panel-header">
                    <div>
                        <p class="cart-panel-kicker">Кошик</p>
                        <h2 id="cart-title">Ваше замовлення</h2>
                    </div>
                    <button class="cart-panel-close" type="button" data-cart-close aria-label="Закрити кошик">&times;</button>
                </div>
                <div class="cart-items" data-cart-items></div>
                <p class="cart-empty is-hidden" data-cart-empty>У кошику ще немає товарів. Відкрийте каталог і додайте позиції для оформлення.</p>
                <p class="checkout-message is-hidden" data-checkout-message aria-live="polite"></p>
                <div class="cart-summary is-hidden" data-cart-summary>
                    <div class="cart-total-row">
                        <span>Разом</span>
                        <strong data-cart-total></strong>
                    </div>
                    <form class="checkout-form" data-checkout-form>
                        <label class="checkout-field">
                            <span>Ім'я</span>
                            <input type="text" name="name" placeholder="Ваше ім'я" required>
                        </label>
                        <label class="checkout-field">
                            <span>Телефон</span>
                            <input type="tel" name="phone" placeholder="+38 0XX XXX XX XX" required>
                        </label>
                        <label class="checkout-field">
                            <span>Коментар до замовлення</span>
                            <textarea name="comment" placeholder="Наприклад, потрібен помел під турку"></textarea>
                        </label>
                        <button class="checkout-btn" type="submit">Оформити замовлення</button>
                    </form>
                </div>
            </aside>
        `;

        document.body.append(overlay);

        state.cartUi = {
            overlay,
            items: overlay.querySelector("[data-cart-items]"),
            empty: overlay.querySelector("[data-cart-empty]"),
            summary: overlay.querySelector("[data-cart-summary]"),
            total: overlay.querySelector("[data-cart-total]"),
            form: overlay.querySelector("[data-checkout-form]"),
            message: overlay.querySelector("[data-checkout-message]")
        };

        cartButton.setAttribute("aria-haspopup", "dialog");
        cartButton.setAttribute("aria-expanded", "false");

        cartButton.addEventListener("click", () => {
            if (overlay.classList.contains("is-open")) {
                closeCart();
                return;
            }

            openCart();
        });

        overlay.addEventListener("click", (event) => {
            if (event.target === overlay || event.target.closest("[data-cart-close]")) {
                closeCart();
            }
        });

        state.cartUi.items.addEventListener("click", (event) => {
            const button = event.target.closest("[data-cart-action]");
            if (!button) {
                return;
            }

            const productId = button.dataset.productId;
            const action = button.dataset.cartAction;
            const existingItem = state.cart.find((item) => item.id === productId);

            if (!existingItem) {
                return;
            }

            if (action === "increase") {
                existingItem.quantity += 1;
            } else if (action === "decrease") {
                existingItem.quantity -= 1;
            } else if (action === "remove") {
                existingItem.quantity = 0;
            }

            state.checkoutMessage = "";
            state.cart = state.cart.filter((item) => item.quantity > 0);
            persistCart();
            syncCartUi();
        });

        state.cartUi.form.addEventListener("submit", (event) => {
            event.preventDefault();

            if (getResolvedCartItems().length === 0) {
                return;
            }

            const formData = new FormData(state.cartUi.form);
            const customerName = String(formData.get("name") || "").trim();

            state.checkoutMessage = customerName
                ? `Замовлення оформлено. Дякуємо, ${customerName}, ми зв'яжемося з вами для підтвердження.`
                : "Замовлення оформлено. Ми зв'яжемося з вами для підтвердження.";

            state.cart = [];
            state.cartUi.form.reset();
            persistCart();
            syncCartUi();
        });

        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape") {
                closeCart();
            }
        });
    }

    function syncCartUi() {
        updateBadge();
        renderCartItems();
    }

    function renderCartItems() {
        if (!state.cartUi) {
            return;
        }

        const items = getResolvedCartItems();
        const total = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

        state.cartUi.items.innerHTML = items.map(({ product, quantity }) => {
            const itemTotal = product.price * quantity;
            return `
                <article class="cart-item">
                    <img class="cart-item-image" src="${product.gallery[0].src}" alt="${product.gallery[0].alt}">
                    <div class="cart-item-info">
                        <div class="cart-item-main">
                            <div>
                                <h3>${product.name}</h3>
                                <p class="cart-item-meta">${formatPrice(product.price)} / ${product.unit}</p>
                            </div>
                            <strong class="cart-item-total">${formatPrice(itemTotal)}</strong>
                        </div>
                        <div class="cart-item-controls">
                            <button class="qty-btn" type="button" data-cart-action="decrease" data-product-id="${product.id}" aria-label="Зменшити кількість">-</button>
                            <span class="cart-item-count">${quantity}</span>
                            <button class="qty-btn" type="button" data-cart-action="increase" data-product-id="${product.id}" aria-label="Збільшити кількість">+</button>
                            <button class="cart-remove" type="button" data-cart-action="remove" data-product-id="${product.id}">Видалити</button>
                        </div>
                    </div>
                </article>
            `;
        }).join("");

        state.cartUi.total.textContent = formatPrice(total);
        state.cartUi.empty.classList.toggle("is-hidden", items.length > 0);
        state.cartUi.summary.classList.toggle("is-hidden", items.length === 0);

        if (state.checkoutMessage) {
            state.cartUi.message.textContent = state.checkoutMessage;
            state.cartUi.message.classList.remove("is-hidden");
        } else {
            state.cartUi.message.textContent = "";
            state.cartUi.message.classList.add("is-hidden");
        }
    }

    function addToCart(productId) {
        const existingItem = state.cart.find((item) => item.id === productId);
        state.checkoutMessage = "";

        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            state.cart.push({ id: productId, quantity: 1 });
        }

        persistCart();
        syncCartUi();
        openCart();
    }

    function openCart() {
        if (!state.cartUi) {
            return;
        }

        state.cartUi.overlay.classList.add("is-open");
        cartButton.classList.add("is-active");
        cartButton.setAttribute("aria-expanded", "true");
    }

    function closeCart() {
        if (!state.cartUi) {
            return;
        }

        state.cartUi.overlay.classList.remove("is-open");
        cartButton.classList.remove("is-active");
        cartButton.setAttribute("aria-expanded", "false");
    }

    function updateBadge() {
        if (!badge) {
            return;
        }

        const count = state.cart.reduce((sum, item) => sum + item.quantity, 0);
        badge.textContent = count > 0 ? String(count) : "";
        badge.classList.toggle("is-visible", count > 0);
        badge.setAttribute("aria-hidden", count > 0 ? "false" : "true");
    }

    function getResolvedCartItems() {
        return state.cart
            .map((item) => ({
                product: PRODUCTS[item.id],
                quantity: item.quantity
            }))
            .filter(({ product, quantity }) => product && quantity > 0);
    }

    function persistCart() {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(state.cart));
        } catch (error) {
            console.error("Не вдалося зберегти кошик.", error);
        }
    }

    function loadCart() {
        try {
            const rawValue = localStorage.getItem(STORAGE_KEY);
            if (!rawValue) {
                return [];
            }

            const parsed = JSON.parse(rawValue);
            if (!Array.isArray(parsed)) {
                return [];
            }

            return parsed
                .map((item) => ({
                    id: String(item.id),
                    quantity: Number(item.quantity)
                }))
                .filter((item) => PRODUCTS[item.id] && Number.isFinite(item.quantity) && item.quantity > 0);
        } catch (error) {
            console.error("Не вдалося прочитати кошик.", error);
            return [];
        }
    }

    function formatPrice(value) {
        return `${value} грн`;
    }
});
