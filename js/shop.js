// Shop page functionality: filtering, sorting, display
document.addEventListener('DOMContentLoaded', function() {
    var productsGrid = document.getElementById('shop-products');
    var resultsCount = document.getElementById('results-count');
    var sortSelect = document.getElementById('sort-select');

    // Mobile menu
    var menuToggle = document.querySelector('.mobile-menu-toggle');
    var navLinks = document.querySelector('.nav-links');
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', function() {
            navLinks.classList.toggle('open');
        });
    }

    // Mobile filter toggle
    var filterToggle = document.querySelector('.filter-toggle-mobile');
    var sidebar = document.querySelector('.shop-sidebar');
    if (filterToggle && sidebar) {
        filterToggle.addEventListener('click', function() {
            sidebar.classList.toggle('open');
        });
    }

    // Read URL params for initial category
    var params = new URLSearchParams(window.location.search);
    var initialCategory = params.get('category') || 'all';
    var categoryRadio = document.querySelector('input[name="category"][value="' + initialCategory + '"]');
    if (categoryRadio) {
        categoryRadio.checked = true;
    }

    function getFilters() {
        var category = document.querySelector('input[name="category"]:checked').value;
        var materials = [];
        document.querySelectorAll('input[name="material"]:checked').forEach(function(el) {
            materials.push(el.value);
        });
        var price = document.querySelector('input[name="price"]:checked').value;
        return { category: category, materials: materials, price: price };
    }

    function filterProducts() {
        var filters = getFilters();
        var filtered = PRODUCTS.filter(function(product) {
            // Category
            if (filters.category !== 'all' && filters.category !== 'new') {
                if (product.category !== filters.category) return false;
            }
            if (filters.category === 'new' && !product.isNew) return false;

            // Material
            if (filters.materials.length > 0) {
                var hasMatch = filters.materials.some(function(m) {
                    return product.material.indexOf(m) !== -1;
                });
                if (!hasMatch) return false;
            }

            // Price
            if (filters.price !== 'all') {
                if (filters.price === '0-30' && product.price >= 30) return false;
                if (filters.price === '30-60' && (product.price < 30 || product.price >= 60)) return false;
                if (filters.price === '60-100' && (product.price < 60 || product.price >= 100)) return false;
                if (filters.price === '100+' && product.price < 100) return false;
            }

            return true;
        });

        return filtered;
    }

    function sortProducts(products) {
        var sortBy = sortSelect.value;
        var sorted = products.slice();

        switch (sortBy) {
            case 'price-low':
                sorted.sort(function(a, b) { return a.price - b.price; });
                break;
            case 'price-high':
                sorted.sort(function(a, b) { return b.price - a.price; });
                break;
            case 'name':
                sorted.sort(function(a, b) { return a.name.localeCompare(b.name); });
                break;
            case 'newest':
                sorted.sort(function(a, b) { return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0); });
                break;
            default:
                sorted.sort(function(a, b) { return (b.featured ? 1 : 0) - (a.featured ? 1 : 0); });
        }

        return sorted;
    }

    function renderProducts() {
        var filtered = filterProducts();
        var sorted = sortProducts(filtered);

        productsGrid.innerHTML = '';
        if (sorted.length === 0) {
            productsGrid.innerHTML = '<p style="grid-column:1/-1;text-align:center;color:#9B8E84;padding:40px 0;">No products match your filters. Try adjusting your selection.</p>';
        } else {
            sorted.forEach(function(product) {
                productsGrid.appendChild(createProductCard(product));
            });
        }

        resultsCount.textContent = sorted.length + ' product' + (sorted.length !== 1 ? 's' : '');
    }

    // Event listeners for filters
    document.querySelectorAll('input[name="category"], input[name="material"], input[name="price"]').forEach(function(input) {
        input.addEventListener('change', renderProducts);
    });

    sortSelect.addEventListener('change', renderProducts);

    // Initial render
    renderProducts();
});
