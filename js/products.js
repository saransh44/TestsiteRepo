// Product data for the earrings store
const PRODUCTS = [
    {
        id: 1,
        name: "Luna Pearl Studs",
        category: "studs",
        material: ["pearl", "gold"],
        price: 34.00,
        rating: 4.9,
        reviews: 128,
        description: "Delicate freshwater pearl studs set in 14k gold-filled posts. These timeless studs add subtle elegance to any outfit, from casual to formal.",
        featured: true,
        isNew: false,
        colors: ["#F5E6D3", "#D4A574"],
        svgType: "stud-pearl"
    },
    {
        id: 2,
        name: "Aurora Drop Earrings",
        category: "drops",
        material: ["gold"],
        price: 58.00,
        rating: 4.8,
        reviews: 95,
        description: "Graceful teardrop silhouette in hammered gold. These lightweight drops catch the light beautifully and move with you throughout the day.",
        featured: true,
        isNew: false,
        colors: ["#D4A574", "#B8860B"],
        svgType: "drop-gold"
    },
    {
        id: 3,
        name: "Classic Gold Hoops",
        category: "hoops",
        material: ["gold"],
        price: 42.00,
        rating: 5.0,
        reviews: 213,
        description: "Our signature medium-sized hoops in polished gold. A wardrobe essential that pairs with everything. Lightweight with secure click-top closure.",
        featured: true,
        isNew: false,
        colors: ["#D4A574", "#B8860B"],
        svgType: "hoop-gold"
    },
    {
        id: 4,
        name: "Celeste Statement Drops",
        category: "statement",
        material: ["gold", "pearl"],
        price: 89.00,
        rating: 4.7,
        reviews: 67,
        description: "Bold geometric drops adorned with freshwater pearls. A striking piece that transforms any look from ordinary to extraordinary.",
        featured: true,
        isNew: true,
        colors: ["#D4A574", "#F5E6D3"],
        svgType: "statement-geo"
    },
    {
        id: 5,
        name: "Rosalie Studs",
        category: "studs",
        material: ["rose-gold"],
        price: 28.00,
        rating: 4.8,
        reviews: 156,
        description: "Dainty rose-shaped studs in warm rose gold. Petite yet eye-catching, these are perfect for everyday wear.",
        featured: false,
        isNew: false,
        colors: ["#E8B4B8", "#C4956A"],
        svgType: "stud-rose"
    },
    {
        id: 6,
        name: "Silver Crescent Hoops",
        category: "hoops",
        material: ["silver"],
        price: 36.00,
        rating: 4.6,
        reviews: 89,
        description: "Sleek crescent-shaped hoops in sterling silver. Modern and minimalist with a brushed matte finish.",
        featured: false,
        isNew: false,
        colors: ["#C0C0C0", "#A8A8A8"],
        svgType: "hoop-silver"
    },
    {
        id: 7,
        name: "Cascade Chain Drops",
        category: "drops",
        material: ["gold"],
        price: 52.00,
        rating: 4.9,
        reviews: 74,
        description: "Delicate chain drops that cascade beautifully. Multiple fine chains create movement and shimmer with every turn.",
        featured: false,
        isNew: true,
        colors: ["#D4A574", "#B8860B"],
        svgType: "drop-chain"
    },
    {
        id: 8,
        name: "Geometric Ear Climbers",
        category: "statement",
        material: ["silver"],
        price: 64.00,
        rating: 4.7,
        reviews: 52,
        description: "Avant-garde ear climbers with clean geometric lines. These conversation starters hug the ear for a modern, edgy look.",
        featured: false,
        isNew: true,
        colors: ["#C0C0C0", "#A8A8A8"],
        svgType: "statement-climber"
    },
    {
        id: 9,
        name: "Vintage Filigree Drops",
        category: "drops",
        material: ["rose-gold"],
        price: 48.00,
        rating: 4.8,
        reviews: 103,
        description: "Intricately detailed filigree drops in rose gold. Inspired by Art Nouveau design, these earrings blend vintage charm with modern wearability.",
        featured: false,
        isNew: false,
        colors: ["#E8B4B8", "#C4956A"],
        svgType: "drop-filigree"
    },
    {
        id: 10,
        name: "Mini Diamond Studs",
        category: "studs",
        material: ["gold", "silver"],
        price: 124.00,
        rating: 5.0,
        reviews: 187,
        description: "Brilliant-cut cubic zirconia stones set in your choice of gold or silver. Maximum sparkle in a petite, everyday package.",
        featured: true,
        isNew: false,
        colors: ["#FFFFFF", "#D4A574"],
        svgType: "stud-diamond"
    },
    {
        id: 11,
        name: "Bohemian Fringe Drops",
        category: "statement",
        material: ["gold"],
        price: 72.00,
        rating: 4.6,
        reviews: 45,
        description: "Free-spirited fringe earrings with delicate gold chains. Perfect for festivals, date nights, or whenever you want to make an entrance.",
        featured: false,
        isNew: false,
        colors: ["#D4A574", "#B8860B"],
        svgType: "statement-fringe"
    },
    {
        id: 12,
        name: "Twisted Gold Hoops",
        category: "hoops",
        material: ["gold"],
        price: 46.00,
        rating: 4.9,
        reviews: 131,
        description: "Our classic hoops with an elegant twist. The textured surface catches light from every angle, adding depth and dimension.",
        featured: false,
        isNew: false,
        colors: ["#D4A574", "#B8860B"],
        svgType: "hoop-twisted"
    }
];

