// Homepage & general page functionality
document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu toggle
    var menuToggle = document.querySelector('.mobile-menu-toggle');
    var navLinks = document.querySelector('.nav-links');
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', function() {
            navLinks.classList.toggle('open');
        });
    }

    // Featured products on homepage
    var featuredGrid = document.getElementById('featured-products');
    if (featuredGrid) {
        var featured = getFeaturedProducts();
        featured.forEach(function(product) {
            featuredGrid.appendChild(createProductCard(product));
        });
    }
});
