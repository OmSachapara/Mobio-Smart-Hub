const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const generateToken = require('../utils/generateToken');
const User = require('../models/userModel');
const Product = require('../models/productModel');
const { sendWelcomeEmail } = require('../utils/emailService');

// @desc    Register a new user
// @route   POST /api/users
// @access  Public
const registerUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        const userExists = await User.findOne({ email });
        if (userExists) {
            return res.status(400).json({ message: 'User already exists' });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const user = await User.create({
            name,
            email,
            password: hashedPassword,
            isAdmin: false,
        });

        // Send welcome email
        try {
            await sendWelcomeEmail(user);
            console.log(`✅ Welcome email sent to ${user.email}`);
        } catch (emailError) {
            console.error('❌ Failed to send welcome email:', emailError.message);
        }

        res.status(201).json({
            _id: user._id,
            name: user.name,
            email: user.email,
            isAdmin: user.isAdmin,
            twoFactorEnabled: user.twoFactorEnabled,
            twoFactorType: user.twoFactorType,
            token: generateToken(user._id),
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Auth user & get token
// @route   POST /api/users/login
// @access  Public
const authUser = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });

        if (user && (await bcrypt.compare(password, user.password))) {
            if (user.twoFactorEnabled) {
                // If Email 2FA, send the code now
                if (user.twoFactorType === 'email') {
                    const code = Math.floor(100000 + Math.random() * 900000).toString();
                    user.twoFactorCode = code;
                    user.twoFactorCodeExpires = Date.now() + 10 * 60 * 1000;
                    await user.save();
                    const { sendEmail } = require('../utils/emailService');
                    await sendEmail(user.email, 'twoFactorCode', { code });
                }

                return res.json({
                    _id: user._id,
                    name: user.name,
                    email: user.email,
                    twoFactorRequired: true,
                    twoFactorType: user.twoFactorType
                });
            }

            res.status(201).json({
                _id: user._id,
                name: user.name,
                email: user.email,
                isAdmin: user.isAdmin,
                twoFactorEnabled: user.twoFactorEnabled,
                twoFactorType: user.twoFactorType,
                token: generateToken(user._id),
            });
        } else {
            res.status(401).json({ message: 'Invalid email or password' });
        }
    } catch (error) {
        res.status(401).json({ message: error.message });
    }
};

// @desc    Get user profile
// @route   GET /api/users/profile
// @access  Private
const getUserProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user._id).select('-password');
        if (user) {
            res.json(user);
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Update user profile
// @route   PUT /api/users/profile
// @access  Private
const updateUserProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user._id);
        if (!user) return res.status(404).json({ message: 'User not found' });

        const { name, email, password, phone, addresses, preferences } = req.body;

        user.name = name || user.name;
        user.email = email || user.email;
        user.phone = phone !== undefined ? phone : user.phone;
        user.addresses = addresses || user.addresses;
        user.preferences = preferences ? { ...user.preferences, ...preferences } : user.preferences;

        if (password) {
            const salt = await bcrypt.genSalt(10);
            user.password = await bcrypt.hash(password, salt);
        }

        const updatedUser = await user.save();

        res.json({
            _id: updatedUser._id,
            name: updatedUser.name,
            email: updatedUser.email,
            isAdmin: updatedUser.isAdmin,
            phone: updatedUser.phone,
            addresses: updatedUser.addresses,
            preferences: updatedUser.preferences,
            twoFactorEnabled: updatedUser.twoFactorEnabled,
            twoFactorType: updatedUser.twoFactorType,
            token: generateToken(updatedUser._id),
        });
    } catch (error) {
        console.error('Profile update error:', error);
        res.status(400).json({ message: error.message });
    }
};

// @desc    Add user address
// @route   POST /api/users/addresses
// @access  Private
const addUserAddress = async (req, res) => {
    try {
        const user = await User.findById(req.user._id).select('addresses');
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        const { name, phone, address, city, state, pincode, type, isDefault } = req.body;

        const existingAddresses = user.addresses || [];
        const shouldBeDefault = isDefault || existingAddresses.length === 0;

        const newAddress = {
            _id: `addr_${Date.now()}`,
            name,
            phone,
            address,
            city,
            state,
            pincode,
            type: type || 'Home',
            isDefault: shouldBeDefault,
            createdAt: new Date().toISOString()
        };

        // If this is the new default, unset all others first
        if (shouldBeDefault && existingAddresses.length > 0) {
            await User.findByIdAndUpdate(
                req.user._id,
                { $set: { 'addresses.$[].isDefault': false } },
                { runValidators: false }
            );
        }

        // Push the new address atomically — avoids full-document validation on save()
        await User.findByIdAndUpdate(
            req.user._id,
            { $push: { addresses: newAddress } },
            { runValidators: false }
        );

        res.status(201).json(newAddress);
    } catch (error) {
        console.error('Add address error:', error);
        res.status(400).json({ message: error.message });
    }
};

