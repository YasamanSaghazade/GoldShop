import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Clock, Sparkles } from 'lucide-react';

function CountdownBanner() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + 3);
    targetDate.setHours(23, 59, 59, 0);

    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate.getTime() - now;

      if (distance < 0) {
        clearInterval(timer);
        return;
      }

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000),
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const timeUnits = [
    { value: timeLeft.seconds, label: 'ثانیه' },
    { value: timeLeft.minutes, label: 'دقیقه' },
    { value: timeLeft.hours, label: 'ساعت' },
    { value: timeLeft.days, label: 'روز' },
  ];

  const formatNumber = (num) => num.toString().padStart(2, '0');

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.6 }}
      className="relative rounded-3xl overflow-hidden bg-linear-to-br from-[#FFF4D6] via-[#F5C57A] to-[#C98A38] p-7 md:p-10 mt-24 max-w-4xl mx-auto shadow-xl shadow-[#C98A38]/15"
    >
      <div className="pointer-events-none absolute -top-20 -right-20 w-56 h-56 rounded-full bg-white/25 blur-[90px]" />
      <div className="pointer-events-none absolute -bottom-20 -left-20 w-56 h-56 rounded-full bg-[#FFE3B0]/40 blur-[90px]" />

      <div className="relative grid grid-cols-1 md:grid-cols-2 gap-8 items-center" dir="rtl">
        
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1a1409] bg-white/40 backdrop-blur border border-white/50 px-3 py-1 rounded-full mb-4">
            <Sparkles size={11} />
            پیشنهاد ویژه
          </span>

          <h2 className="text-3xl md:text-4xl font-extrabold text-[#1a1409] mb-3 leading-tight">
            تخفیف ویژه‌ی
            <span className="text-white mr-1.5 drop-shadow-sm">
              بدون اجرت
            </span>
          </h2>

          <p className="text-[#3a2a10] text-sm mb-5 leading-relaxed">
            روی مجموعه‌ای خاص، به مدت محدود اجرت حذف شده.
          </p>

          <Link
            to="/products"
            className="inline-flex items-center gap-2 bg-[#1a1409] text-white text-sm px-6 py-3 rounded-full font-bold transition hover:shadow-[0_0_30px_-5px_rgba(0,0,0,0.5)] hover:-translate-y-0.5"
          >
            مشاهده محصولات
            <span>←</span>
          </Link>
        </div>

        <div>
          <div className="flex items-center gap-1.5 mb-4 text-[#1a1409]">
            <Clock size={15} />
            <span className="text-xs font-medium">پایان تخفیف تا:</span>
          </div>

          <div className="grid grid-cols-4 gap-2.5">
            {timeUnits.map((unit) => (
              <div
                key={unit.label}
                className="relative bg-white/30 backdrop-blur border border-white/50 rounded-xl p-3 text-center"
              >
                <p className="text-2xl md:text-3xl font-extrabold text-[#1a1409] mb-0.5 tabular-nums">
                  {formatNumber(unit.value)}
                </p>
                <p className="text-[9px] text-[#3a2a10]">{unit.label}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </motion.div>
  );
}

export default CountdownBanner;