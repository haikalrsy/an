import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, useInView, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles, Music, ArrowDown, ChevronLeft, ChevronRight } from 'lucide-react';

// Pastikan import gambar ini sesuai dengan lokasi file kamu
import foto1 from './assets/1.jpeg';
import foto2 from './assets/2.jpeg';
import foto3 from './assets/3.jpeg';
import foto4 from './assets/4.jpeg';

/* =========================================
   ASSETS & CONFIGURATION
   (Ganti link foto/musik di sini)
   ========================================= */
const CONFIG = {
  name: "Aneska Malvi Imtiyaz",
  valentineDate: "2026-02-14T00:00:00",
  musicUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3", // Opsional
  images: {
    bouquet: "https://pngimg.com/uploads/bouquet/bouquet_PNG9.png",
    photo1: foto1,
    photo2: foto2,
    photo3: foto3,
    photoHeart: foto4, // Close up
  }
};

/* =========================================
   COMPONENTS
   ========================================= */

// --- 1. Floating Particles System ---
const ParticleSystem = () => {
  const [particles, setParticles] = useState([]);
  
  useEffect(() => {
    const count = 30;
    const newParticles = Array.from({ length: count }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 15 + 5,
      duration: Math.random() * 10 + 10,
      delay: Math.random() * 5
    }));
    setParticles(newParticles);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          initial={{ y: "110vh", x: `${p.x}vw`, opacity: 0 }}
          animate={{ 
            y: "-10vh", 
            x: `${p.x + (Math.random() * 20 - 10)}vw`,
            opacity: [0, 0.6, 0],
            rotate: 360 
          }}
          transition={{ 
            duration: p.duration, 
            repeat: Infinity, 
            delay: p.delay, 
            ease: "linear" 
          }}
          className="absolute text-burgundy/20"
        >
          {p.id % 2 === 0 ? <Heart fill="#800020" /> : <Sparkles />}
        </motion.div>
      ))}
    </div>
  );
};

// --- 2. Hero Section (Premium) ---
const Hero = ({ onScroll }) => {
  return (
    <section className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-cream">
      
      {/* Background Decor */}
      <div className="absolute inset-0 z-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-burgundy via-transparent to-transparent"></div>
      
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.5, type: "spring" }}
        className="relative z-10 cursor-pointer group"
        onClick={onScroll}
      >
        {/* The Big Heart */}
        <motion.div 
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ repeat: Infinity, duration: 1.2, ease: "easeInOut" }}
          className="relative drop-shadow-2xl"
        >
          <svg width="350" height="350" viewBox="0 0 24 24" fill="#de5d83">
             <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
          </svg>
          
          <div className="absolute inset-0 flex flex-col items-center justify-center text-cream -rotate-6 pt-4">
             <h1 className="font-script text-6xl md:text-7xl drop-shadow-md">Happy</h1>
             <h1 className="font-script text-5xl md:text-6xl drop-shadow-md">Valentine!</h1>
          </div>
        </motion.div>

        {/* Pulse Button */}
        <motion.div 
          className="absolute -bottom-24 left-1/2 transform -translate-x-1/2"
          whileHover={{ scale: 1.1 }}
        >
          <button className="bg-deepBurgundy text-white px-8 py-3 rounded-full font-sans font-bold text-lg shadow-xl flex items-center gap-2 group-hover:shadow-burgundy/50 transition-all">
          click me <Heart className="w-5 h-5 fill-current animate-pulse" />
          </button>
        </motion.div>
      </motion.div>
      
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-8 text-burgundy/50"
      >
        <ArrowDown />
      </motion.div>
    </section>
  );
};

