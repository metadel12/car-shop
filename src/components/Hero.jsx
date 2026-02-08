import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const cars = [
  { id: 1, img: "/cars/car1.jpg", name: "Lamborghini Huracán" },
  { id: 2, img: "/cars/car2.jpg", name: "Ferrari F8 Tributo" },
  { id: 3, img: "/cars/car3.jpg", name: "Porsche 911 Turbo S" },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);

  // Auto rotate images every 4s
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % cars.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative h-screen w-full flex flex-col items-center justify-center bg-gradient-to-br from-black via-gray-900 to-black text-white overflow-hidden">
      {/* Glassmorphic overlay */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-md z-10" />

      {/* 3D Spinning Text */}
      <motion.h1
        animate={{ rotateY: 360 }}
        transition={{ repeat: Infinity, duration: 12, ease: "linear" }}
        className="relative z-20 text-5xl md:text-7xl font-extrabold bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 bg-clip-text text-transparent drop-shadow-lg"
      >
        Luxury Cars
      </motion.h1>

      {/* Image Slider */}
      <div className="relative z-20 w-full max-w-5xl mt-12 flex items-center justify-center">
        {/* Left Button */}
        <button
          onClick={() =>
            setCurrent((prev) => (prev - 1 + cars.length) % cars.length)
          }
          className="absolute left-2 md:left-6 bg-white/20 hover:bg-white/30 p-2 rounded-full transition"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        {/* Animated Image */}
        <motion.div
          key={cars[current].id}
          initial={{ opacity: 0, scale: 0.9, x: 50 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          exit={{ opacity: 0, scale: 0.9, x: -50 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="w-full flex justify-center"
        >
          <img
            src={cars[current].img}
            alt={cars[current].name}
            className="rounded-2xl shadow-2xl max-h-[500px] object-cover border border-white/20"
          />
        </motion.div>

        {/* Right Button */}
        <button
          onClick={() => setCurrent((prev) => (prev + 1) % cars.length)}
          className="absolute right-2 md:right-6 bg-white/20 hover:bg-white/30 p-2 rounded-full transition"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>

      {/* CTA Buttons */}
      <div className="relative z-20 mt-10 flex gap-4">
        <button className="px-6 py-3 rounded-2xl bg-gradient-to-r from-purple-600 to-pink-600 hover:opacity-90 transition">
          Explore Models
        </button>
        <button className="px-6 py-3 rounded-2xl bg-white/10 border border-white/20 hover:bg-white/20 transition">
          Contact Us
        </button>
      </div>
    </section>
  );
}
