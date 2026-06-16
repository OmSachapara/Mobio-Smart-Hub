import React, { useState, useEffect, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { InteractiveProductCard } from '../components/ui/InteractiveProductCard';
import { fetchProducts } from '../api/productApi';
import SEO from '../components/SEO';
import { Search, SlidersHorizontal, ArrowLeft, Loader2, Sparkles } from 'lucide-react';
import './BrandPage.css';

const BRAND_META = {
    apple: { display: 'Apple', logo: '/logos/apple.png', accent: '#6366f1', tagline: 'Experience the Innovation of Pro', bgImg: 'https://images.unsplash.com/photo-1616348436168-de43ad0db179?q=80&w=1981&auto=format&fit=crop' },
    samsung: { display: 'Samsung', logo: '/logos/samsung.png', accent: '#3b82f6', tagline: 'Unfold Your World', bgImg: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?q=80&w=2070&auto=format&fit=crop' },
    oneplus: { display: 'OnePlus', logo: '/logos/one-plus.png', accent: '#ef4444', tagline: 'Never Settle for Less', bgImg: 'https://images.unsplash.com/photo-1678912990807-6869509df656?q=80&w=2052&auto=format&fit=crop' },
    google: { display: 'Google', logo: '/logos/google.png', accent: '#34a853', tagline: 'The Smartest Way to Connect', bgImg: 'https://images.unsplash.com/photo-1596742578443-7682ef5251cd?q=80&w=2069&auto=format&fit=crop' },
    xiaomi: { display: 'Xiaomi', logo: '/logos/xiaomi.png', accent: '#ff6900', tagline: 'Innovation for Everyone', bgImg: 'https://images.unsplash.com/photo-1612810806546-f0a22351e6b9?q=80&w=1974&auto=format&fit=crop' },
    motorola: { display: 'Motorola', logo: '/logos/MOTOROLA.png', accent: '#001431', tagline: 'Ready For Anything', bgImg: 'https://images.unsplash.com/photo-1601784551446-20c9e07cdbab?q=80&w=1976&auto=format&fit=crop' },
};

const DEFAULT_META = (name) => ({
    display: name,
    logo: null,
    accent: '#818cf8',
    tagline: 'Premium Smartphone Collection',
    bgImg: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=2000&auto=format&fit=crop'
});

const BrandPage = () => {
    const { brandName } = useParams();
    const meta = BRAND_META[brandName] || DEFAULT_META(brandName);

    const [allProducts, setAllProducts] = useState([]);
    const [uniqueBrands, setUniqueBrands] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [keyword, setKeyword] = useState('');
    const [minPrice, setMinPrice] = useState('');
    const [maxPrice, setMaxPrice] = useState('');
    const [minRating, setMinRating] = useState(0);
    const [sortBy, setSortBy] = useState('name');
    const [sortOrder, setSortOrder] = useState('asc');

    useEffect(() => {
        const load = async () => {
            setLoading(true);
            try {
                const data = await fetchProducts({ pageSize: 1000, pageNumber: 1 });
                const products = data.products || [];

                const brands = [...new Set(products.map(p => p.brand))].filter(Boolean).sort();
                setUniqueBrands(brands);

                const brandProducts = products.filter(
                    p => (p.brand || '').toLowerCase().replace(/\s+/g, '-') === brandName
                );
                setAllProducts(brandProducts);
            } catch {
                setError('Failed to load products');
            } finally {
                setLoading(false);
            }
        };
        load();
        setKeyword(''); setMinPrice(''); setMaxPrice(''); setMinRating(0);
        setSortBy('name'); setSortOrder('asc');
    }, [brandName]);

    const handleBrandChange = (e) => {
        const newBrand = e.target.value;
        if (newBrand) {
            const slug = newBrand.toLowerCase().replace(/\s+/g, '-');
            window.location.href = `/brand/${slug}`;
        }
    };

    const filtered = useMemo(() => {
        let result = [...allProducts];
        if (keyword) {
            const kw = keyword.toLowerCase();
            result = result.filter(p => (p.name || '').toLowerCase().includes(kw));
        }
        if (minPrice !== '') result = result.filter(p => p.price >= Number(minPrice));
        if (maxPrice !== '') result = result.filter(p => p.price <= Number(maxPrice));
        if (minRating > 0) result = result.filter(p => parseFloat(p.rating) >= minRating);

        result.sort((a, b) => {
            let va, vb;
            if (sortBy === 'price') { va = a.price; vb = b.price; }
            else if (sortBy === 'rating') { va = a.rating; vb = b.rating; }
            else if (sortBy === 'reviews') { va = a.numReviews; vb = b.numReviews; }
            else { va = (a.name || '').toLowerCase(); vb = (b.name || '').toLowerCase(); }
            if (va < vb) return sortOrder === 'asc' ? -1 : 1;
            if (va > vb) return sortOrder === 'asc' ? 1 : -1;
            return 0;
        });
        return result;
    }, [allProducts, keyword, minPrice, maxPrice, minRating, sortBy, sortOrder]);

    const toggleSort = (key) => {
        if (sortBy === key) setSortOrder(o => o === 'asc' ? 'desc' : 'asc');
        else { setSortBy(key); setSortOrder('asc'); }
    };

    return (
        <div className="brand-page-v2 dark">
            <SEO
                title={`${meta.display} Collection`}
                description={`Premium ${meta.display} smartphones at MOBIO SMART HUB.`}
                url={`/brand/${brandName}`}
            />

            {/* Premium Immersive Hero */}
            <header className="relative h-[60vh] min-h-[500px] w-full overflow-hidden flex items-start pt-32">
                <div className="absolute inset-0 z-0">
                    <img src={meta.bgImg} className="h-full w-full object-cover scale-105 blur-[2px] opacity-40" alt="Hero Background" />
                    <div className="absolute inset-0 bg-gradient-to-b from-brand-dark/20 via-brand-dark/60 to-brand-dark" />
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(99,102,241,0.15),transparent_50%)]" />
                </div>

                <div className="container relative z-10 px-6">
                    <Link to="/products" className="group mb-8 inline-flex items-center gap-2 text-sm font-medium text-white/60 transition-colors hover:text-brand-accent">
                        <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
                        Back to All Brands
                    </Link>

                    <div className="max-w-3xl space-y-4">
                        <div className="inline-flex items-center gap-2 rounded-full border border-brand-accent/20 bg-brand-accent/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-brand-accent backdrop-blur-md">
                            <Sparkles className="h-3 w-3" />
                            Official {meta.display} Store
                        </div>
                        <h1 className="text-6xl font-black text-white md:text-8xl tracking-tighter">
                            {meta.display}
                        </h1>
                        <p className="text-xl font-medium text-white/70 md:text-2xl leading-relaxed">
                            {meta.tagline}
                        </p>
                    </div>
                </div>
            </header>

            {/* Guaranteed Space */}
            <div className="h-32 w-full" aria-hidden="true" />

            <main className="container mt-12 relative z-20 pb-10 px-6">
                <div className="flex flex-col gap-10 lg:flex-row">
                    {/* Glassmorphic Filter Sidebar */}
                    <aside className="w-full lg:w-80 shrink-0 space-y-6">
                        <div className="rounded-[2rem] border border-white/5 bg-brand-dark/40 p-8 backdrop-blur-2xl shadow-premium">
                            <div className="flex items-center gap-2 mb-8 text-white">
                                <SlidersHorizontal className="h-5 w-5 text-brand-accent" />
                                <h2 className="text-lg font-bold">Refine Results</h2>
                            </div>

                            <div className="space-y-8">
                                <div className="space-y-3">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-white/40">Switch Collection</label>
                                    <select
                                        className="w-full rounded-2xl border border-white/10 bg-white/5 p-4 text-sm font-bold text-white outline-none transition-all focus:border-brand-accent/50 focus:bg-white/10"
                                        value={meta.display}
                                        onChange={handleBrandChange}
                                    >
                                        {uniqueBrands.map(b => (
                                            <option key={b} value={b} className="bg-brand-dark">{b}</option>
                                        ))}
                                    </select>
                                </div>

                                <div className="space-y-3">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-white/40">Quick Find</label>
                                    <div className="relative">
                                        <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/30" />
                                        <input
                                            type="text"
                                            placeholder="Look for a model..."
                                            className="w-full rounded-2xl border border-white/10 bg-white/5 p-4 pl-12 text-sm text-white outline-none placeholder:text-white/20 focus:border-brand-accent/50"
                                            value={keyword}
                                            onChange={e => setKeyword(e.target.value)}
                                        />
                                    </div>
                                </div>

                                <button
                                    className="w-full rounded-2xl bg-white/5 py-4 text-sm font-black text-white/60 transition-all hover:bg-white/10 hover:text-white"
                                    onClick={() => { setKeyword(''); setMinPrice(''); setMaxPrice(''); setMinRating(0); }}
                                >
                                    Reset Filters
                                </button>
                            </div>
                        </div>
                    </aside>

                    {/* Sequential Product Showcase */}
                    <div className="flex-1 space-y-8">
                        <div className="flex items-center justify-between rounded-full border border-white/5 bg-brand-dark/40 px-8 py-4 backdrop-blur-xl">
                            <div className="flex items-center gap-6">
                                {['name', 'price', 'rating'].map(key => (
                                    <button
                                        key={key}
                                        onClick={() => toggleSort(key)}
                                        className={`text-xs font-black uppercase tracking-widest transition-colors ${sortBy === key ? 'text-brand-accent' : 'text-white/40 hover:text-white/60'}`}
                                    >
                                        {key} {sortBy === key && (sortOrder === 'asc' ? '↑' : '↓')}
                                    </button>
                                ))}
                            </div>
                            <span className="text-xs font-bold text-white/20 uppercase tracking-widest">
                                {filtered.length} Exclusive Models
                            </span>
                        </div>

                        {loading ? (
                            <div className="flex h-96 flex-col items-center justify-center gap-4 text-white/40">
                                <Loader2 className="h-10 w-10 animate-spin text-brand-accent" />
                                <p className="text-xs font-black uppercase tracking-widest">Curating Experience...</p>
                            </div>
                        ) : filtered.length === 0 ? (
                            <div className="flex h-96 flex-col items-center justify-center gap-4 rounded-[3rem] border border-white/5 bg-brand-dark/20 text-center text-white/20">
                                <Search className="h-12 w-12 opacity-50" />
                                <h3 className="text-2xl font-black text-white">No results matching criteria</h3>
                                <p className="text-sm">Try broadening your search or switching brands</p>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3">
                                {filtered.map((product) => {
                                    const productBrandKey = (product.brand || '').toLowerCase().replace(/\s+/g, '');
                                    const brandLogo = BRAND_META[productBrandKey]?.logo;

                                    return (
                                        <InteractiveProductCard
                                            key={product._id}
                                            title={product.name}
                                            description={product.description}
                                            price={`₹${product.price?.toLocaleString('en-IN')}`}
                                            imageUrl={product.image}
                                            logoUrl={brandLogo}
                                            brand={product.brand}
                                            onClick={() => window.location.href = `/product/${product._id}`}
                                        />
                                    );
                                })}
                            </div>
                        )}
                    </div>
                </div>
                {/* Guaranteed Bottom Space */}
                <div className="h-40 w-full" aria-hidden="true" />
            </main>
        </div>
    );
};

export default BrandPage;
