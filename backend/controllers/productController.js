const Product = require('../models/productModel');
const Order = require('../models/orderModel');

// @desc    Fetch all products with advanced filtering
// @route   GET /api/products
// @access  Public
const getProducts = async (req, res) => {
    try {
        const {
            keyword = '',
            brand = '',
            category = '',
            subcategory = '',
            minPrice = 0,
            maxPrice = 999999,
            rating = 0,
            sortBy = 'name',
            sortOrder = 'asc',
            pageNumber = 1,
            pageSize = 12
        } = req.query;

        const query = {};

        if (keyword) {
            query.$or = [
                { name: { $regex: keyword, $options: 'i' } },
                { brand: { $regex: keyword, $options: 'i' } },
                { category: { $regex: keyword, $options: 'i' } },
                { description: { $regex: keyword, $options: 'i' } }
            ];
        }

        if (brand) query.brand = new RegExp(`^${brand}$`, 'i');
        if (category) query.category = new RegExp(`^${category}$`, 'i');
        if (subcategory) query.subcategory = new RegExp(`^${subcategory}$`, 'i');
        
        query.price = { $gte: Number(minPrice), $lte: Number(maxPrice) };
        if (Number(rating) > 0) {
            query.rating = { $gte: Number(rating) };
        }

        // Sorting
        let sortObj = {};
        const sortDirection = sortOrder === 'desc' ? -1 : 1;
        switch (sortBy) {
            case 'price':
                sortObj.price = sortDirection;
                break;
            case 'rating':
                sortObj.rating = sortDirection;
                break;
            case 'reviews':
                sortObj.numReviews = sortDirection;
                break;
            case 'newest':
                sortObj.createdAt = sortDirection;
                break;
            default:
                sortObj.name = sortDirection;
                break;
        }

        const page = Number(pageNumber);
        const limit = Number(pageSize);
        const skip = limit * (page - 1);

        const count = await Product.countDocuments(query);
        const products = await Product.find(query)
            .sort(sortObj)
            .limit(limit)
            .skip(skip);

        const brands = await Product.distinct('brand');
        const categories = await Product.distinct('category');
        const subcategories = await Product.distinct('subcategory');
        
        const priceStats = await Product.aggregate([
            { $group: { _id: null, min: { $min: "$price" }, max: { $max: "$price" } } }
        ]);

        const priceRange = {
            min: priceStats.length > 0 ? priceStats[0].min : 0,
            max: priceStats.length > 0 ? priceStats[0].max : 0
        };

        res.json({ 
            products, 
            page, 
            pages: Math.ceil(count / limit),
            total: count,
            filters: {
                brands: brands.filter(Boolean).sort(),
                categories: categories.filter(Boolean).sort(),
                subcategories: subcategories.filter(Boolean).sort(),
                priceRange
            }
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Fetch single product
// @route   GET /api/products/:id
// @access  Public
const getProductById = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (product) {
            res.json(product);
        } else {
            res.status(404).json({ message: 'Product not found' });
        }
    } catch(err) {
        res.status(404).json({ message: 'Product not found' });
    }
};

// @desc    Create new review
// @route   POST /api/products/:id/reviews
// @access  Private
const createProductReview = async (req, res) => {
    try {
        const { rating, comment, images } = req.body;
        const product = await Product.findById(req.params.id);

        if (!product) return res.status(404).json({ message: 'Product not found' });

        const alreadyReviewed = product.reviews.find(r => String(r.user) === String(req.user._id));
        if (alreadyReviewed) return res.status(400).json({ message: 'Product already reviewed' });

        const review = {
            name: req.user.name,
            rating: Number(rating),
            comment,
            images: images || [],
            user: req.user._id,
            verified: false,
            status: 'pending'
        };

        const userOrders = await Order.find({ user: req.user._id, isPaid: true });
        const hasPurchased = userOrders.some(order => 
            order.orderItems.some(item => String(item.product) === String(req.params.id))
        );
        
        if (hasPurchased) {
            review.verified = true;
            review.status = 'approved';
        }

        product.reviews.push(review);
        product.numReviews = product.reviews.length;
        product.rating = product.reviews.reduce((acc, r) => r.rating + acc, 0) / product.reviews.length;

        await product.save();
        res.status(201).json({ message: 'Review added successfully', review });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

// @desc    Vote on review helpfulness
// @route   POST /api/products/:id/reviews/:reviewId/vote
// @access  Private
const voteOnReview = async (req, res) => {
    try {
        const { helpful } = req.body;
        const product = await Product.findById(req.params.id);
        
        if (!product) return res.status(404).json({ message: 'Product not found' });
        
        const review = product.reviews.id(req.params.reviewId);
        if (!review) return res.status(404).json({ message: 'Review not found' });
        
        const existingVoteIndex = review.helpfulVotes.findIndex(vote => String(vote.user) === String(req.user._id));
        
        if (existingVoteIndex !== -1) {
            const oldVote = review.helpfulVotes[existingVoteIndex];
            if (oldVote.helpful) review.helpful--;
            else review.notHelpful--;
            
            review.helpfulVotes[existingVoteIndex] = {
                user: req.user._id,
                helpful: helpful,
                votedAt: new Date()
            };
        } else {
            review.helpfulVotes.push({
                user: req.user._id,
                helpful: helpful,
                votedAt: new Date()
            });
        }
        
        if (helpful) review.helpful++;
        else review.notHelpful++;
        
        await product.save();
        res.json({ message: 'Vote recorded successfully' });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Get product reviews with filtering and sorting
// @route   GET /api/products/:id/reviews
// @access  Public
const getProductReviews = async (req, res) => {
    try {
        const { rating, sortBy = 'newest', page = 1, limit = 10 } = req.query;
        const product = await Product.findById(req.params.id);
        
        if (!product) return res.status(404).json({ message: 'Product not found' });
        
        let reviews = product.reviews.filter(review => review.status === 'approved');
        
        if (rating) {
            reviews = reviews.filter(review => review.rating === Number(rating));
        }
        
        switch (sortBy) {
            case 'helpful': reviews.sort((a, b) => b.helpful - a.helpful); break;
            case 'rating-high': reviews.sort((a, b) => b.rating - a.rating); break;
            case 'rating-low': reviews.sort((a, b) => a.rating - b.rating); break;
            case 'oldest': reviews.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt)); break;
            case 'newest':
            default: reviews.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        }
        
        const startIndex = (page - 1) * limit;
        const endIndex = startIndex + Number(limit);
        const paginatedReviews = reviews.slice(startIndex, endIndex);
        
        const ratingDistribution = {
            5: reviews.filter(r => r.rating === 5).length,
            4: reviews.filter(r => r.rating === 4).length,
            3: reviews.filter(r => r.rating === 3).length,
            2: reviews.filter(r => r.rating === 2).length,
            1: reviews.filter(r => r.rating === 1).length
        };
        
        res.json({
            reviews: paginatedReviews,
            totalReviews: reviews.length,
            currentPage: Number(page),
            totalPages: Math.ceil(reviews.length / limit),
            ratingDistribution,
            averageRating: product.rating
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Create a product
// @route   POST /api/products
// @access  Private/Admin
const createProduct = async (req, res) => {
    try {
        const { 
            name, 
            price, 
            originalPrice,
            description, 
            image, 
            brand, 
            category, 
            countInStock 
        } = req.body;

        const product = new Product({
            name: name || 'Sample name',
            price: price || 0,
            originalPrice: originalPrice || price || 0,
            image: image || '/images/sample.jpg',
            brand: brand || 'Sample brand',
            category: category || 'Sample category',
            countInStock: countInStock || 0,
            description: description || 'Sample description',
            numReviews: 0,
            rating: 0,
            isFeatured: false,
            isBestSeller: false,
            specs: {},
            reviews: [],
        });

        const createdProduct = await product.save();
        res.status(201).json(createdProduct);
    } catch(err) {
        res.status(400).json({ message: err.message });
    }
};

// @desc    Update a product
// @route   PUT /api/products/:id
// @access  Private/Admin
const updateProduct = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) return res.status(404).json({ message: 'Product not found' });

        const { name, price, originalPrice, description, image, brand, category, countInStock, isFeatured, isBestSeller } = req.body;

        if (name !== undefined) product.name = name;
        if (price !== undefined) product.price = price;
        if (originalPrice !== undefined) product.originalPrice = originalPrice;
        if (description !== undefined) product.description = description;
        if (image !== undefined) product.image = image;
        if (brand !== undefined) product.brand = brand;
        if (category !== undefined) product.category = category;
        if (countInStock !== undefined) product.countInStock = countInStock;
        if (isFeatured !== undefined) product.isFeatured = isFeatured;
        if (isBestSeller !== undefined) product.isBestSeller = isBestSeller;

        const updatedProduct = await product.save();
        res.json(updatedProduct);
    } catch(err) {
        res.status(400).json({ message: err.message });
    }
};

// @desc    Delete a product
// @route   DELETE /api/products/:id
// @access  Private/Admin
const deleteProduct = async (req, res) => {
    try {
        console.log(`🗑️ [Admin] Attempting to delete product with ID: ${req.params.id}`);
        const product = await Product.findByIdAndDelete(req.params.id);
        
        if (!product) {
            console.warn(`⚠️ [Admin] Product not found for deletion: ${req.params.id}`);
            return res.status(404).json({ message: 'Product not found' });
        }

        console.log(`✅ [Admin] Product removed successfully: ${product.name} (${product._id})`);
        res.json({ message: 'Product removed' });
    } catch(err) {
        console.error(`❌ [Admin] Error deleting product: ${err.message}`);
        res.status(400).json({ message: err.message });
    }
};

// @desc    Update product inventory
// @route   PUT /api/products/:id/inventory
// @access  Private/Admin
const updateProductInventory = async (req, res) => {
    try {
        const { countInStock, lowStockThreshold = 5 } = req.body;
        const product = await Product.findById(req.params.id);
        
        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }

        product.countInStock = Number(countInStock);
        product.lowStockThreshold = Number(lowStockThreshold);
        product.lowStock = product.countInStock <= product.lowStockThreshold && product.countInStock > 0;
        product.outOfStock = product.countInStock === 0;

        const updatedProduct = await product.save();
        res.json(updatedProduct);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Get low stock products
// @route   GET /api/products/low-stock
// @access  Private/Admin
const getLowStockProducts = async (req, res) => {
    try {
        const products = await Product.find({
            $or: [
                { lowStock: true },
                { outOfStock: true },
                { countInStock: { $lte: 5 } }
            ]
        });
        res.json(products);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Get inventory report
// @route   GET /api/products/inventory-report
// @access  Private/Admin
const getInventoryReport = async (req, res) => {
    try {
        const products = await Product.find({});
        
        const report = {
            totalProducts: products.length,
            inStock: products.filter(p => p.countInStock > 5).length,
            lowStock: products.filter(p => (p.lowStock || p.countInStock <= 5) && p.countInStock > 0).length,
            outOfStock: products.filter(p => p.countInStock === 0).length,
            totalInventoryValue: products.reduce((sum, p) => sum + (p.price * p.countInStock), 0),
            lowStockProducts: products.filter(p => p.lowStock || p.countInStock <= 5),
            categories: {}
        };

        products.forEach(product => {
            if (!report.categories[product.category]) {
                report.categories[product.category] = { total: 0, inStock: 0, lowStock: 0, outOfStock: 0, value: 0 };
            }
            const cat = report.categories[product.category];
            cat.total++;
            cat.value += product.price * product.countInStock;
            
            if (product.countInStock === 0) cat.outOfStock++;
            else if (product.countInStock <= 5) cat.lowStock++;
            else cat.inStock++;
        });

        res.json(report);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Get counts of products by brand
// @route   GET /api/products/brand-counts
// @access  Public
const getBrandCounts = async (req, res) => {
    try {
        const counts = await Product.aggregate([
            {
                $group: {
                    _id: "$brand",
                    count: { $sum: 1 }
                }
            },
            {
                $project: {
                    brand: "$_id",
                    count: 1,
                    _id: 0
                }
            }
        ]);
        res.json(counts);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { 
    getProducts, 
    getProductById, 
    createProduct, 
    updateProduct, 
    deleteProduct,
    updateProductInventory,
    getLowStockProducts,
    getInventoryReport,
    getBrandCounts,
    createProductReview,
    voteOnReview,
    getProductReviews
};