// @desc    Update user address
// @route   PUT /api/users/addresses/:addressId
// @access  Private
const updateUserAddress = async (req, res) => {
    try {
        const user = await User.findById(req.user._id).select('addresses');
        if (!user || !user.addresses) {
            return res.status(404).json({ message: 'Address not found' });
        }

        const addressIndex = user.addresses.findIndex(addr => addr._id === req.params.addressId);
        if (addressIndex === -1) {
            return res.status(404).json({ message: 'Address not found' });
        }

        const { name, phone, address, city, state, pincode, type, isDefault } = req.body;
        const existing = user.addresses[addressIndex];

        const updatedAddress = {
            ...existing,
            name: name || existing.name,
            phone: phone || existing.phone,
            address: address || existing.address,
            city: city || existing.city,
            state: state || existing.state,
            pincode: pincode || existing.pincode,
            type: type || existing.type,
            isDefault: isDefault !== undefined ? isDefault : existing.isDefault,
            updatedAt: new Date().toISOString()
        };

        // If setting as default, unset all others first
        if (isDefault) {
            await User.findByIdAndUpdate(
                req.user._id,
                { $set: { 'addresses.$[].isDefault': false } },
                { runValidators: false }
            );
        }

        // Build the full updated addresses array and set it atomically
        const updatedAddresses = user.addresses.map((addr, i) =>
            i === addressIndex ? updatedAddress : addr
        );

        await User.findByIdAndUpdate(
            req.user._id,
            { $set: { addresses: updatedAddresses } },
            { runValidators: false }
        );

        res.json(updatedAddress);
    } catch (error) {
        console.error('Update address error:', error);
        res.status(400).json({ message: error.message });
    }
};

// @desc    Delete user address
// @route   DELETE /api/users/addresses/:addressId
// @access  Private
const deleteUserAddress = async (req, res) => {
    try {
        const user = await User.findById(req.user._id).select('addresses');
        if (!user || !user.addresses) {
            return res.status(404).json({ message: 'Address not found' });
        }

        const addressIndex = user.addresses.findIndex(addr => addr._id === req.params.addressId);
        if (addressIndex === -1) {
            return res.status(404).json({ message: 'Address not found' });
        }

        const deletedAddress = user.addresses[addressIndex];

        // Remove atomically — avoids full-document validation on save()
        await User.findByIdAndUpdate(
            req.user._id,
            { $pull: { addresses: { _id: req.params.addressId } } },
            { runValidators: false }
        );

        // If the deleted address was the default, promote the next one
        if (deletedAddress.isDefault && user.addresses.length > 1) {
            const nextDefault = user.addresses.find(addr => addr._id !== req.params.addressId);
            if (nextDefault) {
                await User.findByIdAndUpdate(
                    req.user._id,
                    { $set: { 'addresses.$[elem].isDefault': true } },
                    { arrayFilters: [{ 'elem._id': nextDefault._id }], runValidators: false }
                );
            }
        }

        res.json({ message: 'Address deleted successfully' });
    } catch (error) {
        console.error('Delete address error:', error);
        res.status(400).json({ message: error.message });
    }
};

