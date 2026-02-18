// Product data for PETS WORLD Ecommerce
// 16 products across 4 categories: Dogs, Cats, Birds, Fish

const products = [
    // Dogs Category (id: 1-4)
    {
        id: 1,
        name: "Hills Science Diet Adult Large Breed 15kg",
        price: 6950,
        category: "dog",
        image: "img/d1.jpg"
    },
    {
        id: 2,
        name: "Gnawlers Calcium Milk Bone Medium 35 Pcs",
        price: 1090,
        category: "dog",
        image: "img/d2.jpeg"
    },
    {
        id: 3,
        name: "Petsworld Donut Bed For Dog Purple Medium",
        price: 2500,
        category: "dog",
        image: "img/d4.jpg"
    },
    {
        id: 12,
        name: "DROOLS Absolute Salmon Oil Syrup 150 ml",
        price: 245,
        category: "dog",
        image: "img/d3.jpg"
    },
    
    // Cats Category (id: 4-7)
    {
        id: 4,
        name: "DROOLS Cat Food Adult Tuna & Salmon 1.2 Kg",
        price: 299,
        category: "cat",
        image: "img/c1.jpg"
    },
    {
        id: 9,
        name: "Imac Carry Sport Dog and Cat Medium Carrier",
        price: 4300,
        category: "cat",
        image: "img/c2.jpg"
    },
    {
        id: 13,
        name: "Farmina Vet Life Feline Formula Struvite 2Kg",
        price: 1290,
        category: "cat",
        image: "img/c3.jpg"
    },
    {
        id: 16,
        name: "Farmina Matisse Kitten Food 400 gms",
        price: 349,
        category: "cat",
        image: "img/c4.jpg"
    },
    
    // Birds Category (id: 8, 11, 15)
    {
        id: 5,
        name: "SmartHeart Bird Food Cockatiel Lovebird 1 Kg",
        price: 459,
        category: "bird",
        image: "img/bb1.jpg"
    },
    {
        id: 8,
        name: "Kiki Pigeon food 5Kg",
        price: 540,
        category: "bird",
        image: "img/bb2.jpg"
    },
    {
        id: 11,
        name: "ZUPREEM Fruit Blend Premium Food 1.59 Kg",
        price: 1775,
        category: "bird",
        image: "img/bb3.jpg"
    },
    {
        id: 15,
        name: "Tropifit Exoten Food For Exotic Birds 700 gms",
        price: 450,
        category: "bird",
        image: "img/bb3.png"
    },
    
    // Fish Category (id: 6, 7, 10, 14)
    {
        id: 6,
        name: "Aquadene Ruby Red Fish Food 1 Ltr",
        price: 559,
        category: "fish",
        image: "img/f1.jpg"
    },
    {
        id: 7,
        name: "Optimum Betta Fish Food 20 Gms",
        price: 50,
        category: "fish",
        image: "img/f2.jpg"
    },
    {
        id: 10,
        name: "Osaka Green-1 Spirulina 200 gms",
        price: 275,
        category: "fish",
        image: "img/f3.jpg"
    },
    {
        id: 14,
        name: "Rid All General Aid 120 ml",
        price: 220,
        category: "fish",
        image: "img/f4.jpg"
    }
];

// Cart management using localStorage
const CartManager = {
    // Get cart from localStorage
    getCart: function() {
        const cart = localStorage.getItem('petsworld_cart');
        return cart ? JSON.parse(cart) : [];
    },
    
    // Save cart to localStorage
    saveCart: function(cart) {
        localStorage.setItem('petsworld_cart', JSON.stringify(cart));
    },
    
    // Add item to cart
    addItem: function(productId) {
    let cart = this.getCart();
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;   // ✅ increase quantity
    } else {
        const product = products.find(p => p.id === productId);
        if (product) {
            cart.push({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image,
                quantity: 1
            });
        }
    }

    this.saveCart(cart);
    return cart;
},
    
    // Remove item from cart
    removeItem: function(productId) {
        let cart = this.getCart();
        cart = cart.filter(item => item.id !== productId);
        this.saveCart(cart);
        return cart;
    },
    
    // Clear cart
    clearCart: function() {
        localStorage.removeItem('petsworld_cart');
    },
    
    // Get cart total
    getTotal: function() {
    const cart = this.getCart();
    return cart.reduce((total, item) => 
        total + (item.price * item.quantity), 0);
    },
    
    // Check if item is in cart
    isInCart: function(productId) {
        const cart = this.getCart();
        return cart.some(item => item.id === productId);
    },
    
    // Get cart item count
    getItemCount: function() {
    const cart = this.getCart();
    return cart.reduce((count, item) => 
        count + item.quantity, 0);
}

};

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { products, CartManager };
}
