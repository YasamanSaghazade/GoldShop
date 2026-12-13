import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Upload, X } from 'lucide-react';
import api from '../../services/api';

function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState({
    name: '',
    slug: '',
    description: '',
    category_id: '',
    weight: '',
    karat: 18,
    wage_percent: '',
    profit_percent: 7,
    stock: '',
  });
  const [existingImages, setExistingImages] = useState([]);
  const [newImages, setNewImages] = useState([]);
  const [previews, setPreviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([
      api.get('/categories'),
      api.get(`/products/${id}`),
    ])
      .then(([catRes, prodRes]) => {
        setCategories(catRes.data.categories);
        const p = prodRes.data.product;
        setForm({
          name: p.name,
          slug: p.slug,
          description: p.description || '',
          category_id: p.category_id,
          weight: p.weight,
          karat: p.karat,
          wage_percent: p.wage_percent,
          profit_percent: p.profit_percent,
          stock: p.stock,
        });
        setExistingImages(Array.isArray(p.images) ? p.images : []);
      })
      .catch(err => setError(err.response?.data?.message || err.message))
      .finally(() => setLoading(false));
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleImages = (e) => {
    const files = Array.from(e.target.files);
    setNewImages(files);
    setPreviews(files.map(f => URL.createObjectURL(f)));
  };

  const removeExistingImage = (index) => {
    setExistingImages(existingImages.filter((_, i) => i !== index));
  };

  const removeNewImage = (index) => {
    setNewImages(newImages.filter((_, i) => i !== index));
    setPreviews(previews.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSaving(true);

    try {
      let newUrls = [];

      if (newImages.length > 0) {
        const formData = new FormData();
        newImages.forEach(img => formData.append('images', img));
        
        const uploadRes = await api.post('/upload', formData, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
        newUrls = uploadRes.data.urls;
      }

      const payload = {
        name: form.name,
        slug: form.slug,
        description: form.description,
        category_id: parseInt(form.category_id),
        weight: parseFloat(form.weight),
        karat: parseInt(form.karat),
        wage_percent: parseFloat(form.wage_percent),
        profit_percent: parseFloat(form.profit_percent),
        stock: parseInt(form.stock),
        images: [...existingImages, ...newUrls],
      };

      await api.put(`/products/${id}`, payload);
      navigate('/admin/products');
    } catch (err) {
      alert(JSON.stringify(err.response?.data, null, 2));
      setError(err.response?.data?.message || err.message || 'خطا');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <p className="text-gray-500">در حال بارگذاری...</p>;

  if (error) return <p className="text-red-500">خطا: {error}</p>;

  return (
    <div dir="rtl" className="max-w-3xl">
      <h1 className="text-2xl font-bold text-gray-900 mb-8">ویرایش محصول</h1>

      <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-sm p-8 space-y-6">

        <div className="grid grid-cols-2 gap-6">
          <div>
            <label className="block text-sm text-gray-700 mb-1">نام محصول *</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 focus:outline-none focus:border-yellow-500 transition"
              required
            />
          </div>

          <div>
            <label className="block text-sm text-gray-700 mb-1">Slug *</label>
            <input
              type="text"
              name="slug"
              value={form.slug}
              onChange={handleChange}
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 focus:outline-none focus:border-yellow-500 transition"
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-sm text-gray-700 mb-1">دسته‌بندی *</label>
          <select
            name="category_id"
            value={form.category_id}
            onChange={handleChange}
            className="w-full border border-gray-200 rounded-xl px-4 py-2.5 focus:outline-none focus:border-yellow-500 transition"
            required
          >
            {categories.map(cat => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm text-gray-700 mb-1">توضیحات</label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            rows={3}
            className="w-full border border-gray-200 rounded-xl px-4 py-2.5 focus:outline-none focus:border-yellow-500 transition"
          />
        </div>

        <div className="grid grid-cols-3 gap-6">
          <div>
            <label className="block text-sm text-gray-700 mb-1">وزن (گرم) *</label>
            <input
              type="number"
              step="0.001"
              name="weight"
              value={form.weight}
              onChange={handleChange}
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 focus:outline-none focus:border-yellow-500 transition"
              required
            />
          </div>

          <div>
            <label className="block text-sm text-gray-700 mb-1">عیار *</label>
            <select
              name="karat"
              value={form.karat}
              onChange={handleChange}
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 focus:outline-none focus:border-yellow-500 transition"
            >
              <option value={18}>18</option>
              <option value={21}>21</option>
              <option value={24}>24</option>
            </select>
          </div>

          <div>
            <label className="block text-sm text-gray-700 mb-1">موجودی *</label>
            <input
              type="number"
              name="stock"
              value={form.stock}
              onChange={handleChange}
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 focus:outline-none focus:border-yellow-500 transition"
              required
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6">
          <div>
            <label className="block text-sm text-gray-700 mb-1">درصد اجرت *</label>
            <input
              type="number"
              step="0.01"
              name="wage_percent"
              value={form.wage_percent}
              onChange={handleChange}
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 focus:outline-none focus:border-yellow-500 transition"
              required
            />
          </div>

          <div>
            <label className="block text-sm text-gray-700 mb-1">درصد سود *</label>
            <input
              type="number"
              step="0.01"
              name="profit_percent"
              value={form.profit_percent}
              onChange={handleChange}
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 focus:outline-none focus:border-yellow-500 transition"
              required
            />
          </div>
        </div>

        {existingImages.length > 0 && (
          <div>
            <label className="block text-sm text-gray-700 mb-2">تصاویر فعلی</label>
            <div className="grid grid-cols-4 gap-3">
              {existingImages.map((src, i) => (
                <div key={i} className="relative aspect-square rounded-xl overflow-hidden group">
                  <img src={`http://localhost:5000${src}`} alt="" className="w-full h-full object-cover" />
                  <button
                    type="button"
                    onClick={() => removeExistingImage(i)}
                    className="absolute top-1 left-1 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition"
                  >
                    <X size={14} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        <div>
          <label className="block text-sm text-gray-700 mb-2">افزودن تصاویر جدید</label>
          <label className="flex flex-col items-center justify-center border-2 border-dashed border-gray-200 rounded-xl py-8 cursor-pointer hover:border-yellow-500 transition">
            <Upload size={24} className="text-gray-400 mb-2" />
            <span className="text-sm text-gray-500">برای انتخاب عکس کلیک کن</span>
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={handleImages}
              className="hidden"
            />
          </label>

          {previews.length > 0 && (
            <div className="grid grid-cols-4 gap-3 mt-4">
              {previews.map((src, i) => (
                <div key={i} className="relative aspect-square rounded-xl overflow-hidden group">
                  <img src={src} alt="" className="w-full h-full object-cover" />
                  <button
                    type="button"
                    onClick={() => removeNewImage(i)}
                    className="absolute top-1 left-1 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition"
                  >
                    <X size={14} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {error && <p className="text-red-500 text-sm">{error}</p>}

        <div className="flex items-center gap-4">
          <button
            type="submit"
            disabled={saving}
            className="bg-linear-to-r from-[#F5C57A] to-[#C98A38] hover:from-[#E8A94E] hover:to-[#B37828] text-white px-8 py-3 rounded-xl transition font-medium disabled:opacity-50"
          >
            {saving ? 'در حال ذخیره...' : 'ذخیره تغییرات'}
          </button>
          <button
            type="button"
            onClick={() => navigate('/admin/products')}
            className="text-gray-500 hover:text-gray-700 px-4 py-3 transition"
          >
            انصراف
          </button>
        </div>

      </form>
    </div>
  );
}

export default EditProduct;