// Stubbing out wishlist + recently viewed because they rely on arrays inside user Model that weren't rigorously formalized in schema. We map to preferences.
// @desc    Add product to wishlist
// @route   POST /api/users/wishlist/:productId
// @access  Private
const addToWishlist = async (req, res) => {
    try {
        const user = await User.findById(req.user._id);
        if (!user) return res.status(404).json({ message: 'User not found' });

        const product = await Product.findById(req.params.productId);
        if (!product) return res.status(404).json({ message: 'Product not found' });

        if (!user.preferences) user.preferences = {};
        if (!user.preferences.wishlist) user.preferences.wishlist = [];

        const existingIndex = user.preferences.wishlist.findIndex(item => String(item.productId) === req.params.productId);
        if (existingIndex !== -1) {
            return res.status(400).json({ message: 'Product already in wishlist' });
        }

        user.preferences.wishlist.push({
            productId: req.params.productId,
            addedAt: new Date().toISOString()
        });

        user.markModified('preferences');
        await user.save();
        res.status(201).json({ message: 'Product added to wishlist' });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Remove product from wishlist
// @route   DELETE /api/users/wishlist/:productId
// @access  Private
const removeFromWishlist = async (req, res) => {
    try {
        const user = await User.findById(req.user._id);
        if (!user || !user.preferences || !user.preferences.wishlist) {
            return res.status(404).json({ message: 'Product not in wishlist' });
        }

        const itemIndex = user.preferences.wishlist.findIndex(item => String(item.productId) === req.params.productId);
        if (itemIndex === -1) {
            return res.status(404).json({ message: 'Product not in wishlist' });
        }

        user.preferences.wishlist.splice(itemIndex, 1);
        user.markModified('preferences');
        await user.save();
        res.json({ message: 'Product removed from wishlist' });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Get user wishlist
// @route   GET /api/users/wishlist
// @access  Private
const getUserWishlist = async (req, res) => {
    try {
        const user = await User.findById(req.user._id);
        if (!user || !user.preferences || !user.preferences.wishlist || user.preferences.wishlist.length === 0) {
            return res.json([]);
        }

        const productIds = user.preferences.wishlist.map(w => w.productId);
        const products = await Product.find({ _id: { $in: productIds } });

        const wishlistWithProducts = user.preferences.wishlist.map(item => {
            const product = products.find(p => String(p._id) === String(item.productId));
            return {
                ...item,
                product: product || null
            };
        }).filter(item => item.product !== null);

        res.json(wishlistWithProducts);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Track recently viewed product
// @route   POST /api/users/recently-viewed/:productId
// @access  Private
const addRecentlyViewed = async (req, res) => {
    try {
        const user = await User.findById(req.user._id);
        if (!user) return res.status(404).json({ message: 'User not found' });

        if (!user.preferences) user.preferences = {};
        if (!user.preferences.recentlyViewed) user.preferences.recentlyViewed = [];

        user.preferences.recentlyViewed = user.preferences.recentlyViewed.filter(item => String(item.productId) !== req.params.productId);

        user.preferences.recentlyViewed.unshift({
            productId: req.params.productId,
            viewedAt: new Date().toISOString()
        });

        user.preferences.recentlyViewed = user.preferences.recentlyViewed.slice(0, 20);
        user.markModified('preferences');
        await user.save();

        res.json({ message: 'Product added to recently viewed' });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Get recently viewed products
// @route   GET /api/users/recently-viewed
// @access  Private
const getRecentlyViewed = async (req, res) => {
    try {
        const user = await User.findById(req.user._id);
        if (!user || !user.preferences || !user.preferences.recentlyViewed) {
            return res.json([]);
        }

        const productIds = user.preferences.recentlyViewed.map(r => r.productId);
        const products = await Product.find({ _id: { $in: productIds } });

        const recentlyViewedWithProducts = user.preferences.recentlyViewed.map(item => {
            const product = products.find(p => String(p._id) === String(item.productId));
            return {
                ...item,
                product: product || null
            };
        }).filter(item => item.product !== null);

        res.json(recentlyViewedWithProducts);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Verify 2FA at login
// @route   POST /api/users/login/2fa
// @access  Public
const verifyLogin2FA = async (req, res) => {
    try {
        const { userId, code } = req.body;
        const user = await User.findById(userId);

        if (!user || !user.twoFactorEnabled) {
            return res.status(400).json({ message: '2FA not enabled for this user' });
        }

        const { verify2FACode } = require('./twoFactorController');
        const isValid = verify2FACode(user, code);

        if (isValid) {
            // Clear email code if it was used
            if (user.twoFactorType === 'email') {
                user.twoFactorCode = undefined;
                user.twoFactorCodeExpires = undefined;
                await user.save();
            }

            res.json({
                _id: user._id,
                name: user.name,
                email: user.email,
                isAdmin: user.isAdmin,
                twoFactorEnabled: user.twoFactorEnabled,
                twoFactorType: user.twoFactorType,
                token: generateToken(user._id),
            });
        } else {
            res.status(401).json({ message: 'Invalid security code' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get all users
// @route   GET /api/users
// @access  Private/Admin
const getUsers = async (req, res) => {
    try {
        const users = await User.find({}).select('-password');
        res.json(users);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

module.exports = {
    registerUser,
    authUser,
    getUserProfile,
    updateUserProfile,
    getUsers,
    addUserAddress,
    updateUserAddress,
    deleteUserAddress,
    addToWishlist,
    removeFromWishlist,
    getUserWishlist,
    addRecentlyViewed,
    getRecentlyViewed,
    verifyLogin2FA
};
