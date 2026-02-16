// Product detail page functionality
document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu
    var menuToggle = document.querySelector('.mobile-menu-toggle');
    var navLinks = document.querySelector('.nav-links');
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', function() {
            navLinks.classList.toggle('open');
        });
    }

    var params = new URLSearchParams(window.location.search);
    var productId = params.get('id');

    if (!productId) {
        window.location.href = 'shop.html';
        return;
    }

    var product = getProductById(productId);

    if (!product) {
        window.location.href = 'shop.html';
        return;
    }

    // Update page title
    document.title = product.name + ' - Lumiere Earrings';

    // Breadcrumb
    document.getElementById('breadcrumb-product').textContent = product.name;

    // Product image
    document.getElementById('product-image-main').innerHTML = generateProductSVG(product, 500);

    // Product info
    document.getElementById('product-title').textContent = product.name;
    document.getElementById('product-price').textContent = '$' + product.price.toFixed(2);
    document.getElementById('product-description').textContent = product.description;

    // Rating
    var ratingEl = document.getElementById('product-rating');
    var stars = '';
    for (var i = 0; i < 5; i++) {
        stars += i < Math.floor(product.rating) ? '&#9733;' : '&#9734;';
    }
    ratingEl.innerHTML = stars + ' <span style="color:#6B5E54">' + product.rating + ' (' + product.reviews + ' reviews)</span>';

    // Material options
    var materialOptions = document.getElementById('material-options');
    var materialNames = { 'gold': 'Gold', 'silver': 'Silver', 'rose-gold': 'Rose Gold', 'pearl': 'Pearl' };
    var selectedMaterial = product.material[0];

    product.material.forEach(function(mat, index) {
        var btn = document.createElement('button');
        btn.className = 'option-btn' + (index === 0 ? ' selected' : '');
        btn.textContent = materialNames[mat] || mat;
        btn.addEventListener('click', function() {
            document.querySelectorAll('.option-btn').forEach(function(b) { b.classList.remove('selected'); });
            btn.classList.add('selected');
            selectedMaterial = mat;
        });
        materialOptions.appendChild(btn);
    });

    // Quantity
    var qtyInput = document.getElementById('qty-input');
    document.getElementById('qty-minus').addEventListener('click', function() {
        var val = parseInt(qtyInput.value);
        if (val > 1) qtyInput.value = val - 1;
    });
    document.getElementById('qty-plus').addEventListener('click', function() {
        var val = parseInt(qtyInput.value);
        if (val < 10) qtyInput.value = val + 1;
    });

    // Add to cart
    document.getElementById('add-to-cart-btn').addEventListener('click', function() {
        var qty = parseInt(qtyInput.value);
        addToCart(product.id, qty, selectedMaterial);
    });

    // Related products (same category, different product)
    var relatedGrid = document.getElementById('related-products');
    var related = PRODUCTS.filter(function(p) {
        return p.category === product.category && p.id !== product.id;
    }).slice(0, 4);

    // If not enough, fill with other products
    if (related.length < 4) {
        var others = PRODUCTS.filter(function(p) {
            return p.id !== product.id && related.indexOf(p) === -1;
        });
        related = related.concat(others.slice(0, 4 - related.length));
    }

    related.forEach(function(p) {
        relatedGrid.appendChild(createProductCard(p));
    });
});
