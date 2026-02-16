// Cart page functionality
document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu
    var menuToggle = document.querySelector('.mobile-menu-toggle');
    var navLinks = document.querySelector('.nav-links');
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', function() {
            navLinks.classList.toggle('open');
        });
    }

    var cartItemsEl = document.getElementById('cart-items');
    var cartLayoutEl = document.getElementById('cart-layout');
    var cartEmptyEl = document.getElementById('cart-empty');
    var subtotalEl = document.getElementById('cart-subtotal');
    var shippingEl = document.getElementById('cart-shipping');
    var totalEl = document.getElementById('cart-total');
    var checkoutBtn = document.getElementById('checkout-btn');

    function renderCart() {
        var items = Cart.getItems();

        if (items.length === 0) {
            cartLayoutEl.style.display = 'none';
            cartEmptyEl.style.display = 'block';
            return;
        }

        cartLayoutEl.style.display = 'grid';
        cartEmptyEl.style.display = 'none';

        var materialNames = { 'gold': 'Gold', 'silver': 'Silver', 'rose-gold': 'Rose Gold', 'pearl': 'Pearl' };

        cartItemsEl.innerHTML = '';
        items.forEach(function(item) {
            var product = getProductById(item.productId);
            if (!product) return;

            var itemEl = document.createElement('div');
            itemEl.className = 'cart-item';
            itemEl.innerHTML = '\
                <div class="cart-item-image">\
                    ' + generateProductSVG(product, 100) + '\
                </div>\
                <div class="cart-item-info">\
                    <h3>' + product.name + '</h3>\
                    <p class="item-material">' + (materialNames[item.material] || item.material || '') + '</p>\
                    <p class="item-price">$' + product.price.toFixed(2) + '</p>\
                </div>\
                <div class="cart-item-actions">\
                    <div class="cart-item-qty">\
                        <button class="qty-dec" data-id="' + product.id + '" data-material="' + (item.material || '') + '">-</button>\
                        <span>' + item.quantity + '</span>\
                        <button class="qty-inc" data-id="' + product.id + '" data-material="' + (item.material || '') + '">+</button>\
                    </div>\
                    <button class="remove-btn" data-id="' + product.id + '" data-material="' + (item.material || '') + '">Remove</button>\
                </div>';

            cartItemsEl.appendChild(itemEl);
        });

        // Quantity buttons
        cartItemsEl.querySelectorAll('.qty-dec').forEach(function(btn) {
            btn.addEventListener('click', function() {
                var id = parseInt(this.dataset.id);
                var mat = this.dataset.material;
                var cartItem = Cart.getItems().find(function(i) {
                    return i.productId === id && i.material === mat;
                });
                if (cartItem) {
                    Cart.updateQuantity(id, mat, cartItem.quantity - 1);
                    renderCart();
                }
            });
        });

        cartItemsEl.querySelectorAll('.qty-inc').forEach(function(btn) {
            btn.addEventListener('click', function() {
                var id = parseInt(this.dataset.id);
                var mat = this.dataset.material;
                var cartItem = Cart.getItems().find(function(i) {
                    return i.productId === id && i.material === mat;
                });
                if (cartItem) {
                    Cart.updateQuantity(id, mat, cartItem.quantity + 1);
                    renderCart();
                }
            });
        });

        cartItemsEl.querySelectorAll('.remove-btn').forEach(function(btn) {
            btn.addEventListener('click', function() {
                var id = parseInt(this.dataset.id);
                var mat = this.dataset.material;
                Cart.removeItem(id, mat);
                renderCart();
            });
        });

        // Summary
        var subtotal = Cart.getTotal();
        var shipping = subtotal >= 75 ? 0 : 5.99;
        var total = subtotal + shipping;

        subtotalEl.textContent = '$' + subtotal.toFixed(2);
        shippingEl.textContent = shipping === 0 ? 'Free' : '$' + shipping.toFixed(2);
        totalEl.textContent = '$' + total.toFixed(2);
    }

    checkoutBtn.addEventListener('click', function() {
        alert('Thank you for your order! This is a demo store -- no payment will be processed.');
        Cart.clear();
        renderCart();
    });

    renderCart();
});