// SVG generators for product images
function generateProductSVG(product, size) {
    size = size || 200;
    const svgMap = {
        "stud-pearl": `<svg viewBox="0 0 ${size} ${size}" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="${size}" height="${size}" fill="#F5EDE3" rx="8"/>
            <circle cx="${size/2}" cy="${size/2-10}" r="${size*0.12}" fill="#F5E6D3" stroke="#D4A574" stroke-width="1.5"/>
            <ellipse cx="${size/2}" cy="${size/2-10}" rx="${size*0.06}" ry="${size*0.04}" fill="white" opacity="0.5"/>
            <circle cx="${size/2}" cy="${size/2-10-size*0.12}" r="${size*0.03}" fill="#D4A574"/>
            <line x1="${size/2}" y1="${size/2-10-size*0.15}" x2="${size/2}" y2="${size/2-10-size*0.12-size*0.03}" stroke="#D4A574" stroke-width="1.5"/>
        </svg>`,
        "drop-gold": `<svg viewBox="0 0 ${size} ${size}" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="${size}" height="${size}" fill="#F5EDE3" rx="8"/>
            <circle cx="${size/2}" cy="${size*0.25}" r="${size*0.05}" fill="#D4A574"/>
            <line x1="${size/2}" y1="${size*0.3}" x2="${size/2}" y2="${size*0.4}" stroke="#D4A574" stroke-width="1.5"/>
            <path d="M${size/2} ${size*0.4} Q${size/2-size*0.1} ${size*0.55} ${size/2} ${size*0.75} Q${size/2+size*0.1} ${size*0.55} ${size/2} ${size*0.4}" fill="#D4A574" opacity="0.7"/>
            <path d="M${size/2} ${size*0.45} Q${size/2-size*0.05} ${size*0.55} ${size/2} ${size*0.68} Q${size/2+size*0.05} ${size*0.55} ${size/2} ${size*0.45}" fill="#B8860B" opacity="0.4"/>
        </svg>`,
        "hoop-gold": `<svg viewBox="0 0 ${size} ${size}" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="${size}" height="${size}" fill="#F5EDE3" rx="8"/>
            <circle cx="${size/2}" cy="${size*0.22}" r="${size*0.04}" fill="#D4A574"/>
            <circle cx="${size/2}" cy="${size/2+size*0.05}" r="${size*0.25}" stroke="#D4A574" stroke-width="${size*0.025}" fill="none"/>
            <circle cx="${size/2}" cy="${size/2+size*0.05}" r="${size*0.25}" stroke="#B8860B" stroke-width="${size*0.01}" fill="none" opacity="0.3"/>
        </svg>`,
        "statement-geo": `<svg viewBox="0 0 ${size} ${size}" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="${size}" height="${size}" fill="#F5EDE3" rx="8"/>
            <circle cx="${size/2}" cy="${size*0.2}" r="${size*0.04}" fill="#D4A574"/>
            <line x1="${size/2}" y1="${size*0.24}" x2="${size/2}" y2="${size*0.32}" stroke="#D4A574" stroke-width="1.5"/>
            <polygon points="${size/2},${size*0.32} ${size/2+size*0.12},${size*0.5} ${size/2+size*0.08},${size*0.7} ${size/2-size*0.08},${size*0.7} ${size/2-size*0.12},${size*0.5}" fill="#D4A574" opacity="0.6"/>
            <circle cx="${size/2}" cy="${size*0.58}" r="${size*0.06}" fill="#F5E6D3" stroke="#D4A574" stroke-width="1"/>
        </svg>`,
        "stud-rose": `<svg viewBox="0 0 ${size} ${size}" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="${size}" height="${size}" fill="#F5EDE3" rx="8"/>
            <circle cx="${size/2}" cy="${size/2}" r="${size*0.14}" fill="#E8B4B8" opacity="0.4"/>
            <circle cx="${size/2}" cy="${size/2}" r="${size*0.1}" fill="#E8B4B8" opacity="0.6"/>
            <circle cx="${size/2}" cy="${size/2}" r="${size*0.06}" fill="#E8B4B8"/>
            <circle cx="${size/2}" cy="${size/2-size*0.14}" r="${size*0.03}" fill="#C4956A"/>
        </svg>`,
        "hoop-silver": `<svg viewBox="0 0 ${size} ${size}" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="${size}" height="${size}" fill="#F5EDE3" rx="8"/>
            <circle cx="${size/2}" cy="${size*0.22}" r="${size*0.04}" fill="#A8A8A8"/>
            <path d="M${size/2} ${size*0.26} Q${size/2+size*0.28} ${size/2+size*0.1} ${size/2} ${size*0.78}" stroke="#C0C0C0" stroke-width="${size*0.02}" fill="none"/>
            <path d="M${size/2} ${size*0.26} Q${size/2+size*0.28} ${size/2+size*0.1} ${size/2} ${size*0.78}" stroke="white" stroke-width="${size*0.005}" fill="none" opacity="0.4"/>
        </svg>`,
        "drop-chain": `<svg viewBox="0 0 ${size} ${size}" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="${size}" height="${size}" fill="#F5EDE3" rx="8"/>
            <circle cx="${size/2}" cy="${size*0.18}" r="${size*0.04}" fill="#D4A574"/>
            <line x1="${size/2-size*0.06}" y1="${size*0.24}" x2="${size/2-size*0.06}" y2="${size*0.72}" stroke="#D4A574" stroke-width="1" stroke-dasharray="3,4"/>
            <line x1="${size/2}" y1="${size*0.22}" x2="${size/2}" y2="${size*0.78}" stroke="#D4A574" stroke-width="1" stroke-dasharray="3,4"/>
            <line x1="${size/2+size*0.06}" y1="${size*0.24}" x2="${size/2+size*0.06}" y2="${size*0.68}" stroke="#D4A574" stroke-width="1" stroke-dasharray="3,4"/>
            <circle cx="${size/2-size*0.06}" cy="${size*0.74}" r="${size*0.02}" fill="#B8860B"/>
            <circle cx="${size/2}" cy="${size*0.8}" r="${size*0.02}" fill="#B8860B"/>
            <circle cx="${size/2+size*0.06}" cy="${size*0.7}" r="${size*0.02}" fill="#B8860B"/>
        </svg>`,
        "statement-climber": `<svg viewBox="0 0 ${size} ${size}" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="${size}" height="${size}" fill="#F5EDE3" rx="8"/>
            <path d="M${size/2+size*0.05} ${size*0.7} L${size/2-size*0.05} ${size*0.55} L${size/2+size*0.05} ${size*0.4} L${size/2-size*0.05} ${size*0.25}" stroke="#C0C0C0" stroke-width="${size*0.025}" stroke-linecap="round" fill="none"/>
            <circle cx="${size/2-size*0.05}" cy="${size*0.25}" r="${size*0.03}" fill="#A8A8A8"/>
            <circle cx="${size/2+size*0.05}" cy="${size*0.4}" r="${size*0.025}" fill="#C0C0C0"/>
            <circle cx="${size/2-size*0.05}" cy="${size*0.55}" r="${size*0.025}" fill="#C0C0C0"/>
            <circle cx="${size/2+size*0.05}" cy="${size*0.7}" r="${size*0.03}" fill="#A8A8A8"/>
        </svg>`,
        "drop-filigree": `<svg viewBox="0 0 ${size} ${size}" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="${size}" height="${size}" fill="#F5EDE3" rx="8"/>
            <circle cx="${size/2}" cy="${size*0.2}" r="${size*0.04}" fill="#C4956A"/>
            <line x1="${size/2}" y1="${size*0.24}" x2="${size/2}" y2="${size*0.32}" stroke="#C4956A" stroke-width="1.5"/>
            <ellipse cx="${size/2}" cy="${size*0.54}" rx="${size*0.13}" ry="${size*0.22}" fill="#E8B4B8" opacity="0.3" stroke="#C4956A" stroke-width="1"/>
            <ellipse cx="${size/2}" cy="${size*0.52}" rx="${size*0.08}" ry="${size*0.14}" fill="none" stroke="#C4956A" stroke-width="0.8"/>
            <circle cx="${size/2}" cy="${size*0.5}" r="${size*0.03}" fill="#C4956A"/>
        </svg>`,
        "stud-diamond": `<svg viewBox="0 0 ${size} ${size}" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="${size}" height="${size}" fill="#F5EDE3" rx="8"/>
            <circle cx="${size/2}" cy="${size/2}" r="${size*0.14}" fill="#D4A574" opacity="0.3"/>
            <polygon points="${size/2},${size*0.35} ${size/2+size*0.08},${size/2} ${size/2},${size*0.65} ${size/2-size*0.08},${size/2}" fill="white" stroke="#D4A574" stroke-width="1"/>
            <line x1="${size/2}" y1="${size*0.35}" x2="${size/2}" y2="${size*0.65}" stroke="#D4A574" stroke-width="0.5" opacity="0.5"/>
            <line x1="${size/2-size*0.08}" y1="${size/2}" x2="${size/2+size*0.08}" y2="${size/2}" stroke="#D4A574" stroke-width="0.5" opacity="0.5"/>
        </svg>`,
        "statement-fringe": `<svg viewBox="0 0 ${size} ${size}" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="${size}" height="${size}" fill="#F5EDE3" rx="8"/>
            <circle cx="${size/2}" cy="${size*0.18}" r="${size*0.04}" fill="#D4A574"/>
            <path d="M${size/2-size*0.12} ${size*0.28} L${size/2+size*0.12} ${size*0.28}" stroke="#D4A574" stroke-width="2"/>
            <line x1="${size/2-size*0.1}" y1="${size*0.28}" x2="${size/2-size*0.1}" y2="${size*0.72}" stroke="#D4A574" stroke-width="1"/>
            <line x1="${size/2-size*0.05}" y1="${size*0.28}" x2="${size/2-size*0.05}" y2="${size*0.78}" stroke="#D4A574" stroke-width="1"/>
            <line x1="${size/2}" y1="${size*0.28}" x2="${size/2}" y2="${size*0.82}" stroke="#D4A574" stroke-width="1"/>
            <line x1="${size/2+size*0.05}" y1="${size*0.28}" x2="${size/2+size*0.05}" y2="${size*0.76}" stroke="#D4A574" stroke-width="1"/>
            <line x1="${size/2+size*0.1}" y1="${size*0.28}" x2="${size/2+size*0.1}" y2="${size*0.68}" stroke="#D4A574" stroke-width="1"/>
        </svg>`,
        "hoop-twisted": `<svg viewBox="0 0 ${size} ${size}" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="${size}" height="${size}" fill="#F5EDE3" rx="8"/>
            <circle cx="${size/2}" cy="${size*0.22}" r="${size*0.04}" fill="#D4A574"/>
            <circle cx="${size/2}" cy="${size/2+size*0.05}" r="${size*0.25}" stroke="#D4A574" stroke-width="${size*0.02}" fill="none"/>
            <circle cx="${size/2}" cy="${size/2+size*0.05}" r="${size*0.22}" stroke="#B8860B" stroke-width="${size*0.008}" fill="none" stroke-dasharray="5,5"/>
            <circle cx="${size/2}" cy="${size/2+size*0.05}" r="${size*0.28}" stroke="#D4A574" stroke-width="${size*0.008}" fill="none" stroke-dasharray="5,5" opacity="0.5"/>
        </svg>`
    };

    return svgMap[product.svgType] || svgMap["stud-pearl"];
}

function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
        <a href="product.html?id=${product.id}" class="product-card-image">
            ${generateProductSVG(product, 300)}
        </a>
        <div class="product-card-body">
            <p class="product-card-category">${product.category}${product.isNew ? ' &bull; New' : ''}</p>
            <h3 class="product-card-name"><a href="product.html?id=${product.id}">${product.name}</a></h3>
            <div class="product-card-footer">
                <span class="product-card-price">$${product.price.toFixed(2)}</span>
                <button class="product-card-btn" onclick="addToCart(${product.id})" aria-label="Add to cart">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
                </button>
            </div>
        </div>
    `;
    return card;
}

function getProductById(id) {
    return PRODUCTS.find(function(p) { return p.id === parseInt(id); });
}

function getFeaturedProducts() {
    return PRODUCTS.filter(function(p) { return p.featured; });
}
