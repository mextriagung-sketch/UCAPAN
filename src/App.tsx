/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from "motion/react";
import { Heart, Send, Share2, Moon, Star, Volume2, VolumeX, Music } from "lucide-react";
import { useState, useMemo, useRef, useEffect } from "react";

const FallingStars = () => {
  const stars = useMemo(() => 
    Array.from({ length: 20 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      size: Math.random() * 15 + 10,
      duration: Math.random() * 5 + 5,
      delay: Math.random() * 10,
      opacity: Math.random() * 0.5 + 0.2,
    })), []
  );

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {stars.map((star) => (
        <motion.div
          key={star.id}
          initial={{ y: -50, opacity: 0 }}
          animate={{ 
            y: "110vh", 
            opacity: [0, star.opacity, star.opacity, 0],
            rotate: 360 
          }}
          transition={{
            duration: star.duration,
            repeat: Infinity,
            delay: star.delay,
            ease: "linear",
          }}
          style={{
            position: "absolute",
            left: star.left,
            color: "#D4AF37",
          }}
        >
          <Star size={star.size} fill="currentColor" />
        </motion.div>
      ))}
    </div>
  );
};

export default function App() {
  const [isLiked, setIsLiked] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showOverlay, setShowOverlay] = useState(true);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.5;
    }
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const syncState = () => setIsPlaying(!audio.paused);
    const handleCanPlay = () => console.log("Audio ready to play");
    
    audio.addEventListener('play', syncState);
    audio.addEventListener('pause', syncState);
    audio.addEventListener('playing', syncState);
    audio.addEventListener('canplay', handleCanPlay);
    
    return () => {
      audio.removeEventListener('play', syncState);
      audio.removeEventListener('pause', syncState);
      audio.removeEventListener('playing', syncState);
      audio.removeEventListener('canplay', handleCanPlay);
    };
  }, []);

  const startCard = () => {
    setShowOverlay(false);
    if (audioRef.current) {
      audioRef.current.load();
      audioRef.current.play().catch(err => console.error("Playback failed in startCard:", err));
    }
  };

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        if (audioRef.current.readyState < 2) {
          audioRef.current.load();
        }
        audioRef.current.play().catch(err => console.error("Toggle play failed:", err));
      }
    }
  };

  const handleSend = () => {
    const message = encodeURIComponent(
      "Selamat Hari Raya Idul Fitri 1447 H. Mohon maaf lahir dan batin dari Putune mbah satino. \n\nLihat kartu ucapan kami di sini: " + window.location.href
    );
    window.open(`https://wa.me/?text=${message}`, "_blank");
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: "Kartu Ucapan Idul Fitri",
          text: "Selamat Hari Raya Idul Fitri 1447 H - Mohon Maaf Lahir & Batin",
          url: window.location.href,
        });
      } catch (err) {
        console.log("Error sharing:", err);
      }
    } else {
      // Fallback: Copy to clipboard
      navigator.clipboard.writeText(window.location.href);
      alert("Link kartu ucapan telah disalin ke clipboard!");
    }
  };

  const photoUrl = "https://images.unsplash.com/photo-1773980929226-463d2ca3a99d";

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: { duration: 1, ease: [0.22, 1, 0.36, 1] } 
    },
  };

  const starVariants = {
    animate: {
      scale: [1, 1.2, 1],
      opacity: [0.2, 0.5, 0.2],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut",
      },
    },
  };

  const floatingVariants = {
    animate: {
      y: [0, -10, 0],
      transition: {
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut",
      },
    },
  };

  return (
    <div className="min-h-screen bg-warm-bg flex flex-col items-center justify-center p-4 sm:p-8 overflow-hidden relative">
      <AnimatePresence>
        {showOverlay && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-warm-bg flex flex-col items-center justify-center p-6 text-center"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <div className="relative">
                <motion.div 
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="text-gold"
                >
                  <Moon size={120} />
                </motion.div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <Star size={30} className="text-gold" fill="currentColor" />
                </div>
              </div>
              
              <div className="space-y-2">
                <h2 className="text-3xl font-serif italic text-olive">Kartu Ucapan Digital</h2>
                <p className="text-gray-500 font-sans text-xs tracking-[0.3em] uppercase">Dari Keluarga besar </p>
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={startCard}
                className="bg-olive text-white px-10 py-4 rounded-full font-sans font-bold text-xs tracking-[0.2em] uppercase shadow-xl shadow-olive/20 flex items-center gap-3 mx-auto"
              >
                <Music size={16} />
                Buka Kartu
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <audio 
        ref={audioRef}
        loop
        preload="auto"
        playsInline
        onPlay={() => {
          console.log("Audio started playing event");
          setIsPlaying(true);
        }}
        onPause={() => {
          console.log("Audio paused event");
          setIsPlaying(false);
        }}
        onWaiting={() => console.log("Audio waiting...")}
        onStalled={() => console.warn("Audio stalled")}
        onError={(e) => {
          console.error("Audio error event:", e);
        }}
      >
        <source src="https://www.dropbox.com/scl/fi/yow1o2bukpgps70t7yln0/Tasya-Selamat-Hari-Lebaran-Official-Music-Video.mp3?rlkey=iw0c2huf9scbmhlyii5llgb4x&st=8cbhju1v&dl=1" type="audio/mpeg" />
    
      </audio>

      <FallingStars />
      
      {/* Music Toggle Button */}
      <motion.button
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 2 }}
        onClick={toggleMusic}
        className="fixed top-6 right-6 z-50 p-3 rounded-full bg-white/80 backdrop-blur-md shadow-lg border border-black/5 text-olive hover:bg-white transition-all group"
      >
        <div className="relative">
          {isPlaying ? <Volume2 size={20} /> : <VolumeX size={20} />}
          {isPlaying && (
            <motion.div 
              animate={{ 
                scale: [1, 1.5, 1],
                opacity: [0.5, 0, 0.5]
              }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute inset-0 bg-olive/20 rounded-full -z-10"
            />
          )}
        </div>
        <div className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-lg text-[10px] font-bold uppercase tracking-widest text-olive opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap border border-black/5 shadow-sm">
          {isPlaying ? "Matikan Musik" : "Putar Musik"}
        </div>
      </motion.button>

      {/* Animated Background Gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(212,175,55,0.05),transparent_70%)]" />

      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
        <motion.div 
          initial={{ opacity: 0, rotate: -45, x: -50 }}
          animate={{ opacity: 0.1, rotate: 0, x: 0 }}
          transition={{ duration: 2.5, ease: "easeOut" }}
          className="absolute -top-20 -left-20 text-olive"
        >
          <Moon size={300} />
        </motion.div>
        
        <motion.div 
          variants={starVariants}
          animate="animate"
          className="absolute top-10 right-10 text-gold"
        >
          <Star size={40} fill="currentColor" />
        </motion.div>
        
        <motion.div 
          variants={starVariants}
          animate="animate"
          transition={{ delay: 1 }}
          className="absolute bottom-40 right-20 text-gold/30"
        >
          <Star size={20} fill="currentColor" />
        </motion.div>

        <motion.div 
          variants={starVariants}
          animate="animate"
          transition={{ delay: 0.5 }}
          className="absolute bottom-20 left-10 text-gold"
        >
          <Star size={60} fill="currentColor" />
        </motion.div>
      </div>

      <motion.main
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 w-full max-w-md bg-white rounded-[40px] shadow-[0_32px_64px_-16px_rgba(90,90,64,0.2)] overflow-hidden border border-black/5"
      >
        {/* Photo Section */}
        <motion.div variants={itemVariants} className="relative aspect-[3/4] overflow-hidden group">
          <motion.img
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 2 }}
            src={photoUrl}
            alt="Eid Celebration"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
          <div className="absolute bottom-8 left-8 right-8">
            <motion.p 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2 }}
              className="text-white/80 text-xs tracking-[0.3em] uppercase font-sans font-bold mb-1"
            >
              Keluarga Besar
            </motion.p>
            <motion.h2 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.4 }}
              className="text-white text-4xl font-serif italic leading-tight"
            >
              putune <br /> Mbah satino
            </motion.h2>
          </div>
        </motion.div>

        {/* Content Section */}
        <div className="p-8 sm:p-10 space-y-8 text-center relative">
          <motion.div variants={itemVariants} className="space-y-3">
            <motion.h1 
              className="text-4xl sm:text-5xl font-serif font-medium text-olive leading-[1.1]"
            >
              Selamat Hari Raya <br />
              <span className="italic text-gold">Idul Fitri 1447 H</span>
            </motion.h1>
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: 64 }}
              transition={{ delay: 1.8, duration: 1 }}
              className="h-px bg-gold/50 mx-auto" 
            />
            <motion.p 
              variants={itemVariants}
              className="text-lg text-gray-500 italic font-serif"
            >
              "Taqabbalallahu minna wa minkum"
            </motion.p>
          </motion.div>

          <motion.div variants={itemVariants} className="space-y-4">
            <p className="text-gray-600 leading-relaxed font-sans text-sm sm:text-base px-2">
              Di hari yang fitri ini, kami sekeluarga memohon maaf lahir dan batin atas segala khilaf dan salah. Semoga Allah SWT menerima amal ibadah kita.
            </p>
          </motion.div>

          <motion.div variants={itemVariants} className="flex items-center justify-center gap-4 pt-2">
            <motion.button 
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsLiked(!isLiked)}
              className={`p-4 rounded-full transition-all duration-500 ${isLiked ? 'bg-red-50 text-red-500 shadow-inner' : 'bg-gray-50 text-gray-400 hover:text-olive'}`}
            >
              <Heart fill={isLiked ? "currentColor" : "none"} size={24} />
            </motion.button>
            
            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              animate={{ 
                boxShadow: ["0 10px 20px rgba(90,90,64,0.1)", "0 15px 30px rgba(90,90,64,0.2)", "0 10px 20px rgba(90,90,64,0.1)"] 
              }}
              transition={{ duration: 2, repeat: Infinity }}
              onClick={handleSend}
              className="flex-1 bg-olive text-white py-4 px-8 rounded-full font-sans font-bold text-xs tracking-[0.2em] uppercase flex items-center justify-center gap-3 relative overflow-hidden group"
            >
              <motion.div 
                animate={{ x: [-5, 5, -5] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              >
                <Send size={16} />
              </motion.div>
              Kirim Ucapan
              <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </motion.button>

            <motion.button 
              whileTap={{ scale: 0.9 }}
              onClick={handleShare}
              className="p-4 rounded-full bg-gray-50 text-gray-400 hover:text-olive transition-all"
            >
              <Share2 size={24} />
            </motion.button>
          </motion.div>
        </div>

        {/* Footer */}
        <motion.footer 
          variants={itemVariants}
          className="bg-gray-50/50 p-6 text-center border-t border-black/5"
        >
          <p className="text-[9px] uppercase tracking-[0.3em] text-gray-400 font-sans font-black">
            putune mbah satino &bull; Idul Fitri 2026
          </p>
        </motion.footer>
      </motion.main>

      {/* Floating Micro-Details */}
      <motion.div 
        variants={floatingVariants}
        animate="animate"
        className="mt-10 text-center relative z-10"
      >
        <p className="text-olive/30 text-[10px] uppercase tracking-widest font-sans font-bold">
          Mohon Maaf Lahir & Batin
        </p>
      </motion.div>
    </div>
  );
}
