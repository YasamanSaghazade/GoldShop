import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import heroImage from '../assets/images/gold.svg';
import img1 from '../assets/1.png';
import img2 from '../assets/2.png';
import img3 from '../assets/3.png';
import img4 from '../assets/4.png';
import img5 from '../assets/5.png';
import api from '../services/api';
import CountdownBanner from '../components/CountdownBanner';

const imageMap = {
  '1': img1,
  '2': img2,
  '3': img3,
  '4': img4,
  '5': img5,
};

function Home() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    api.get('/categories')
      .then(res => setCategories(res.data.categories))
      .catch(err => console.error(err));
  }, []);

  const getCategoryImage = (cat) => {
    if (cat.image && imageMap[cat.image]) {
      return imageMap[cat.image];
    }
    return img1;
  };

  const stats = [
    { value: '۵۰۰+', label: 'محصول متنوع' },
    { value: '۱۰۰٪', label: 'تضمین اصالت' },
    { value: '۲۴/۷', label: 'قیمت به‌روز', live: true },
  ];

  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
  };

  const stagger = {
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  return (
    <div className="relative isolate overflow-hidden">
      <div className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-[#C98A38]/8 blur-[140px]" />
      <div className="pointer-events-none absolute top-[60%] -right-40 -z-10 h-[420px] w-[420px] rounded-full bg-[#F5C57A]/5 blur-[120px]" />

      <div className="max-w-6xl mx-auto px-6 pt-16 pb-24">
        {/* HERO */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="order-2 md:order-1 relative flex justify-center"
          >
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="relative w-full max-w-md"
            >
              <img
                src={heroImage}
                alt="Gold Jewelry"
                className="w-full drop-shadow-[0_20px_40px_rgba(232,169,78,0.35)]"
              />
            </motion.div>
          </motion.div>

          {/* Text */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={stagger}
            className="order-1 md:order-2 text-right"
            dir="rtl"
          >
            <motion.span
              variants={fadeUp}
              className="inline-flex items-center gap-2 text-xs font-medium tracking-wide text-[#8a5a1f] border border-[#E8A94E]/40 bg-[#E8A94E]/10 px-4 py-1.5 rounded-full mb-8"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#C98A38] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#C98A38]" />
              </span>
              قیمت لحظه‌ای بازار
            </motion.span>

            <motion.h1
              variants={fadeUp}
              className="text-4xl md:text-6xl font-extrabold text-gray-900 mb-6 leading-[1.35]"
            >
              درخشش اصیل،
              <br />
              <span className="bg-gradient-to-l from-[#FFE3B0] via-[#E8A94E] to-[#C98A38] bg-clip-text text-transparent">
                به قیمت امروز
              </span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="text-gray-600 text-lg mb-10 leading-loose max-w-md"
            >
              مجموعه‌ای منتخب از زیورآلات طلا با محاسبه‌ی دقیق و لحظه‌ای. برای کسانی که به کیفیت و شفافیت اهمیت می‌دن.
            </motion.p>

            <motion.div variants={fadeUp} className="flex items-center gap-4 flex-wrap">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              >
                <Link
                  to="/products"
                  className="group inline-flex items-center gap-2 bg-gradient-to-l from-[#FFE3B0] via-[#F5C57A] to-[#C98A38] text-[#1a1409] px-8 py-3.5 rounded-full font-bold transition hover:shadow-[0_0_40px_-5px_rgba(232,169,78,0.7)]"
                >
                  مشاهده محصولات
                  <span className="transition group-hover:-translate-x-1">←</span>
                </Link>
              </motion.div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className="text-gray-800 border border-gray-300 hover:border-[#C98A38] hover:text-[#C98A38] px-8 py-3.5 rounded-full transition font-medium"
              >
                درباره ما
              </motion.button>
            </motion.div>

            {/* Stats */}
            <motion.div variants={fadeUp} className="grid grid-cols-3 gap-3 mt-14 max-w-md">
              {stats.map((s) => (
                <motion.div
                  key={s.label}
                  whileHover={{ y: -4 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  className="rounded-2xl border border-[#E8A94E]/25 bg-white/60 backdrop-blur px-4 py-4 text-center hover:shadow-lg hover:shadow-[#C98A38]/10 transition"
                >
                  <p className="text-2xl font-bold text-[#C98A38] flex items-center justify-center gap-1.5">
                    {s.value}
                    {s.live && (
                      <span className="relative flex h-1.5 w-1.5">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-75" />
                        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-green-500" />
                      </span>
                    )}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">{s.label}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>

        {/* COUNTDOWN */}
        <CountdownBanner />

        {/* CATEGORIES */}
        {categories.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="mt-32"
          >
            <div className="flex items-end justify-between mb-10" dir="rtl">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <p className="text-sm text-[#C98A38] mb-3 tracking-[0.3em] font-medium">OUR COLLECTIONS</p>
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: 64 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="h-px bg-linear-to-l from-[#C98A38] to-transparent"
                />
              </motion.div>
              <Link
                to="/products"
                className="hidden sm:inline text-sm text-gray-500 hover:text-[#C98A38] transition"
              >
                همه محصولات ←
              </Link>
            </div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              variants={stagger}
              className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-40"
            >
              {categories.map((cat, index) => {
                const isBig = index === 0;
                const isWide = categories.length >= 6 && index === categories.length - 1;

                return (
                  <motion.div
                    key={cat.id}
                    variants={fadeUp}
                    className={isBig ? 'col-span-2 row-span-2' : isWide ? 'col-span-2' : ''}
                  >
                    <Link
                      to={`/products?category=${cat.id}`}
                      className="block h-full rounded-3xl overflow-hidden group relative ring-1 ring-[#E8A94E]/15 hover:ring-[#E8A94E]/60 transition"
                    >
                      <img
                        src={getCategoryImage(cat)}
                        alt={cat.name}
                        className="w-full h-full object-cover grayscale-[15%] group-hover:grayscale-0 group-hover:scale-110 transition duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                      <div
                        className="absolute inset-0 flex items-end justify-between p-5"
                        dir="rtl"
                      >
                        <span className={`text-white font-semibold ${isBig ? 'text-2xl' : 'text-base'}`}>
                          {cat.name}
                        </span>
                        <motion.span
                          whileHover={{ scale: 1.15, x: -3 }}
                          className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition duration-300"
                        >
                          ←
                        </motion.span>
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </motion.div>
          </motion.div>
        )}
      </div>
    </div>
  );
}

export default Home;