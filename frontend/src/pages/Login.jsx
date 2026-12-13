import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import api from '../services/api';
import { useAuthStore } from '../store/authStore';

function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const login = useAuthStore(state => state.login);
  const [mode, setMode] = useState('login');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [loginForm, setLoginForm] = useState({
    phone: '',
    password: '',
  });

  const [registerForm, setRegisterForm] = useState({
    full_name: '',
    phone: '',
    email: '',
    password: '',
  });

  const handleLoginChange = (e) => {
    setLoginForm({ ...loginForm, [e.target.name]: e.target.value });
  };

  const handleRegisterChange = (e) => {
    setRegisterForm({ ...registerForm, [e.target.name]: e.target.value });
  };

  const redirectAfterLogin = (user) => {
    const from = location.state?.from?.pathname;
    
    if (user.role === 'admin') {
      navigate('/admin/dashboard');
    } else if (from) {
      navigate(from);
    } else {
      navigate('/');
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await api.post('/auth/login', loginForm);
      login(res.data.user, res.data.token);
      redirectAfterLogin(res.data.user);
    } catch (err) {
      setError(err.response?.data?.message || 'خطا در ورود');
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await api.post('/auth/register', registerForm);
      login(res.data.user, res.data.token);
      redirectAfterLogin(res.data.user);
    } catch (err) {
      setError(err.response?.data?.message || 'خطا در ثبت‌نام');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-6 py-16" dir="rtl">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-sm p-8">

        <div className="flex bg-gray-100 rounded-xl p-1 mb-8">
          <button
            onClick={() => { setMode('login'); setError(''); }}
            className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition ${
              mode === 'login'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            ورود
          </button>
          <button
            onClick={() => { setMode('register'); setError(''); }}
            className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition ${
              mode === 'register'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            ثبت‌نام
          </button>
        </div>

        {mode === 'login' ? (
          <form onSubmit={handleLogin} className="space-y-4">
            <h1 className="text-2xl font-bold text-gray-900 mb-6 text-center">
              خوش آمدید
            </h1>

            <div>
              <label className="block text-sm text-gray-700 mb-1">شماره موبایل</label>
              <input
                type="text"
                name="phone"
                value={loginForm.phone}
                onChange={handleLoginChange}
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 focus:outline-none focus:border-yellow-500 transition"
                placeholder="09xxxxxxxxx"
                required
              />
            </div>

            <div>
              <label className="block text-sm text-gray-700 mb-1">رمز عبور</label>
              <input
                type="password"
                name="password"
                value={loginForm.password}
                onChange={handleLoginChange}
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 focus:outline-none focus:border-yellow-500 transition"
                placeholder="••••••"
                required
              />
            </div>

            {error && <p className="text-sm text-red-500 text-center">{error}</p>}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-linear-to-r from-[#F5C57A] to-[#C98A38] hover:from-[#E8A94E] hover:to-[#B37828] text-white py-3 rounded-xl transition font-medium disabled:opacity-50"
            >
              {loading ? 'در حال ورود...' : 'ورود'}
            </button>
          </form>
        ) : (
          <form onSubmit={handleRegister} className="space-y-4">
            <h1 className="text-2xl font-bold text-gray-900 mb-6 text-center">
              ساخت حساب جدید
            </h1>

            <div>
              <label className="block text-sm text-gray-700 mb-1">نام و نام خانوادگی</label>
              <input
                type="text"
                name="full_name"
                value={registerForm.full_name}
                onChange={handleRegisterChange}
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 focus:outline-none focus:border-yellow-500 transition"
                required
              />
            </div>

            <div>
              <label className="block text-sm text-gray-700 mb-1">شماره موبایل</label>
              <input
                type="text"
                name="phone"
                value={registerForm.phone}
                onChange={handleRegisterChange}
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 focus:outline-none focus:border-yellow-500 transition"
                placeholder="09xxxxxxxxx"
                required
              />
            </div>

            <div>
              <label className="block text-sm text-gray-700 mb-1">ایمیل (اختیاری)</label>
              <input
                type="email"
                name="email"
                value={registerForm.email}
                onChange={handleRegisterChange}
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 focus:outline-none focus:border-yellow-500 transition"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-700 mb-1">رمز عبور</label>
              <input
                type="password"
                name="password"
                value={registerForm.password}
                onChange={handleRegisterChange}
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 focus:outline-none focus:border-yellow-500 transition"
                placeholder="حداقل ۶ کاراکتر"
                required
                minLength={6}
              />
            </div>

            {error && <p className="text-sm text-red-500 text-center">{error}</p>}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-linear-to-r from-[#F5C57A] to-[#C98A38] hover:from-[#E8A94E] hover:to-[#B37828] text-white py-3 rounded-xl transition font-medium disabled:opacity-50"
            >
              {loading ? 'در حال ثبت‌نام...' : 'ثبت‌نام'}
            </button>
          </form>
        )}

      </div>
    </div>
  );
}

export default Login;