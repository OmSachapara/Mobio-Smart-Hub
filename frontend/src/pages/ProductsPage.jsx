import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { fetchProducts } from '../api/productApi';
import SEO from '../components/SEO';
import { GridAnimation } from '../components/ui/mouse-following-line';
import { Sparkles, ArrowRight } from 'lucide-react';
import './ProductsPage.css';

const BRAND_META = {
    Apple: { accent: '#000000', logo: '/logos/apple.png', tagline: 'Think Different' },
    Samsung: { accent: '#1428A0', logo: '/logos/samsung.png', tagline: "Do What You Can't" },
    OnePlus: { accent: '#eb0029', logo: '/logos/one-plus.png', tagline: 'Never Settle' },
    Google: { accent: '#4285F4', logo: '/logos/google.png', tagline: 'Made by Google' },
    Xiaomi: { accent: '#FF6900', logo: '/logos/xiaomi.png', tagline: 'Innovation for Everyone' },
    Motorola: { accent: '#001431', logo: '/logos/MOTOROLA.png', tagline: 'Ready For Anything' },
};

const DEFAULT_META = { accent: '#102C57', emoji: '📱', tagline: 'Premium Smartphones' };

const getBrandMeta = (brand) => BRAND_META[brand] || DEFAULT_META;

const ProductsPage = () => {
    const [allProducts, setAllProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const load = async () => {
            try {
                const data = await fetchProducts({ pageSize: 1000, pageNumber: 1 });
                setAllProducts(data.products || []);
            } catch {
                setError('Failed to load brands');
            } finally {
                setLoading(false);
            }
        };
        load();
    }, []);

    const brands = useMemo(() => {
        const map = new Map();
        allProducts.forEach(p => {
            const b = p.brand || 'Other';
            if (!map.has(b)) {
                map.set(b, { name: b, count: 0, minPrice: Infinity, maxPrice: 0, sampleImage: null });
            }
            const entry = map.get(b);
            entry.count++;
            if (p.price < entry.minPrice) entry.minPrice = p.price;
            if (p.price > entry.maxPrice) entry.maxPrice = p.price;
            if (!entry.sampleImage && p.image) {
                entry.sampleImage = p.image;
            }
        });
        return Array.from(map.values()).sort((a, b) => b.count - a.count);
    }, [allProducts]);

    return (
        <div className="products-page-v2 bg-[#FEFAF6] text-[#102C57]">
            <SEO
                title="Shop by Brand"
                description="Explore smartphones by brand with AI-powered insights at MOBIO SMART HUB."
                url="/products"
            />

            {/* Resized Hero (Smaller Header) */}
            <div className="relative w-full py-12 md:py-16 flex flex-col items-center justify-center overflow-hidden border-b border-[#EADBC8]">
                <div className="absolute inset-0 z-0 opacity-[0.08]" aria-hidden="true">
                    <GridAnimation spacing={60} strokeLength={12} strokeWidth={1} />
                </div>

                <div className="container relative z-10 text-center px-4">
                    <div className="inline-flex items-center gap-2 rounded-full border border-[#DAC0A3]/50 bg-white/80 px-4 py-2 text-[10px] font-black uppercase tracking-widest text-[#102C57] shadow-sm mb-8 animate-fadeIn">
                        <Sparkles className="h-3.5 w-3.5 text-[#DAC0A3]" />
                        Explore Our Ecosystem
                    </div>

                    <h1 className="text-5xl md:text-8xl font-black tracking-tighter mb-6 text-[#102C57]">
                        Shop by{' '}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#102C57] to-[#3C4B66]">
                            Brand
                        </span>
                    </h1>

                    <p className="mt-4 max-w-2xl mx-auto text-[#3C4B66] text-sm md:text-xl font-semibold opacity-80">
                        {loading ? (
                            <span className="inline-flex items-center gap-2">
                                <span className="h-4 w-4 rounded-full border-2 border-[#102C57] border-t-transparent animate-spin" />
                                Analyzing worldwide collection...
                            </span>
                        ) : (
                            `Currently showcasing ${brands.length} premium brands and ${allProducts.length}+ verified smartphone models.`
                        )}
                    </p>
                </div>
            </div>

            <main className="container max-w-[1400px] px-6 pt-32 pb-24">
                {error && (
                    <div className="rounded-3xl border border-red-200 bg-red-50 p-8 text-center text-red-600">
                        <p className="font-bold">⚠️ {error}</p>
                    </div>
                )}

                {!loading && !error && (
                    <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 mt-8">
                        {brands.map(brand => {
                            const meta = getBrandMeta(brand.name);
                            const slug = brand.name.toLowerCase().replace(/\s+/g, '-');
                            return (
                                <Link
                                    key={brand.name}
                                    to={`/brand/${slug}`}
                                    className="brand-modern-card group"
                                    style={{ '--brand-accent': meta.accent }}
                                >
                                    <div className="card-top-accent" />

                                    <div className="brand-logo-container">
                                        {meta.logo ? (
                                            <img
                                                src={meta.logo}
                                                alt={brand.name}
                                                className="brand-logo-main"
                                            />
                                        ) : (
                                            <span className="brand-emoji-main">{meta.emoji}</span>
                                        )}
                                    </div>

                                    <div className="brand-card-content">
                                        <h2 className="brand-name-title">{brand.name}</h2>
                                        <p className="brand-tagline-text">{meta.tagline}</p>

                                        <div className="brand-meta-pills">
                                            <div className="stat-pill-v2">
                                                <span className="v2-val">{brand.count}</span>
                                                <span className="v2-lab">Phones</span>
                                            </div>
                                            <div className="stat-pill-v2">
                                                <span className="v2-val">₹{brand.minPrice.toLocaleString('en-IN')}</span>
                                                <span className="v2-lab">Starting</span>
                                            </div>
                                        </div>

                                        <div className="brand-card-footer">
                                            <span className="cta-txt">View Catalog</span>
                                            <div className="cta-icon-wrap">
                                                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            );
                        })}
                    </div>
                )}
            </main>
        </div>
    );
};

export default ProductsPage;
