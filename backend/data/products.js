const products = [
    // Apple
    { 
        _id: 'p1', 
        name: "iPhone 14", 
        image: "/images/phones/apple-iphone-14.jpg", 
        images: ["/images/phones/apple-iphone-14.jpg"],
        brand: "Apple", 
        category: "Smartphone", 
        subcategory: "Flagship",
        description: "Awesome battery life. Advanced camera system. The iPhone 14 features a stunning 6.1-inch Super Retina XDR display, A15 Bionic chip, and an advanced dual-camera system.", 
        price: 59900, 
        originalPrice: 69900,
        countInStock: 50, 
        rating: 4.6, 
        numReviews: 120, 
        isFeatured: false, 
        isBestSeller: true, 
        specs: { 
            RAM: "6GB", 
            Storage: "128GB",
            Display: "6.1-inch Super Retina XDR",
            Processor: "A15 Bionic chip",
            Camera: "12MP dual-camera system",
            Battery: "Up to 20 hours video playback",
            OS: "iOS 16",
            Connectivity: "5G, Wi-Fi 6, Bluetooth 5.3",
            Dimensions: "146.7 × 71.5 × 7.80 mm",
            Weight: "172g",
            Colors: "Blue, Purple, Midnight, Starlight, Red"
        },
        features: [
            "6.1-inch Super Retina XDR display",
            "A15 Bionic chip with 5-core GPU",
            "Advanced dual-camera system",
            "Cinematic mode for video recording",
            "All-day battery life",
            "Ceramic Shield front",
            "Water resistant to 6 meters",
            "5G capable"
        ],
        warranty: "1 year limited warranty",
        returnPolicy: "30-day return policy",
        inStock: true,
        lowStock: false,
        reviews: [] 
    },
    { 
        _id: 'p2', 
        name: "iPhone 14 Plus", 
        image: "/images/phones/apple-iphone-14-plus.jpg", 
        images: ["/images/phones/apple-iphone-14-plus.jpg"],
        brand: "Apple", 
        category: "Smartphone", 
        subcategory: "Flagship",
        description: "Think big with a larger 6.7-inch display. The iPhone 14 Plus delivers exceptional battery life and the same advanced camera system in a larger form factor.", 
        price: 64900, 
        originalPrice: 74900,
        countInStock: 25, 
        rating: 4.5, 
        numReviews: 85, 
        isFeatured: false, 
        isBestSeller: false, 
        specs: { 
            RAM: "6GB", 
            Storage: "128GB",
            Display: "6.7-inch Super Retina XDR",
            Processor: "A15 Bionic chip",
            Camera: "12MP dual-camera system",
            Battery: "Up to 26 hours video playback",
            OS: "iOS 16",
            Connectivity: "5G, Wi-Fi 6, Bluetooth 5.3",
            Dimensions: "160.8 × 78.1 × 7.80 mm",
            Weight: "203g",
            Colors: "Blue, Purple, Midnight, Starlight, Red"
        },
        features: [
            "6.7-inch Super Retina XDR display",
            "A15 Bionic chip with 5-core GPU",
            "Advanced dual-camera system",
            "Longest battery life ever in iPhone",
            "Cinematic mode for video recording",
            "Ceramic Shield front",
            "Water resistant to 6 meters",
            "5G capable"
        ],
        warranty: "1 year limited warranty",
        returnPolicy: "30-day return policy",
        inStock: true,
        lowStock: true,
        reviews: [] 
    },
    { _id: 'p3', name: "iPhone 14 Pro", image: "/images/phones/apple-iphone-14-pro.jpg", brand: "Apple", category: "Smartphone", description: "Dynamic Island. A magical new way to interact with iPhone.", price: 99900, countInStock: 30, rating: 4.8, numReviews: 320, isFeatured: false, isBestSeller: true, specs: { RAM: "6GB", Storage: "256GB" }, reviews: [] },
    { _id: 'p4', name: "iPhone 14 Pro Max", image: "/images/phones/apple-iphone-14-pro-max-.jpg", brand: "Apple", category: "Smartphone", description: "Pro camera system. 48MP Main. Up to 4x resolution.", price: 109900, countInStock: 15, rating: 4.9, numReviews: 450, isFeatured: false, isBestSeller: true, specs: { RAM: "6GB", Storage: "256GB" }, reviews: [] },
    { _id: 'p5', name: "iPhone 15", image: "/images/phones/apple-iphone-15.jpg", brand: "Apple", category: "Smartphone", description: "Dynamic Island, 48MP Main camera, and USB-C.", price: 79900, countInStock: 40, rating: 4.7, numReviews: 210, isFeatured: false, isBestSeller: true, specs: { RAM: "6GB", Storage: "128GB" }, reviews: [] },
    { _id: 'p6', name: "iPhone 15 Plus", image: "/images/phones/apple-iphone-15-plus-.jpg", brand: "Apple", category: "Smartphone", description: "Color-infused glass and aluminum design.", price: 89900, countInStock: 20, rating: 4.6, numReviews: 150, isFeatured: false, isBestSeller: false, specs: { RAM: "6GB", Storage: "256GB" }, reviews: [] },
    { _id: 'p7', name: "iPhone 15 Pro", image: "/images/phones/apple-iphone-15-pro.jpg", brand: "Apple", category: "Smartphone", description: "Forged in titanium.", price: 134900, countInStock: 30, rating: 4.8, numReviews: 120, isFeatured: true, isBestSeller: true, specs: { RAM: "8GB", Storage: "256GB" }, reviews: [] },
    { _id: 'p8', name: "iPhone 15 Pro Max", image: "/images/phones/apple-iphone-15-pro-max.jpg", brand: "Apple", category: "Smartphone", description: "The ultimate iPhone with titanium design and A17 Pro chip.", price: 159900, countInStock: 25, rating: 4.9, numReviews: 140, isFeatured: true, isBestSeller: true, specs: { RAM: "8GB", Storage: "256GB" }, reviews: [] },
    { _id: 'p9', name: "iPhone 16", image: "/images/phones/apple-iphone-16.jpg", brand: "Apple", category: "Smartphone", description: "The next generation iPhone.", price: 89900, countInStock: 45, rating: 4.7, numReviews: 50, isFeatured: false, isBestSeller: true, specs: { RAM: "8GB", Storage: "128GB" }, reviews: [] },
    { _id: 'p10', name: "iPhone 16 Plus", image: "/images/phones/apple-iphone-16-plus.jpg", brand: "Apple", category: "Smartphone", description: "Bigger battery, better screen.", price: 99900, countInStock: 35, rating: 4.6, numReviews: 30, isFeatured: false, isBestSeller: false, specs: { RAM: "8GB", Storage: "256GB" }, reviews: [] },
    { _id: 'p11', name: "iPhone 16 Pro", image: "/images/phones/apple-iphone-16-pro.jpg", brand: "Apple", category: "Smartphone", description: "Pro performance built for Apple Intelligence.", price: 144900, countInStock: 50, rating: 4.8, numReviews: 70, isFeatured: true, isBestSeller: true, specs: { RAM: "8GB", Storage: "256GB" }, reviews: [] },
    { _id: 'p12', name: "iPhone 16 Pro Max", image: "/images/phones/apple-iphone-16-pro-max.jpg", brand: "Apple", category: "Smartphone", description: "The best iPhone ever created.", price: 169900, countInStock: 40, rating: 4.9, numReviews: 90, isFeatured: true, isBestSeller: true, specs: { RAM: "8GB", Storage: "512GB" }, reviews: [] },
    { _id: 'p13', name: "iPhone 17 Pro", image: "/images/phones/apple-iphone-17-pro.jpg", brand: "Apple", category: "Smartphone", description: "Concept design. Coming soon.", price: 154900, countInStock: 0, rating: 5.0, numReviews: 5, isFeatured: true, isBestSeller: false, specs: { RAM: "12GB", Storage: "256GB" }, reviews: [] },
    { _id: 'p14', name: "iPhone 17 Pro Max", image: "/images/phones/iphone-17-pro-17-pro-max-hero.png", brand: "Apple", category: "Smartphone", description: "Concept design of the future iPhone.", price: 179900, countInStock: 0, rating: 5.0, numReviews: 2, isFeatured: true, isBestSeller: false, specs: { RAM: "12GB", Storage: "512GB" }, reviews: [] },

    // Samsung
    { _id: 'p15', name: "Samsung Galaxy S22 5G", image: "/images/phones/samsung-galaxy-s22-5g.jpg", brand: "Samsung", category: "Smartphone", description: "The new epic standard.", price: 49900, countInStock: 10, rating: 4.4, numReviews: 300, isFeatured: false, isBestSeller: true, specs: { RAM: "8GB", Storage: "128GB" }, reviews: [] },
    { _id: 'p16', name: "Samsung Galaxy S22 Plus 5G", image: "/images/phones/samsung-galaxy-s22-plus-5g.jpg", brand: "Samsung", category: "Smartphone", description: "More room to view.", price: 59900, countInStock: 5, rating: 4.5, numReviews: 120, isFeatured: false, isBestSeller: false, specs: { RAM: "8GB", Storage: "256GB" }, reviews: [] },
    { _id: 'p17', name: "Samsung Galaxy S22 Ultra 5G", image: "/images/phones/samsung-galaxy-s22-ultra-5g.jpg", brand: "Samsung", category: "Smartphone", description: "The first Galaxy S with built-in S Pen.", price: 79900, countInStock: 15, rating: 4.7, numReviews: 250, isFeatured: false, isBestSeller: true, specs: { RAM: "12GB", Storage: "256GB" }, reviews: [] },
    { _id: 'p18', name: "Samsung Galaxy S23 Plus 5G", image: "/images/phones/samsung-galaxy-s23-plus-5g.jpg", brand: "Samsung", category: "Smartphone", description: "Share the epic.", price: 84900, countInStock: 22, rating: 4.6, numReviews: 110, isFeatured: false, isBestSeller: false, specs: { RAM: "8GB", Storage: "256GB" }, reviews: [] },
    { _id: 'p19', name: "Samsung Galaxy S23 Ultra 5G", image: "/images/phones/samsung-galaxy-s23-ultra-5g.jpg", brand: "Samsung", category: "Smartphone", description: "Epic nights are coming.", price: 109900, countInStock: 30, rating: 4.8, numReviews: 190, isFeatured: true, isBestSeller: true, specs: { RAM: "12GB", Storage: "256GB" }, reviews: [] },
    { _id: 'p20', name: "Samsung Galaxy S24 5G", image: "/images/phones/samsung-galaxy-s24-5g-sm-s921.jpg", brand: "Samsung", category: "Smartphone", description: "Galaxy AI is here.", price: 79999, countInStock: 40, rating: 4.7, numReviews: 80, isFeatured: false, isBestSeller: true, specs: { RAM: "8GB", Storage: "256GB" }, reviews: [] },
    { _id: 'p21', name: "Samsung Galaxy S24 Plus 5G", image: "/images/phones/samsung-galaxy-s24-plus-5g-sm-s926.jpg", brand: "Samsung", category: "Smartphone", description: "More screen, more AI.", price: 99999, countInStock: 25, rating: 4.7, numReviews: 60, isFeatured: false, isBestSeller: false, specs: { RAM: "12GB", Storage: "256GB" }, reviews: [] },
    { _id: 'p22', name: "Samsung Galaxy S24 Ultra", image: "/images/phones/samsung-galaxy-s24-ultra-5g-sm-s928-stylus.jpg", brand: "Samsung", category: "Smartphone", description: "Welcome to the era of mobile AI.", price: 129999, countInStock: 30, rating: 4.9, numReviews: 95, isFeatured: true, isBestSeller: true, specs: { RAM: "12GB", Storage: "512GB" }, reviews: [] },
    { _id: 'p23', name: "Samsung Galaxy S25", image: "/images/phones/samsung-galaxy-s25-sm-s931.jpg", brand: "Samsung", category: "Smartphone", description: "The next evolution in AI smartphones.", price: 84999, countInStock: 60, rating: 4.8, numReviews: 20, isFeatured: true, isBestSeller: true, specs: { RAM: "12GB", Storage: "256GB" }, reviews: [] },
    { _id: 'p24', name: "Samsung Galaxy S25 Plus", image: "/images/phones/samsung-galaxy-s25-plus-sm-s936.jpg", brand: "Samsung", category: "Smartphone", description: "Larger canvas for peak productivity.", price: 104999, countInStock: 45, rating: 4.8, numReviews: 15, isFeatured: false, isBestSeller: false, specs: { RAM: "12GB", Storage: "512GB" }, reviews: [] },
    { _id: 'p25', name: "Samsung Galaxy S25 Ultra", image: "/images/phones/samsung-galaxy-s25-ultra-sm-s938.jpg", brand: "Samsung", category: "Smartphone", description: "The ultimate flagship experience.", price: 134999, countInStock: 50, rating: 5.0, numReviews: 40, isFeatured: true, isBestSeller: true, specs: { RAM: "16GB", Storage: "512GB" }, reviews: [] },
    { _id: 'p26', name: "Samsung Galaxy Z Flip3 5G", image: "/images/phones/samsung-galaxy-z-flip3-5g.jpg", brand: "Samsung", category: "Smartphone", description: "A good thing just got better.", price: 49999, countInStock: 10, rating: 4.5, numReviews: 150, isFeatured: false, isBestSeller: false, specs: { RAM: "8GB", Storage: "128GB" }, reviews: [] },
    { _id: 'p27', name: "Samsung Galaxy Z Fold Special Edition", image: "/images/phones/samsung-galaxy-z-fold-special-edition.jpg", brand: "Samsung", category: "Smartphone", description: "Exclusive Special Edition foldable.", price: 169999, countInStock: 5, rating: 4.7, numReviews: 10, isFeatured: true, isBestSeller: false, specs: { RAM: "16GB", Storage: "1TB" }, reviews: [] },
    { _id: 'p28', name: "Samsung Galaxy Z TriFold Concept", image: "/images/phones/samsung-galaxy-z-trifold-.jpg", brand: "Samsung", category: "Smartphone", description: "The future of foldables. Tri-fold display.", price: 199999, countInStock: 0, rating: 5.0, numReviews: 1, isFeatured: true, isBestSeller: false, specs: { RAM: "16GB", Storage: "1TB" }, reviews: [] },

    // Google
    { _id: 'p29', name: "Google Pixel 9 Pro", image: "/images/phones/google-pixel-9-pro-.jpg", brand: "Google", category: "Smartphone", description: "The all-pro AI Google phone.", price: 109999, countInStock: 25, rating: 4.8, numReviews: 60, isFeatured: true, isBestSeller: true, specs: { RAM: "16GB", Storage: "256GB" }, reviews: [] },

    // OnePlus
    { _id: 'p30', name: "OnePlus 12", image: "/images/phones/oneplus-12.jpg", brand: "OnePlus", category: "Smartphone", description: "Smooth Beyond Belief. Powered by Snapdragon 8 Gen 3.", price: 64999, countInStock: 50, rating: 4.6, numReviews: 150, isFeatured: true, isBestSeller: true, specs: { RAM: "12GB", Storage: "256GB" }, reviews: [] },

    // Xiaomi
    { _id: 'p31', name: "Xiaomi 17 Ultra", image: "/images/phones/xiaomi-17-ultra.jpg", brand: "Xiaomi", category: "Smartphone", description: "Legendary optics by Leica. HyperOS powered.", price: 119999, countInStock: 20, rating: 4.8, numReviews: 30, isFeatured: true, isBestSeller: false, specs: { RAM: "16GB", Storage: "512GB" }, reviews: [] },

    // Motorola
    { _id: 'p32', name: "Motorola Edge 2025", image: "/images/phones/motorola-edge-2025.jpg", brand: "Motorola", category: "Smartphone", description: "Endless edge design, blazing fast performance.", price: 54999, countInStock: 35, rating: 4.5, numReviews: 45, isFeatured: false, isBestSeller: false, specs: { RAM: "8GB", Storage: "256GB" }, reviews: [] },
];

module.exports = products;
