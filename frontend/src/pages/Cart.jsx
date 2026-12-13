import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Minus, Plus, ShoppingBag } from 'lucide-react';
import { useCartStore } from '../store/cartStore';

function Cart() {
  const navigate = useNavigate();
  const items = useCartStore(state => state.items);
  const removeItem = useCartStore(state => state.removeItem);
  const updateQuantity = useCartStore(state => state.updateQuantity);
  const getTotal = useCartStore(state => state.getTotal);

  const formatPrice = (num) => num?.toLocaleString('fa-IR');

  const getImage = (image) => {
    if (!image) return 'https://via.placeholder.com/200';
    if (typeof image === 'string') return `http://localhost:5000${image}`;
    return 'https://via.placeholder.com/200';
  };

  if (items.length === 0) {
    return (
      <div className="max-w-5xl mx-auto px-6 py-24 text-center" dir="rtl">
        <ShoppingBag size={64} className="text-gray-300 mx-auto mb-6" />
        <h1 className="text-2xl font-bold text-gray-900 mb-3">سبد خرید خالی است</h1>
        <p className="text-gray-500 mb-8">هنوز محصولی به سبد اضافه نکردی</p>
        <Link
          to="/products"
          className="inline-block bg-linear-to-r from-[#F5C57A] to-[#C98A38] hover:from-[#E8A94E] hover:to-[#B37828] text-white px-8 py-3 rounded-xl transition font-medium"
        >
          مشاهده محصولات
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-6 py-16" dir="rtl">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">سبد خرید</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        <div className="lg:col-span-2 space-y-4">
          {items.map(item => (
            <div key={item.id} className="bg-white rounded-2xl shadow-sm p-4 flex items-center gap-4">
              
              <div className="w-24 h-24 rounded-xl overflow-hidden bg-gray-100 shrink-0">
                <img 
                  src={getImage(item.image)} 
                  alt={item.name} 
                  className="w-full h-full object-cover" 
                />
              </div>

              <div className="flex-1">
                <h3 className="font-medium text-gray-900 mb-2">{item.name}</h3>
                <div className="flex items-center gap-3 text-xs text-gray-500">
                  <span>{item.weight} گرم</span>
                  <span>•</span>
                  <span>عیار {item.karat}</span>
                </div>
                <p className="text-sm font-bold text-yellow-700 mt-2">
                  {formatPrice(item.final_price)} تومان
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  className="p-2 rounded-lg border border-gray-200 hover:border-gray-900 transition"
                >
                  <Minus size={14} />
                </button>
                <span className="w-8 text-center font-medium">{item.quantity}</span>
                <button
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  className="p-2 rounded-lg border border-gray-200 hover:border-gray-900 transition"
                >
                  <Plus size={14} />
                </button>
              </div>

              <button
                onClick={() => removeItem(item.id)}
                className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition"
              >
                <Trash2 size={18} />
              </button>
            </div>
          ))}
        </div>

        <div className="lg:col-span-1">
          <div className="bg-white rounded-2xl shadow-sm p-6 sticky top-24">
            <h2 className="font-bold text-gray-900 mb-6">خلاصه سفارش</h2>

            <div className="flex justify-between text-sm mb-3">
              <span className="text-gray-600">تعداد اقلام</span>
              <span className="font-medium">{items.length}</span>
            </div>

            <div className="flex justify-between text-sm mb-6 pb-6 border-b border-gray-100">
              <span className="text-gray-600">جمع کل</span>
              <span className="font-bold text-yellow-700">
                {formatPrice(getTotal())} تومان
              </span>
            </div>

            <button
              onClick={() => navigate('/checkout')}
              className="w-full bg-linear-to-r from-[#F5C57A] to-[#C98A38] hover:from-[#E8A94E] hover:to-[#B37828] text-white py-3 rounded-xl transition font-medium"
            >
              ادامه و ثبت سفارش
            </button>

            <Link
              to="/products"
              className="block text-center text-sm text-gray-500 hover:text-gray-900 mt-4 transition"
            >
              ادامه خرید
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Cart;