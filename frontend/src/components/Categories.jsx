import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchBrandCounts } from '../api/productApi';
import './Categories.css';

const Categories = () => {
    const navigate = useNavigate();
    const [brandCounts, setBrandCounts] = useState({});
    const [loading, setLoading] = useState(true);

    const categoriesList = [
        {
            id: 1,
            name: 'Apple',
            icon: '/images/phones/apple-iphone-16-pro-max.jpg',
            bg: '#1A1A24',
            border: '#2A2A3A',
            isImage: true
        },
        {
            id: 2,
            name: 'Samsung',
            icon: '/images/phones/samsung-galaxy-s25-ultra-sm-s938.jpg',
            bg: '#1A1A24',
            border: '#2A2A3A',
            isImage: true
        },
        {
            id: 3,
            name: 'Google',
            icon: '/images/phones/google-pixel-9-pro-.jpg',
            bg: '#1A1A24',
            border: '#2A2A3A',
            isImage: true
        },
        {
            id: 4,
            name: 'OnePlus',
            icon: '/images/phones/oneplus-12.jpg',
            bg: '#1A1A24',
            border: '#2A2A3A',
            isImage: true
        },
        {
            id: 5,
            name: 'Xiaomi',
            icon: '/images/phones/xiaomi-17-ultra.jpg',
            bg: '#1A1A24',
            border: '#2A2A3A',
            isImage: true
        },
        {
            id: 6,
            name: 'Motorola',
            icon: '/images/phones/motorola-edge-2025.jpg',
            bg: '#1A1A24',
            border: '#2A2A3A',
            isImage: true
        }
    ];

    useEffect(() => {
        const getCounts = async () => {
            try {
                const data = await fetchBrandCounts();
                // Convert array of {brand, count} to object {brandName: count}
                const countsObj = data.reduce((acc, item) => {
                    acc[item.brand.toLowerCase()] = item.count;
                    return acc;
                }, {});
                setBrandCounts(countsObj);
            } catch (error) {
                console.error('Error fetching brand counts:', error);
            } finally {
                setLoading(false);
            }
        };
        getCounts();
    }, []);

    const handleCategoryClick = (brandName) => {
        // Normalize name for URL (lowercase and replace spaces with hyphens)
        const urlFriendlyName = brandName.toLowerCase().replace(/\s+/g, '-');
        navigate(`/brand/${urlFriendlyName}`);
    };

    return (
        <section className="categories section">
            <div className="container">
                <h2 className="section-title">Shop by Brand</h2>
                <p className="section-subtitle">
                    Explore your favorite mobile brands
                </p>

                <div className="categories-grid">
                    {categoriesList.map(category => (
                        <div 
                            key={category.id} 
                            className="category-card"
                            onClick={() => handleCategoryClick(category.name)}
                        >
                            <div
                                className="category-icon"
                                style={{ 
                                    background: category.bg,
                                    border: `1px solid ${category.border}`
                                }}
                            >
                                {category.isImage ? (
                                    <img src={category.icon} alt={category.name} className="category-img" />
                                ) : (
                                    <span>{category.icon}</span>
                                )}
                            </div>
                            <h3 className="category-name">{category.name}</h3>
                            <p className="category-count">
                                {loading ? '...' : (brandCounts[category.name.toLowerCase()] || 0)} Products
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Categories;
