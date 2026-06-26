/* ==========================================================================
   KegBuddy Storefront Interactivity & State Management - DTC Theme
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================
    // State Variables
    // ==========================================
    let cart = [];
    
    // Customizer size configuration prices & copy
    const sizeConfig = {
        '2l': {
            name: "2L Beholdersæt",
            basePrice: 599,
            oldPrice: 899,
            discount: "Spar 33%",
            desc: "Perfekt til den lille tur, picnic, strandtur eller som personlig beholder. Let at have med i rygsækken.",
            image: "assets/keg_hero.png"
        },
        '4l': {
            name: "4L Beholdersæt",
            basePrice: 749,
            oldPrice: 1099,
            discount: "Spar 32%",
            desc: "Det stærke mellemvalg til forfest, kollegie, camping og mindre grupper. Den perfekte balance mellem størrelse og volumen.",
            image: "assets/keg_hero.png"
        },
        '5l': {
            name: "5L Beholdersæt",
            basePrice: 899,
            oldPrice: 1299,
            discount: "Spar 31%",
            desc: "Til campen, festivalen, sommerfesten og de gange hvor der skal deles. Festens absolutte midtpunkt.",
            image: "assets/keg_hero.png"
        }
    };
    
    let activeSize = '4l'; // Default selected size in customizer
    let customizerTotal = sizeConfig[activeSize].basePrice;
    
    // Mixer State Variables
    let mixerSelectedDrink = 'gt';
    let mixerSelectedSize = '4l';
    
    // ==========================================
    // Drink Mixer Recipes Data (Scalable)
    // ==========================================
    const drinkRecipes = {
        gt: {
            name: "Gin & Tonic",
            desc: "Klassikeren over dem alle. Boblende, forfriskende og utrolig nem at blande til forfesten eller sommerhyggen.",
            color: "linear-gradient(0deg, rgba(0, 243, 255, 0.45) 0%, rgba(255, 255, 255, 0.1) 100%)",
            scaling: {
                '2l': [
                    { name: "Gin", amount: "0.5 Liter (ca. 0.7 flaske)" },
                    { name: "Tonic", amount: "1.5 Liter (1 stor flaske)" },
                    { name: "Frisk Lime", amount: "2 stk (presset let)" }
                ],
                '4l': [
                    { name: "Gin", amount: "1.0 Liter (ca. 1.4 flaske)" },
                    { name: "Tonic", amount: "3.0 Liter (2 store flasker)" },
                    { name: "Frisk Lime", amount: "3 stk (i både)" }
                ],
                '5l': [
                    { name: "Gin", amount: "1.25 Liter (ca. 1.8 flaske)" },
                    { name: "Tonic", amount: "3.75 Liter (ca. 2.5 store flasker)" },
                    { name: "Frisk Lime", amount: "4 stk (i skiver)" }
                ]
            }
        },
        lm: {
            name: "Frisk Lemonade (Alkoholfri)",
            desc: "Syrlig, sød og super frisk. Den perfekte forfriskning til en varm picnic, strandtur eller som et alkoholfrit fest-alternativ.",
            color: "linear-gradient(0deg, rgba(234, 255, 0, 0.7) 0%, rgba(255, 240, 100, 0.3) 100%)",
            scaling: {
                '2l': [
                    { name: "Presset Citronsaft", amount: "0.4 Liter (ca. 8 citroner)" },
                    { name: "Sukkersirup (Simple Syrup)", amount: "0.4 Liter" },
                    { name: "Vand / Danskvand med brus", amount: "1.2 Liter" }
                ],
                '4l': [
                    { name: "Presset Citronsaft", amount: "0.8 Liter (ca. 16 citroner)" },
                    { name: "Sukkersirup (Simple Syrup)", amount: "0.8 Liter" },
                    { name: "Vand / Danskvand med brus", amount: "2.4 Liter" }
                ],
                '5l': [
                    { name: "Presset Citronsaft", amount: "1.0 Liter (ca. 20 citroner)" },
                    { name: "Sukkersirup (Simple Syrup)", amount: "1.0 Liter" },
                    { name: "Vand / Danskvand med brus", amount: "3.0 Liter" }
                ]
            }
        },
        rc: {
            name: "Rom & Cola Classic",
            desc: "En uundgåelig party-banger. Sød, klassisk og nem at mikse på få sekunder til kollegiet eller forfesten.",
            color: "linear-gradient(0deg, rgba(54, 28, 7, 0.95) 0%, rgba(115, 68, 30, 0.7) 100%)",
            scaling: {
                '2l': [
                    { name: "Lys eller Mørk Rom", amount: "0.5 Liter (ca. 0.7 flaske)" },
                    { name: "Cola (f.eks. Coca-Cola)", amount: "1.5 Liter (1 stor flaske)" },
                    { name: "Citron / Lime", amount: "1 stk (i både)" }
                ],
                '4l': [
                    { name: "Lys eller Mørk Rom", amount: "1.0 Liter (ca. 1.4 flaske)" },
                    { name: "Cola (f.eks. Coca-Cola)", amount: "3.0 Liter (2 store flasker)" },
                    { name: "Citron / Lime", amount: "2 stk (presset let)" }
                ],
                '5l': [
                    { name: "Lys eller Mørk Rom", amount: "1.25 Liter (ca. 1.8 flasker)" },
                    { name: "Cola (f.eks. Coca-Cola)", amount: "3.75 Liter (ca. 2.5 store flasker)" },
                    { name: "Citron / Lime", amount: "2 stk (i skiver)" }
                ]
            }
        },
        is: {
            name: "Hjemmelavet Fersken Iste (Alkoholfri)",
            desc: "En uimodståelig tørstslukker. Sødmen fra fersken kombineret med den milde smag af sort te holder dig frisk under solen.",
            color: "linear-gradient(0deg, rgba(212, 110, 50, 0.8) 0%, rgba(255, 170, 90, 0.4) 100%)",
            scaling: {
                '2l': [
                    { name: "Brygget Sort Te (afkølet)", amount: "0.8 Liter" },
                    { name: "Fersken Juice / Sirup", amount: "0.4 Liter" },
                    { name: "Koldt Vand", amount: "0.8 Liter" },
                    { name: "Friske Mynteblade", amount: "1 lille håndfuld" }
                ],
                '4l': [
                    { name: "Brygget Sort Te (afkølet)", amount: "1.6 Liter" },
                    { name: "Fersken Juice / Sirup", amount: "0.8 Liter" },
                    { name: "Koldt Vand", amount: "1.6 Liter" },
                    { name: "Friske Mynteblade", amount: "1 håndfuld" }
                ],
                '5l': [
                    { name: "Brygget Sort Te (afkølet)", amount: "2.0 Liter" },
                    { name: "Fersken Juice / Sirup", amount: "1.0 Liter" },
                    { name: "Koldt Vand", amount: "2.0 Liter" },
                    { name: "Friske Mynteblade", amount: "2 store håndfulde" }
                ]
            }
        }
    };

    // ==========================================
    // DOM Elements
    // ==========================================
    
    // Gallery Elements
    const mainImages = document.querySelectorAll('.main-product-image');
    const thumbBtns = document.querySelectorAll('.thumb-btn');
    
    // Customizer Elements
    const addonItems = document.querySelectorAll('.addon-item.active-selectable');
    const customizerSizeTabs = document.querySelectorAll('.size-tab-btn');
    const customizerTotalPriceEl = document.getElementById('customizer-total-price');
    const customizerOldPriceEl = document.getElementById('customizer-old-price');
    const customizerDiscountEl = document.getElementById('customizer-discount');
    const customizerSizeDescEl = document.getElementById('customizer-size-desc');
    const customizerBaseTitleEl = document.getElementById('customizer-base-title');
    const customizerBasePriceEl = document.getElementById('customizer-base-price');
    const addToCartBtn = document.getElementById('add-to-cart-btn');
    const customizerLiveImg = document.getElementById('customizer-live-img');
    
    // Cart Elements
    const cartOverlay = document.getElementById('cart-overlay');
    const cartDrawer = document.getElementById('cart-drawer');
    const openCartBtn = document.getElementById('open-cart-btn');
    const closeCartBtn = document.getElementById('close-cart-btn');
    const cartItemsContainer = document.getElementById('cart-items-container');
    const cartTotalPriceEl = document.getElementById('cart-total-price');
    const cartBadgeCountEl = document.getElementById('cart-badge-count');
    const checkoutBtn = document.getElementById('checkout-btn');
    
    // Checkout Elements
    const checkoutOverlay = document.getElementById('checkout-overlay');
    const checkoutModal = document.getElementById('checkout-modal');
    const closeModalBtn = document.getElementById('close-modal-btn');
    const checkoutSteps = document.querySelectorAll('.checkout-step');
    
    // Checkout Step 1: Details
    const deliveryForm = document.getElementById('delivery-form');
    const stepDetails = document.getElementById('step-details');
    
    // Checkout Step 2: Payment
    const stepPayment = document.getElementById('step-payment');
    const paymentOptions = document.querySelectorAll('.payment-option');
    const paymentForms = document.querySelectorAll('.simulated-payment-form');
    const paymentSummaryTotal = document.getElementById('payment-summary-total');
    const btnPaymentAmount = document.getElementById('btn-payment-amount');
    const completePaymentBtn = document.getElementById('complete-payment-btn');
    const backToDetailsBtn = document.getElementById('back-to-details-btn');
    
    // Checkout Step 3: Success & Tracking
    const stepSuccess = document.getElementById('step-success');
    const successEmailEl = document.getElementById('success-email');
    const simulatedOrderIdEl = document.getElementById('simulated-order-id');
    const closeSuccessBtn = document.getElementById('close-success-btn');
    
    // Tracker elements
    const trackPacking = document.getElementById('track-packing');
    const trackShipped = document.getElementById('track-shipped');
    const trackDelivered = document.getElementById('track-delivered');
    
    // FAQ Elements
    const faqQuestions = document.querySelectorAll('.faq-question');

    // Cocktail Mixer Elements
    const mixerTabBtns = document.querySelectorAll('.mixer-tab-btn');
    const mixerSizeBtns = document.querySelectorAll('.mixer-size-btn');
    const liquidFill = document.getElementById('liquid-level');
    const mixerCocktailName = document.getElementById('mixer-cocktail-name');
    const mixerCocktailDesc = document.getElementById('mixer-cocktail-desc');
    const mixerIngredients = document.getElementById('mixer-ingredients');
    const recipeCapacityHeader = document.getElementById('recipe-capacity-header');
    
    // External Size Select Triggers (Sizes section)
    const sizeSelectTriggers = document.querySelectorAll('.size-select-trigger');

    // ==========================================
    // 1. Gallery Image Switcher
    // ==========================================
    thumbBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            thumbBtns.forEach(b => b.classList.remove('active'));
            mainImages.forEach(img => img.classList.remove('active'));
            
            btn.classList.add('active');
            const targetSrc = btn.getAttribute('data-img');
            
            mainImages.forEach(img => {
                const imgSrc = img.getAttribute('src');
                if (imgSrc === targetSrc) {
                    img.classList.add('active');
                }
            });
        });
    });

    // ==========================================
    // 2. Interactive Drink Mixer (Drink + Size parameters)
    // ==========================================
    mixerTabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            mixerTabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            mixerSelectedDrink = btn.getAttribute('data-cocktail');
            renderMixerRecipe();
        });
    });

    mixerSizeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            mixerSizeBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            mixerSelectedSize = btn.getAttribute('data-mixer-size');
            renderMixerRecipe();
        });
    });

    function renderMixerRecipe() {
        const recipe = drinkRecipes[mixerSelectedDrink];
        if (!recipe) return;
        
        // 1. Trigger filling animation based on selected size (liquid height scaled)
        liquidFill.style.height = '0%';
        
        setTimeout(() => {
            liquidFill.style.background = recipe.color;
            
            // Set visually scaling levels representing 2L, 4L, and 5L
            let visualHeight = '80%'; // 4L default
            if (mixerSelectedSize === '2l') visualHeight = '50%';
            if (mixerSelectedSize === '5l') visualHeight = '95%';
            
            liquidFill.style.height = visualHeight;
        }, 150);
        
        // 2. Populate information
        mixerCocktailName.textContent = recipe.name;
        mixerCocktailDesc.textContent = recipe.desc;
        
        const friendlyCapacity = mixerSelectedSize === '2l' ? '2 Liter (ca. 13 glas)' : mixerSelectedSize === '4l' ? '4 Liter (ca. 26 glas)' : '5 Liter (ca. 33 glas)';
        recipeCapacityHeader.textContent = `Vejledende ingredienser til ${friendlyCapacity}:`;
        
        // 3. Render scaled ingredients
        mixerIngredients.innerHTML = '';
        const ingredientsList = recipe.scaling[mixerSelectedSize];
        ingredientsList.forEach(ing => {
            const li = document.createElement('li');
            li.innerHTML = `
                <span>${ing.name}</span>
                <span>${ing.amount}</span>
            `;
            mixerIngredients.appendChild(li);
        });
    }

    // Load initial mixer setup
    renderMixerRecipe();

    // ==========================================
    // 3. Customizer Configurator (Sizes + Addons)
    // ==========================================
    
    // Sizes selector triggers inside customizer
    customizerSizeTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const sizeVal = tab.getAttribute('data-size-val');
            selectCustomizerSize(sizeVal);
        });
    });

    function selectCustomizerSize(sizeVal) {
        activeSize = sizeVal;
        
        // Update active class on selector buttons
        customizerSizeTabs.forEach(tab => {
            tab.classList.remove('active');
            if (tab.getAttribute('data-size-val') === sizeVal) {
                tab.classList.add('active');
            }
        });
        
        // Load size properties
        const config = sizeConfig[sizeVal];
        customizerSizeDescEl.textContent = config.desc;
        customizerBaseTitleEl.textContent = `KegBuddy® ${sizeVal.toUpperCase()} Beholdersæt`;
        customizerBasePriceEl.textContent = `${config.basePrice} kr.`;
        customizerOldPriceEl.textContent = `${config.oldPrice} kr.`;
        customizerDiscountEl.textContent = config.discount;
        
        // Re-calculate price
        calculateCustomizerPrice();
        updateCustomizerPreview();
    }

    // Set initial size
    selectCustomizerSize('4l');

    // Addons checkbox toggles
    addonItems.forEach(item => {
        item.addEventListener('click', () => {
            item.classList.toggle('checked');
            updateCustomizerPreview();
            calculateCustomizerPrice();
        });
    });

    function calculateCustomizerPrice() {
        const base = sizeConfig[activeSize].basePrice;
        let extraCost = 0;
        addonItems.forEach(item => {
            if (item.classList.contains('checked')) {
                extraCost += parseInt(item.getAttribute('data-price'));
            }
        });
        
        customizerTotal = base + extraCost;
        customizerTotalPriceEl.textContent = `${customizerTotal} kr.`;
    }

    function updateCustomizerPreview() {
        const isCO2Checked = document.getElementById('co2-addon').classList.contains('checked');
        const isCleanChecked = document.getElementById('cleaning-addon').classList.contains('checked');
        
        if (isCO2Checked && isCleanChecked) {
            customizerLiveImg.src = 'assets/keg_detail.png';
        } else if (isCO2Checked) {
            customizerLiveImg.src = 'assets/keg_detail.png';
        } else if (isCleanChecked) {
            customizerLiveImg.src = 'assets/keg_fridge.png';
        } else {
            customizerLiveImg.src = 'assets/keg_hero.png';
        }
    }

    // Scroll & Select size from external sections (Sizes card click)
    sizeSelectTriggers.forEach(trigger => {
        trigger.addEventListener('click', (e) => {
            const sizeVal = trigger.getAttribute('data-size');
            selectCustomizerSize(sizeVal);
        });
    });

    // ==========================================
    // 4. Cart Operations
    // ==========================================
    openCartBtn.addEventListener('click', openCart);
    closeCartBtn.addEventListener('click', closeCart);
    cartOverlay.addEventListener('click', closeCart);

    function openCart() {
        renderCart();
        cartDrawer.classList.add('active');
        cartOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeCart() {
        cartDrawer.classList.remove('active');
        cartOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }

    addToCartBtn.addEventListener('click', () => {
        let options = [];
        addonItems.forEach(item => {
            if (item.classList.contains('checked')) {
                options.push(item.getAttribute('data-name'));
            }
        });
        
        const sizeLabel = activeSize.toUpperCase();
        const subtext = options.length > 0 
            ? `Konfiguration: ${sizeLabel} Beholder (Tom) + ${options.join(' + ')}`
            : `Konfiguration: ${sizeLabel} Beholder (Tom) alene`;
            
        const cartItem = {
            id: Date.now(),
            name: `KegBuddy® ${sizeLabel} Drikkebeholder`,
            subtitle: subtext,
            price: customizerTotal,
            image: 'assets/keg_hero.png'
        };
        
        cart.push(cartItem);
        updateCartBadge();
        openCart();
    });

    function updateCartBadge() {
        cartBadgeCountEl.textContent = cart.length;
        if (cart.length > 0) {
            cartBadgeCountEl.style.display = 'flex';
        } else {
            cartBadgeCountEl.style.display = 'none';
        }
    }

    function renderCart() {
        cartItemsContainer.innerHTML = '';
        
        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<p class="empty-cart-text">Din kurv er tom.</p>';
            cartTotalPriceEl.textContent = '0 kr.';
            checkoutBtn.disabled = true;
            checkoutBtn.style.opacity = '0.5';
            checkoutBtn.style.cursor = 'not-allowed';
            return;
        }

        checkoutBtn.disabled = false;
        checkoutBtn.style.opacity = '1';
        checkoutBtn.style.cursor = 'pointer';
        
        let cartTotal = 0;
        
        cart.forEach(item => {
            cartTotal += item.price;
            
            const itemEl = document.createElement('div');
            itemEl.className = 'cart-item-ui';
            itemEl.innerHTML = `
                <img src="${item.image}" alt="KegBuddy" class="cart-item-img">
                <div class="cart-item-details">
                    <h4 class="cart-item-title">${item.name}</h4>
                    <span class="cart-item-subtitle">${item.subtitle}</span>
                    <span class="cart-item-price">${item.price} kr.</span>
                </div>
                <button class="remove-cart-item" data-id="${item.id}">Fjern</button>
            `;
            cartItemsContainer.appendChild(itemEl);
        });
        
        cartTotalPriceEl.textContent = `${cartTotal} kr.`;
        
        const removeButtons = document.querySelectorAll('.remove-cart-item');
        removeButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const itemId = parseInt(e.target.getAttribute('data-id'));
                cart = cart.filter(item => item.id !== itemId);
                updateCartBadge();
                renderCart();
            });
        });
    }

    // ==========================================
    // 5. Checkout Modal & Order Tracking Simulation
    // ==========================================
    checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) return;
        closeCart();
        
        const totalAmount = cart.reduce((sum, item) => sum + item.price, 0);
        paymentSummaryTotal.textContent = `${totalAmount} kr.`;
        btnPaymentAmount.textContent = `${totalAmount} kr.`;
        
        checkoutOverlay.classList.add('active');
        checkoutModal.classList.add('active');
        document.body.style.overflow = 'hidden';
        
        showCheckoutStep('step-details');
    });

    closeModalBtn.addEventListener('click', closeCheckout);
    checkoutOverlay.addEventListener('click', closeCheckout);
    closeSuccessBtn.addEventListener('click', closeCheckout);

    function closeCheckout() {
        checkoutOverlay.classList.remove('active');
        checkoutModal.classList.remove('active');
        document.body.style.overflow = '';
        
        if (stepSuccess.classList.contains('active')) {
            cart = [];
            updateCartBadge();
            resetCheckoutSteps();
        }
    }

    function showCheckoutStep(stepId) {
        checkoutSteps.forEach(step => {
            step.classList.remove('active');
        });
        document.getElementById(stepId).classList.add('active');
    }

    function resetCheckoutSteps() {
        checkoutSteps.forEach(step => {
            step.classList.remove('active');
        });
        stepDetails.classList.add('active');
        
        // Reset success tracker states
        trackPacking.className = 'tracker-step-item current';
        trackPacking.querySelector('.step-bullet').innerHTML = '<div class="bullet-loading-spinner"></div>';
        trackPacking.querySelector('h4').textContent = 'Pakkes og kvalitetssikres';
        trackPacking.querySelector('.step-time').textContent = 'I gang';
        trackPacking.querySelector('.step-time').className = 'step-time';
        trackPacking.querySelector('.step-desc').textContent = 'Taphane og tætninger kontrolleres. Pakkes i slagfast beskyttelsespap.';
        
        trackShipped.className = 'tracker-step-item';
        trackShipped.querySelector('.step-bullet').innerHTML = '<span class="bullet-number">3</span>';
        trackShipped.querySelector('h4').textContent = 'Klar til afhentning af GLS';
        trackShipped.querySelector('.step-time').textContent = 'Forventes om et par timer';
        trackShipped.querySelector('.step-desc').textContent = 'Pakkelabel printes, og pakken lægges i GLS-afsendelsesburet.';
        
        trackDelivered.className = 'tracker-step-item';
        trackDelivered.querySelector('.step-bullet').innerHTML = '<span class="bullet-number">4</span>';
        trackDelivered.querySelector('h4').textContent = 'Leveret i din GLS Pakkeshop';
        trackDelivered.querySelector('.step-time').textContent = 'Forventes i morgen';
        trackDelivered.querySelector('.step-desc').textContent = 'Hent din KegBuddy og gør klar til at blande drinks!';
    }

    // Step 1 Form Submission
    deliveryForm.addEventListener('submit', (e) => {
        e.preventDefault();
        showCheckoutStep('step-payment');
    });

    // Step 2 Payment Toggles
    paymentOptions.forEach(option => {
        option.addEventListener('click', () => {
            paymentOptions.forEach(o => o.classList.remove('selected'));
            option.classList.add('selected');
            
            const targetFormId = option.id === 'pay-mobilepay' ? 'form-mobilepay' : 'form-card';
            paymentForms.forEach(form => {
                form.classList.remove('active');
                if (form.id === targetFormId) {
                    form.classList.add('active');
                }
            });
        });
    });

    backToDetailsBtn.addEventListener('click', () => {
        showCheckoutStep('step-details');
    });

    // Step 2 Payment Complete - Triggers Order Simulation
    completePaymentBtn.addEventListener('click', () => {
        const originalText = completePaymentBtn.innerHTML;
        completePaymentBtn.disabled = true;
        completePaymentBtn.innerHTML = '<div class="bullet-loading-spinner" style="margin:0 auto; width:20px; height:20px;"></div>';
        
        setTimeout(() => {
            completePaymentBtn.disabled = false;
            completePaymentBtn.innerHTML = originalText;
            
            const userEmail = document.getElementById('checkout-email').value;
            successEmailEl.textContent = userEmail || 'din e-mail';
            
            const randomOrderId = `KB-${Math.floor(10000 + Math.random() * 90000)}`;
            simulatedOrderIdEl.textContent = randomOrderId;
            
            showCheckoutStep('step-success');
            
            cart = [];
            updateCartBadge();
            
            triggerDeliveryTrackerSimulation();
            
        }, 1500);
    });

    // Live GLS Timeline Simulation
    function triggerDeliveryTrackerSimulation() {
        // 1. Warehouse packing finishes after 4.5 seconds
        setTimeout(() => {
            if (!stepSuccess.classList.contains('active')) return;
            
            trackPacking.className = 'tracker-step-item completed';
            trackPacking.querySelector('.step-bullet').innerHTML = '<span class="bullet-check-icon">✓</span>';
            trackPacking.querySelector('h4').textContent = 'Færdigpakket & testet';
            trackPacking.querySelector('.step-time').textContent = 'Afsluttet';
            trackPacking.querySelector('.step-time').className = 'step-time completed';
            trackPacking.querySelector('.step-desc').textContent = 'Kvalitetstest bestået. Overdraget til pakkeafdelingen.';
            
            trackShipped.className = 'tracker-step-item current';
            trackShipped.querySelector('.step-bullet').innerHTML = '<div class="bullet-loading-spinner"></div>';
            trackShipped.querySelector('h4').textContent = 'Sorteres på GLS terminalen';
            trackShipped.querySelector('.step-time').textContent = 'I gang';
            
        }, 4500);
        
        // 2. Shipped step completes after 9.5 seconds
        setTimeout(() => {
            if (!stepSuccess.classList.contains('active')) return;
            
            trackShipped.className = 'tracker-step-item completed';
            trackShipped.querySelector('.step-bullet').innerHTML = '<span class="bullet-check-icon">✓</span>';
            trackShipped.querySelector('h4').textContent = 'Afsendt med GLS';
            trackShipped.querySelector('.step-time').textContent = 'Afsendt kl. ' + new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
            trackShipped.querySelector('.step-time').className = 'step-time completed';
            trackShipped.querySelector('.step-desc').textContent = 'Pakken er på vej. Din tracking-kode er sendt på SMS og e-mail.';
            
            trackDelivered.className = 'tracker-step-item current';
            trackDelivered.querySelector('.step-bullet').innerHTML = '<div class="bullet-loading-spinner"></div>';
            trackDelivered.querySelector('h4').textContent = 'Undervejs til din pakkeshop';
            trackDelivered.querySelector('.step-time').textContent = 'Forventes klar til afhentning i morgen';
            trackDelivered.querySelector('.step-desc').textContent = 'GLS-bilen pakkes til udbringning i dit lokalområde.';
            
        }, 9500);
    }

    // ==========================================
    // 6. Accordion FAQs
    // ==========================================
    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const faqItem = question.parentElement;
            
            document.querySelectorAll('.faq-item').forEach(item => {
                if (item !== faqItem) {
                    item.classList.remove('active');
                }
            });
            
            faqItem.classList.toggle('active');
        });
    });
});
