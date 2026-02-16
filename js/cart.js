// Shopping cart functionality using localStorage
var Cart = {
    KEY: 'lumiere_cart',

    getItems: function() {
        var data = localStorage.getItem(this.KEY);
        return data ? JSON.parse(data) : [];
    },

    saveItems: function(items) {
        localStorage.setItem(this.KEY, JSON.stringify(items));
        this.updateCount();
    },

    addItem: function(productId, quantity, material) {
        quantity = quantity || 1;
        material = material || '';
        var items = this.getItems();
        var existing = items.find(function(item) {
            return item.productId === productId && item.material === material;
        });

        if (existing) {
            existing.quantity = Math.min(existing.quantity + quantity, 10);
        } else {
            items.push({
                productId: productId,
                quantity: quantity,
                material: material
            });
        }

        this.saveItems(items);
        return true;
    },

    removeItem: function(productId, material) {
        material = material || '';
        var items = this.getItems().filter(function(item) {
            return !(item.productId === productId && item.material === material);
        });
        this.saveItems(items);
    },

    updateQuantity: function(productId, material, quantity) {
        material = material || '';
        var items = this.getItems();
        var item = items.find(function(i) {
            return i.productId === productId && i.material === material;
        });
        if (item) {
            if (quantity <= 0) {
                this.removeItem(productId, material);
                return;
            }
            item.quantity = Math.min(quantity, 10);
            this.saveItems(items);
        }
    },

    getTotal: function() {
        var items = this.getItems();
        return items.reduce(function(total, item) {
            var product = getProductById(item.productId);
            return total + (product ? product.price * item.quantity : 0);
        }, 0);
    },

    getCount: function() {
        var items = this.getItems();
        return items.reduce(function(count, item) {
            return count + item.quantity;
        }, 0);
    },

    updateCount: function() {
        var countEls = document.querySelectorAll('#cart-count');
        var count = this.getCount();
        countEls.forEach(function(el) {
            el.textContent = count;
            el.style.display = count > 0 ? 'flex' : 'none';
        });
    },

    clear: function() {
        localStorage.removeItem(this.KEY);
        this.updateCount();
    }
};

// Global add-to-cart function
function addToCart(productId, quantity, material) {
    quantity = quantity || 1;
    material = material || '';
    Cart.addItem(productId, quantity, material);
    showToast('Added to cart!');
}

// Toast notification
function showToast(message) {
    var existing = document.querySelector('.toast');
    if (existing) existing.remove();

    var toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    document.body.appendChild(toast);

    requestAnimationFrame(function() {
        toast.classList.add('show');
    });

    setTimeout(function() {
        toast.classList.remove('show');
        setTimeout(function() { toast.remove(); }, 400);
    }, 2500);
}

// Initialize cart count on every page
document.addEventListener('DOMContentLoaded', function() {
    Cart.updateCount();
});
