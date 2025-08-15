"use client";
import { motion } from "motion/react";
import { ImagesSlider } from "@modules/layout/components/images-slider";
import { TextHoverEffect } from "@modules/layout/components/text-hover-effect";
import { useEffect, useState } from "react";
import Link from "next/link"

const Hero = () => {
  const images = [
    "/hero/hero-1.jpg",
    "/hero/hero-2.jpg",
    "/hero/hero-3.jpg",
    "/hero/hero-4.jpg",
  ];

  const texts = ["Shopr", "Modern", "Curated", "Essential"];
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTextIndex((prevIndex) => (prevIndex + 1) % texts.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);


  return (
    <ImagesSlider className="h-screen" images={images}>
      <motion.div
        initial={{ opacity: 0, y: -80 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="z-50 flex flex-col justify-center items-center"
      >
        <motion.div
          key={texts[currentTextIndex]}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 2.0 }}
          className="font-sans text-3xl md:text-7xl lg:text-8xl text-center bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-400 py-4"
        >
          {texts[currentTextIndex]}
        </motion.div>
        <Link href="/collections/latest-drops">
          <button className="px-4 py-2 backdrop-blur-sm border bg-transparent hover:bg-emerald-500/20 border-emerald-500/20 text-white mx-auto text-center rounded-full relative mt-4 transition-all duration-300">
            <span>Shop Now →</span>
            <div className="absolute inset-x-0 h-px -bottom-px bg-gradient-to-r w-3/4 mx-auto from-transparent via-emerald-500 to-transparent" />
          </button>
        </Link>
      </motion.div>
    </ImagesSlider>
  );
};

export default Hero;