// --- 3. Countdown Strip (Calendar Style) ---
const Countdown = () => {
  const dates = [10, 11, 12, 13, 14];
  const [timeLeft, setTimeLeft] = useState("");

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const target = new Date(CONFIG.valentineDate).getTime();
      const dist = target - now;
      
      if (dist < 0) {
        setTimeLeft("IT'S TODAY!");
      } else {
        const d = Math.floor(dist / (1000 * 60 * 60 * 24));
        const h = Math.floor((dist % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const m = Math.floor((dist % (1000 * 60 * 60)) / (1000 * 60));
        const s = Math.floor((dist % (1000 * 60)) / 1000);
        setTimeLeft(`${d}d : ${h}h : ${m}m : ${s}s`);
      }
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-20 bg-cream flex flex-col items-center border-b border-[#de5d83]">
      <div className="flex gap-2 md:gap-4 mb-10 px-4 w-full overflow-x-auto justify-center">
        {dates.map((d, i) => (
          <motion.div
            key={d}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className={`
              w-16 h-20 md:w-20 md:h-24 flex-shrink-0 border-2 rounded-xl flex items-center justify-center 
              text-3xl md:text-4xl font-serif relative overflow-hidden transition-all duration-300
              ${d === 14 
                ? 'bg-[#de5d83] text-cream border-[#de5d83] shadow-lg scale-110 z-10' 
                : 'bg-white text-burgundy border-burgundy/30 opacity-60 grayscale hover:grayscale-0'
              }
            `}
          >
            {d === 14 && <div className="absolute inset-0 bg-white/10 animate-pulse"></div>}
            {d}
          </motion.div>
        ))}
      </div>
      
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="text-center"
      >
        <p className="font-sans text-[#de5d83] tracking-widest text-sm mb-2 uppercase">Time until Valentine</p>
        <h2 className="font-serif text-3xl md:text-5xl text-[#de5d83] font-bold min-w-[300px]">
          {timeLeft}
        </h2>
      </motion.div>
    </section>
  );
};

// --- 4. Gallery Collage (Polaroid Style) ---
const Collage = () => {
  return (
    <section className="relative min-h-[120vh] bg-deepBurgundy overflow-hidden flex flex-col items-center pt-20">
      
      {/* Bouquet - Absolute Top Center */}
      <motion.div 
        initial={{ y: -100, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, type: "spring" }}
        className="absolute top-35 z-20 w-64 md:w-80"
      >
        <img src= 'https://pngimg.com/uploads/lilium/lilium_PNG30.png' alt="Flowers" className="w-full drop-shadow-[0_10px_20px_rgba(0,0,0,0.5)] -rotate-45" />
      </motion.div>

      {/* Center Text */}
      <div className="absolute top-[35%] w-full text-center z-30 px-4">
        <motion.h2 
          initial={{ scale: 0.5, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-[#de5d83] text-2xl md:text-4xl font-sans font-light tracking-[0.2em] drop-shadow-lg"
        >
         can i be by ur side forever?
        </motion.h2>
      </div>

      {/* --- FRAME 1: Top Left (Polaroid Style) --- */}
      <motion.div 
        initial={{ x: -100, rotate: -10, opacity: 0 }}
        whileInView={{ x: 0, rotate: -6, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="absolute top-[25%] left-[5%] md:left-[15%] w-40 md:w-56 z-10"
      >
        <div className="bg-white p-3 pb-8 shadow-2xl rounded-md">
          <img src={CONFIG.images.photo1} className="w-full h-48 md:h-64 object-cover rounded-sm" />
        </div>
      </motion.div>

      {/* --- FRAME 2: Top Right (Polaroid Style) --- */}
      <motion.div 
        initial={{ x: 100, rotate: 10, opacity: 0 }}
        whileInView={{ x: 0, rotate: 6, opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="absolute top-[28%] right-[5%] md:right-[15%] w-44 md:w-60 z-10"
      >
        <div className="bg-white p-3 pb-8 shadow-2xl rounded-md">
           <img src={CONFIG.images.photo2} className="w-full h-40 md:h-56 object-cover rounded-sm" />
        </div>
      </motion.div>

      {/* --- FRAME 3: Bottom Left (Polaroid Style) --- */}
      <motion.div 
        initial={{ y: 100, rotate: -5, opacity: 0 }}
        whileInView={{ y: 0, rotate: -3, opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="absolute top-[55%] left-[8%] md:left-[20%] w-48 md:w-64 z-10"
      >
        <div className="bg-white p-3 pb-8 shadow-2xl rounded-md">
           <img src={CONFIG.images.photo3} className="w-full h-40 md:h-52 object-cover rounded-sm" />
        </div>
      </motion.div>

      {/* --- FRAME 4: HEART SHAPE (Bottom Right - Polaroid Style) --- */}
      <motion.div 
        initial={{ scale: 0, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.8, type: "spring", stiffness: 100 }}
        className="absolute top-[60%] right-[8%] md:right-[20%] w-48 h-60 md:w-64 md:h-72 z-20"
      >
        {/* Polaroid Frame */}
        <div className="w-full h-full bg-white p-3 pb-10 shadow-2xl rounded-md">
           <img 
             src={CONFIG.images.photoHeart} 
             alt="Polaroid" 
             className="w-full h-full object-cover rounded-sm" 
           />
        </div>
      </motion.div>

    </section>
  );
};

// --- 5. Scrapbook Letter (Carousel / Slider Mode) ---
const Scrapbook = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // ==========================================
  // 📝 EDIT ISI HALAMAN SCRAPBOOK DI SINI
  // ==========================================
  const PAGES = [
    {
      id: 1,
      title: "dear aneska..",
      content: (
        <>
          <p>
            aneska being in love with u is one of the best things that ever happened to me.
            <span className="bg-pink px-1 font-semibold ml-1 font-serif">i love u sm</span>
          </p>
          <p>
          for u i'll do anything just to see u smile, because ur smile is everything to me. maybe i'm not perfect, but my love for u is real and endless and i'll always try to be better for u.
          i love u more than words can say, aneska.
          </p>
        </>
      ),
      footer: "— i hope god protect us always, "
    },
    {
      id: 2,
      title: "at the day..",
      content: (
        <>
          <p>
          tepat satu tahun yang lalu, pada 14 Februari 2025, semesta mengizinkan saya untuk bertemu dengan seorang manusia yang tak pernah terlintas sedikit pun dalam bayanganku. sebuah pertemuan yang Awalnya, aku mengecilkan harap. Pertemuan itu terasa seperti menatap langit yang indah namun jauh, seolah tak mungkin kugapai. Ada ragu yang berbisik pelan, ada takut yang menahan langkah. Aku hampir kehilangan keyakinan bahkan sebelum benar-benar mencoba. namun waktu perlahan membuka rahasianya—bahwa kehadirannya bukan sekadar persinggahan, melainkan jejak yang menetap dan mengubah arah hidup
          </p>
          <p>
            hari itu, dengan tangan yang sedikit gemetar dan hati yang penuh harap,  saya memberinya dua cokelat sederhana. Bukan tentang seberapa manis rasanya, tetapi tentang perasaan yang diam-diam kuselipkan di dalamnya. Dua cokelat kecil yang menjadi saksi awal dari cerita yang tak pernah kuduga akan sejauh ini.
          </p>
          <p>
          Kepadanya, saya jatuh cinta—sedalam samudra yang tak terjamah dasar, setenang gelombang yang menyimpan rahasia, namun juga sekuat arus yang tak bisa dibendung. Cint saya bukan sekadar rasa yang singgah, melainkan sesuatu yang tumbuh dan terus tumbuh, seperti ujung kuku yang tak pernah lelah memanjang, seperti doa yang diam-diam diucapkan setiap malam.
           
          </p>
        </>
      ),
      footer: "—Ia menjelma menjadi senja yang selalu kutunggu, dan sekaligus malam yang setia memeluknya."
    },
    {
      id: 3,
      title: "yes, i love u...",
      content: (
        <>
          <p>
            I'm not here to promise grand gestures or a movie-scene romance. 
  I just want you to know that today is about appreciating someone who means so much to me.
            <br />
            <span className="italic"> i've learned home isn't a place, it's a feeling <br />— movie: Love, Rosie</span>
          </p>
          <p>
         thank u for being u, anes.
          </p>
        </>
      ),
      footer: "— haikal."
    }
  ];

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === PAGES.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? PAGES.length - 1 : prev - 1));
  };

  return (
    <section className="relative py-24 px-4 bg-cream overflow-hidden ">
      {/* Background Texture */}
      <div className="absolute inset-0" 
           style={{
             backgroundImage: ` url('https://cdn.pixabay.com/photo/2017/08/21/09/03/background-2664549_960_720.jpg')`,
             backgroundRepeat: 'no-repeat',
             backgroundSize: 'cover',
              backgroundPosition: 'center',
             opacity: 0.5
           }}>
      </div>

      <div className="max-w-2xl mx-auto relative z-10">
        {/* Container Utama Kertas */}
        <div className=" rounded-md  bg-white min-h-[500px] p-8 md:p-12 shadow-[0_10px_40px_rgba(0,0,0,0.1)] relative border-l-4 border-burgundy flex flex-col justify-between">
            
            {/* Paper Texture Overlay */}
            <div className="absolute inset-0 opacity-50 pointer-events-none mix-blend-multiply bg-[url('https://www.transparenttextures.com/patterns/cardboard.png')]"></div>
            
            {/* Ribbon Decoration */}
            <div className="absolute -top-10 left-0 z-0 positioned-ribbon w-20 h-40 -rotate-45 overflow-hidden">
  <img
    src="https://clipartix.com/wp-content/uploads/2018/03/lily-clip-art-2018-1.png"
    alt="icon"
    className="w-100% h-100% drop-shadow-md"
  />
</div>

            {/* Content Area dengan Animasi */}
            <div className="relative z-10 flex-grow flex flex-col justify-center">
              <AnimatePresence mode='wait'>
                <motion.div
                  key={currentIndex}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.5 }}
                >
                  <h3 className="font-script text-4xl text-burgundy mb-6 text-center">
                    {PAGES[currentIndex].title}
                  </h3>
                  
                  <div className="font-serif text-lg leading-loose text-gray-800 space-y-4">
                    {PAGES[currentIndex].content}
                    
                    <p className="text-right font-bold text-burgundy mt-8">
                      {PAGES[currentIndex].footer}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Navigation Buttons & Indicators */}
            <div className="relative z-20 mt-8 flex flex-col items-center gap-4">
              
              {/* Hearts Divider */}
              <div className="flex justify-center text-burgundy/40 mb-2">
                 <Heart size={16} className="mx-1" fill="#800020" />
                 <Heart size={16} className="mx-1" fill="#800020" />
                 <Heart size={16} className="mx-1" fill="#800020" />
              </div>

              {/* Controls */}
              <div className="flex items-center gap-6">
                <button 
                  onClick={prevSlide}
                  className="p-2 rounded-full hover:bg-burgundy/10 text-burgundy transition-colors"
                >
                  <ChevronLeft size={32} />
                </button>
                
                <span className="font-sans text-sm tracking-widest text-burgundy/60">
                  PAGE {currentIndex + 1} / {PAGES.length}
                </span>

                <button 
                  onClick={nextSlide}
                  className="p-2 rounded-full hover:bg-burgundy/10 text-burgundy transition-colors"
                >
                  <ChevronRight size={32} />
                </button>
              </div>

            </div>

        </div>
      </div>
    </section>
  );
};

// --- 6. Closing (NO WHITE LINE) ---
const Closing = () => {
  return (
    <section className="h-screen w-full flex flex-col items-center justify-center bg-[#de5d83]/70 relative overflow-hidden">
      
      {/* Heart Rain */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: "110vh", opacity: [0, 0.8, 0] }}
          transition={{ 
            duration: Math.random() * 3 + 4, 
            repeat: Infinity, 
            delay: Math.random() * 5,
            ease: "linear"
          }}
          className="absolute text-pink-400 opacity-30"
          style={{ left: Math.random() * 100 + "%" }}
        >
          <Heart fill="currentColor" size={Math.random() * 20 + 10} />
        </motion.div>
      ))}

      <div className="z-10 text-center px-4">
        <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="font-script text-4xl md:text-8xl mb-8 text-cream drop-shadow-lg"
        
        >
          I Love You <br /> So Much
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="font-serif text-2xl md:text-3xl text-cream tracking-widest lowercase"
        >
          {CONFIG.name}
        </motion.h2>
      </div>
    </section>
  );
};

/* =========================================
   MAIN APP
   ========================================= */
export default function App() {
  const contentRef = useRef(null);
  
  const scrollToContent = () => {
    contentRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main className="w-full overflow-x-hidden bg-cream text-gray-900 selection:bg-burgundy selection:text-white">
      <ParticleSystem />
      
      <Hero onScroll={scrollToContent} />
      
      <div ref={contentRef}>
        <Countdown />
        <Collage />
        <Scrapbook />
        <Closing />
      </div>
    </main>
  );
}