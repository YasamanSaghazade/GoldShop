import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Calculator, ShoppingCart, Check } from 'lucide-react';
import api from '../services/api';
import { useCartStore } from '../store/cartStore';

function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const addItem = useCartStore(state => state.addItem);

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedImage, setSelectedImage] = useState(0);

  const [price, setPrice] = useState(null);
  const [calculating, setCalculating] = useState(false);
  const [priceError, setPriceError] = useState('');
  const [added, setAdded] = useState(false);

  useEffect(() => {
    api.get(`/products/${id}`)
      .then(res => setProduct(res.data.product))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  const getImages = () => {
    let imgs = product?.images;
    if (typeof imgs === 'string') {
      try { imgs = JSON.parse(imgs); } catch { imgs = []; }
    }
    return Array.isArray(imgs) ? imgs : [];
  };

  const handleCalculate = async () => {
    setCalculating(true);
    setPriceError('');
    try {
      const res = await api.get(`/prices/calculate/${id}`);
      setPrice(res.data);
    } catch (err) {
      setPriceError(err.response?.data?.message || 'خطا در محاسبه قیمت');
    } finally {
      setCalculating(false);
    }
  };

  const handleAddToCart = async () => {
    if (!price) {
      await handleCalculate();
      return;
    }

    const images = getImages();
    addItem(
      {
        id: product.id,
        name: product.name,
        images: images,
        weight: product.weight,
        karat: product.karat,
      },
      price
    );

    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const formatPrice = (num) => {
    return num?.toLocaleString('fa-IR');
  };

  if (loading) return <p className="text-center py-20">در حال بارگذاری...</p>;
  if (error) return <p className="text-center py-20 text-red-500">خطا: {error}</p>;
  if (!product) return null;

  const images = getImages();

  return (
    <div className="max-w-5xl mx-auto px-6 py-16" dir="rtl">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

        <div>
          <div className="aspect-square rounded-2xl overflow-hidden bg-gray-100 mb-4">
            <img 
              src={images[selectedImage] ? `http://localhost:5000${images[selectedImage]}` : 'https://via.placeholder.com/500'} 
              alt={product.name} 
              className="w-full h-full object-cover" 
            />
          </div>

          {images.length > 1 && (
            <div className="grid grid-cols-4 gap-3">
              {images.map((src, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={`aspect-square rounded-xl overflow-hidden border-2 transition ${
                    selectedImage === i ? 'border-yellow-500' : 'border-transparent'
                  }`}
                >
                  <img src={`http://localhost:5000${src}`} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">{product.name}</h1>
          
          <p className="text-gray-600 leading-relaxed mb-6">
            {product.description || 'توضیحات برای این محصول ثبت نشده است.'}
          </p>

          <div className="grid grid-cols-3 gap-4 mb-8">
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <p className="text-xs text-gray-500 mb-1">وزن</p>
              <p className="font-bold text-gray-900">{product.weight} گرم</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <p className="text-xs text-gray-500 mb-1">عیار</p>
              <p className="font-bold text-gray-900">{product.karat}</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <p className="text-xs text-gray-500 mb-1">موجودی</p>
              <p className="font-bold text-gray-900">{product.stock}</p>
            </div>
          </div>

          <button
            onClick={handleCalculate}
            disabled={calculating}
            className="w-full flex items-center justify-center gap-2 bg-linear-to-r from-[#F5C57A] to-[#C98A38] hover:from-[#E8A94E] hover:to-[#B37828] text-white py-4 rounded-xl transition font-medium disabled:opacity-50"
          >
            <Calculator size={20} />
            {calculating ? 'در حال محاسبه...' : 'محاسبه قیمت لحظه‌ای'}
          </button>

          {priceError && (
            <p className="text-red-500 text-sm mt-4 text-center">{priceError}</p>
          )}

          {price && (
            <>
              <div className="mt-6 bg-yellow-50 border border-yellow-200 rounded-2xl p-6 space-y-3">
                <h3 className="font-bold text-gray-900 mb-4">جزئیات قیمت</h3>

                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">قیمت پایه ({product.weight} گرم)</span>
                  <span className="font-medium">{formatPrice(price.base_price)} تومان</span>
                </div>

                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">اجرت ({product.wage_percent}٪)</span>
                  <span className="font-medium">{formatPrice(price.wage)} تومان</span>
                </div>

                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">سود ({product.profit_percent}٪)</span>
                  <span className="font-medium">{formatPrice(price.profit)} تومان</span>
                </div>

                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">مالیات ({price.tax_percent}٪)</span>
                  <span className="font-medium">{formatPrice(price.tax)} تومان</span>
                </div>

                <div className="border-t border-yellow-200 pt-3 flex justify-between">
                  <span className="font-bold text-gray-900">قیمت نهایی</span>
                  <span className="font-bold text-yellow-700 text-lg">
                    {formatPrice(price.final_price)} تومان
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3 mt-4">
                <button
                  onClick={handleAddToCart}
                  className="flex-1 flex items-center justify-center gap-2 bg-gray-900 hover:bg-gray-800 text-white py-4 rounded-xl transition font-medium"
                >
                  {added ? (
                    <>
                      <Check size={20} />
                      به سبد اضافه شد
                    </>
                  ) : (
                    <>
                      <ShoppingCart size={20} />
                      افزودن به سبد خرید
                    </>
                  )}
                </button>
                <button
                  onClick={() => navigate('/cart')}
                  className="border border-gray-200 hover:border-gray-900 text-gray-900 py-4 px-6 rounded-xl transition font-medium"
                >
                  مشاهده سبد
                </button>
              </div>
            </>
          )}
        </div>

      </div>
    </div>
  );
}

export default ProductDetail;