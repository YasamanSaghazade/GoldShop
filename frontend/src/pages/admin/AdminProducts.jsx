import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import api from '../../services/api';

function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchProducts = async () => {
    try {
      const res = await api.get('/products');
      setProducts(res.data.products);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = async (id) => {
    if (!confirm('مطمئنی می‌خوای این محصول رو حذف کنی؟')) return;

    try {
      await api.delete(`/products/${id}`);
      setProducts(products.filter(p => p.id !== id));
    } catch (err) {
      alert('خطا در حذف محصول');
    }
  };

  if (loading) return <p className="text-gray-500">در حال بارگذاری...</p>;

  return (
    <div dir="rtl">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold text-gray-900">محصولات</h1>
        <Link
          to="/admin/products/add"
          className="flex items-center gap-2 bg-linear-to-r from-[#F5C57A] to-[#C98A38] hover:from-[#E8A94E] hover:to-[#B37828] text-white px-5 py-2.5 rounded-xl transition font-medium"
        >
          <Plus size={18} />
          افزودن محصول
        </Link>
      </div>

      {products.length === 0 ? (
        <p className="text-gray-500 text-center py-16">محصولی وجود ندارد</p>
      ) : (
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-gray-600">
              <tr>
                <th className="text-right px-6 py-4 font-medium">ID</th>
                <th className="text-right px-6 py-4 font-medium">نام</th>
                <th className="text-right px-6 py-4 font-medium">وزن</th>
                <th className="text-right px-6 py-4 font-medium">عیار</th>
                <th className="text-right px-6 py-4 font-medium">موجودی</th>
                <th className="text-right px-6 py-4 font-medium">عملیات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {products.map(p => (
                <tr key={p.id} className="hover:bg-gray-50 transition">
                  <td className="px-6 py-4 text-gray-500">{p.id}</td>
                  <td className="px-6 py-4 font-medium text-gray-900">{p.name}</td>
                  <td className="px-6 py-4 text-gray-600">{p.weight} گرم</td>
                  <td className="px-6 py-4 text-gray-600">{p.karat}</td>
                  <td className="px-6 py-4 text-gray-600">{p.stock}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <Link
                        to={`/admin/products/edit/${p.id}`}
                        className="p-2 text-gray-500 hover:text-yellow-600 hover:bg-yellow-50 rounded-lg transition"
                      >
                        <Pencil size={16} />
                      </Link>
                      <button
                        onClick={() => handleDelete(p.id)}
                        className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default AdminProducts;