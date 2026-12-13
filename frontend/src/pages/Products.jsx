import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal } from 'lucide-react';
import api from '../services/api';

function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryId = searchParams.get('category');
  const sortValue = searchParams.get('sort') || 'newest';

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [searchInput, setSearchInput] = useState(searchParams.get('search') || '');

  useEffect(() => {
    api.get('/categories')
      .then(res => setCategories(res.data.categories))
      .catch(err => console.error(err));
  }, []);

  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams();
    if (categoryId) params.append('category', categoryId);
    const search = searchParams.get('search');
    if (search) params.append('search', search);
    if (sortValue) params.append('sort', sortValue);

    api.get(`/products?${params.toString()}`)
      .then(res => setProducts(res.data.products))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, [categoryId, sortValue, searchParams]);

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams(searchParams);
    if (searchInput.trim()) {
      params.set('search', searchInput.trim());
    } else {
      params.delete('search');
    }
    setSearchParams(params);
  };

  const handleSortChange = (e) => {
    const params = new URLSearchParams(searchParams);
    params.set('sort', e.target.value);
    setSearchParams(params);
  };

  const handleCategoryClick = (id) => {
    const params = new URLSearchParams(searchParams);
    if (id) {
      params.set('category', id);
    } else {
      params.delete('category');
    }
    setSearchParams(params);
  };

  const getFirstImage = (images) => {
    let imgs = images;
    if (typeof imgs === 'string') {
      try { imgs = JSON.parse(imgs); } catch { imgs = []; }
    }
    if (Array.isArray(imgs) && imgs.length > 0) {
      return `http://localhost:5000${imgs[0]}`;
    }
    return 'https://via.placeholder.com/300';
  };

  const activeCategory = categories.find(c => c.id === parseInt(categoryId));

  return (
    <div className="max-w-5xl mx-auto px-6 py-16" dir="rtl">
      
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          {activeCategory ? activeCategory.name : 'همه محصولات'}
        </h1>
        <p className="text-gray-500 text-sm">
          {products.length} محصول
        </p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm p-4 mb-6 flex flex-col md:flex-row gap-4 items-stretch md:items-center">
        
        <form onSubmit={handleSearch} className="flex-1 relative">
          <Search size={18} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder="جستجوی محصول..."
            className="w-full border border-gray-200 rounded-xl pr-11 pl-4 py-2.5 focus:outline-none focus:border-yellow-500 transition"
          />
        </form>

        <div className="flex items-center gap-2">
          <SlidersHorizontal size={18} className="text-gray-400" />
          <select
            value={sortValue}
            onChange={handleSortChange}
            className="border border-gray-200 rounded-xl px-4 py-2.5 focus:outline-none focus:border-yellow-500 transition text-sm"
          >
            <option value="newest">جدیدترین</option>
            <option value="oldest">قدیمی‌ترین</option>
            <option value="weight_asc">سبک‌ترین</option>
            <option value="weight_desc">سنگین‌ترین</option>
          </select>
        </div>

      </div>

      <div className="flex flex-wrap gap-2 mb-8">
        <button
          onClick={() => handleCategoryClick(null)}
          className={`px-4 py-2 rounded-xl text-sm transition ${
            !categoryId
              ? 'bg-yellow-600 text-white'
              : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
          }`}
        >
          همه
        </button>
        {categories.map(cat => (
          <button
            key={cat.id}
            onClick={() => handleCategoryClick(cat.id)}
            className={`px-4 py-2 rounded-xl text-sm transition ${
              parseInt(categoryId) === cat.id
                ? 'bg-yellow-600 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {loading ? (
        <p className="text-center py-20 text-gray-500">در حال بارگذاری...</p>
      ) : error ? (
        <p className="text-center py-20 text-red-500">خطا: {error}</p>
      ) : products.length === 0 ? (
        <p className="text-center py-20 text-gray-500">محصولی یافت نشد</p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map(p => (
            <Link 
              key={p.id} 
              to={`/products/${p.id}`}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition group"
            >
              <div className="aspect-square overflow-hidden bg-gray-100">
                <img 
                  src={getFirstImage(p.images)} 
                  alt={p.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500" 
                />
              </div>
              <div className="p-4">
                <h3 className="font-medium text-gray-900 mb-3">{p.name}</h3>
                <div className="flex items-center justify-between">
                  <span className="inline-block bg-linear-to-r from-[#F5C57A] to-[#C98A38] text-white text-xs font-medium px-2.5 py-1 rounded-full">
                    {p.weight} گرم
                  </span>
                  <span className="text-xs text-gray-500">عیار {p.karat}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}

    </div>
  );
}

export default Products;