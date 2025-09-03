"use client";

import { motion } from "framer-motion";
import React from "react";
import { Shield, Globe, Smartphone, CheckCircle, Tablet, Tv, Wifi, Laptop } from "lucide-react";

export default function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 60, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: [0.23, 1, 0.32, 1],
        type: "spring",
        stiffness: 100,
        damping: 15,
      },
    },
  };

  const floatingVariants = {
    animate: {
      y: [-5, 5, -5],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut",
      },
    },
  };

  const pulseVariants = {
    animate: {
      scale: [1, 1.05, 1],
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut",
      },
    },
  };

  const iconRotateVariants = {
    hover: {
      rotate: 360,
      transition: {
        duration: 0.6,
        ease: "easeInOut",
      },
    },
  };

  const textRevealVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  const shimmerVariants = {
    animate: {
      x: ["-100%", "100%"],
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: "linear",
      },
    },
  };

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-[40px] px-[20px]">

      {/* ---- Text Section ---- */}
      <motion.div 
        className="w-full max-w-[680px] text-center mb-10"
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.23, 1, 0.32, 1] }}
      >
        {/* Subheading */}
        <motion.h1 
          className="text-[#CB460E] text-[14px] font-semibold tracking-wider"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          CARACTERÍSTICAS
        </motion.h1>

        {/* Main Heading */}
        <motion.h1 
          className="text-black text-[32px] mt-2 font-bold"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          La mejor opción de IPTV España: MaxTV
        </motion.h1>
      </motion.div>

      {/* ---- Cards Section ---- */}
      <motion.div 
        className="w-full min-h-screen flex justify-center items-start"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="flex gap-[20px] max-w-[1600px] flex-wrap lg:flex-nowrap justify-center">

          {/* Column 1 */}
          <div className="space-y-4 mt-[106px]">
            {/* 24/7 Support Card */}
            <motion.div 
              className="border border-[#E0E0E0] w-[304px] h-[310px] rounded-[40px] p-6 relative overflow-hidden bg-white shadow-lg"
              variants={cardVariants}
              whileHover={{ 
                scale: 1.05, 
                y: -10,
                rotateY: 5,
                boxShadow: "0 25px 50px rgba(0, 0, 0, 0.15)",
                transition: { duration: 0.3 }
              }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              {/* Shimmer effect overlay */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                variants={shimmerVariants}
                animate="animate"
                style={{ opacity: 0.6 }}
              />
              
              <div className="text-center relative z-10">
                <motion.img 
                  src="com.svg" 
                  alt="24/7 Support" 
                  className="w-[200px] h-[120px] mx-auto mb-4"
                  variants={floatingVariants}
                  animate="animate"
                />
                <motion.h3 
                  className="text-[16px] text-black font-semibold mb-2"
                  variants={textRevealVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                >
                  Soporte técnico 24/7
                </motion.h3>
                <motion.p 
                  className="text-[#4F4F4F] text-[14px] leading-relaxed"
                  variants={textRevealVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 }}
                >
                  Nuestro equipo de expertos está siempre disponible para ayudarte con cualquier consulta o problema técnico.
                </motion.p>
              </div>
            </motion.div>

            {/* Countries Card */}
            <motion.div 
              className="border border-[#E0E0E0] w-[304px] h-[350px] rounded-[40px] p-6 bg-white shadow-lg"
              variants={cardVariants}
              whileHover={{ 
                scale: 1.05, 
                y: -10,
                rotateY: -5,
                boxShadow: "0 25px 50px rgba(0, 0, 0, 0.15)",
                transition: { duration: 0.3 }
              }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              <motion.div 
                className="grid grid-cols-3 gap-4 mb-6"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.6, staggerChildren: 0.1 }}
              >
                {[
                  { src: "spain.png", alt: "Spain", label: "Spain" },
                  { src: "ger.png", alt: "Germany", label: "Germany" },
                  { src: "eur.png", alt: "Europa", label: "Europa" }
                ].map((country, index) => (
                  <motion.div 
                    key={country.alt}
                    className="text-center"
                    whileHover={{ scale: 1.2, rotate: 5 }}
                    transition={{ type: "spring", stiffness: 400, damping: 17 }}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    custom={index}
                  >
                    <motion.img 
                      src={country.src} 
                      alt={country.alt} 
                      className="w-[30px] h-[30px] mx-auto mb-2"
                      variants={pulseVariants}
                      animate="animate"
                    />
                    <span className="text-[12px] font-medium">{country.label}</span>
                  </motion.div>
                ))}
              </motion.div>

              <motion.div 
                className="grid grid-cols-3 gap-4 mb-6"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.6, staggerChildren: 0.1, delay: 0.2 }}
              >
                {[
                  { src: "fr.png", alt: "France", label: "France" },
                  { src: "pr.png", alt: "Portugal", label: "Portugal" },
                  { src: "it.png", alt: "Italy", label: "Italy" }
                ].map((country, index) => (
                  <motion.div 
                    key={country.alt}
                    className="text-center"
                    whileHover={{ scale: 1.2, rotate: -5 }}
                    transition={{ type: "spring", stiffness: 400, damping: 17 }}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    custom={index}
                  >
                    <motion.img 
                      src={country.src} 
                      alt={country.alt} 
                      className="w-[30px] h-[30px] mx-auto mb-2"
                      variants={pulseVariants}
                      animate="animate"
                    />
                    <span className="text-[12px] font-medium">{country.label}</span>
                  </motion.div>
                ))}
              </motion.div>

              <motion.div 
                className="border-t border-gray-100 pt-4"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                <motion.h3 
                  className="text-[16px] text-black font-semibold mb-2"
                  variants={textRevealVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                >
                  Disponible en toda España
                </motion.h3>
                <motion.p 
                  className="text-[#4F4F4F] text-[14px] leading-relaxed"
                  variants={textRevealVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 }}
                >
                  Disfruta de nuestro servicio desde cualquier ciudad de España con la mejor calidad.
                </motion.p>
              </motion.div>
            </motion.div>
          </div>

          {/* Column 2 */}
          <div className="space-y-4 mt-[65px]">
            {/* VPN Card */}
            <motion.div 
              className="border border-[#E0E0E0] w-[320px] h-[350px] rounded-[24px] p-6 flex flex-col bg-white shadow-lg"
              variants={cardVariants}
              whileHover={{ 
                scale: 1.04, 
                y: -8,
                rotateX: 5,
                boxShadow: "0 20px 40px rgba(0, 0, 0, 0.12)",
                transition: { duration: 0.3 }
              }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              <div className="text-center mb-4">
                <motion.img 
                  src="vpn.png" 
                  alt="VPN Integration" 
                  className="w-[250px] h-[150px] mx-auto mb-4"
                  variants={floatingVariants}
                  animate="animate"
                  whileHover={{ scale: 1.1, transition: { duration: 0.3 } }}
                />
              </div>
              <div>
                <motion.h3 
                  className="text-[16px] text-black font-semibold mb-2"
                  variants={textRevealVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                >
                  VPN integrado para máxima privacidad
                </motion.h3>
                <motion.p 
                  className="text-[#4F4F4F] text-[14px] leading-relaxed"
                  variants={textRevealVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 }}
                >
                  Protege tu privacidad y accede a contenido bloqueado geográficamente con nuestro VPN integrado.
                </motion.p>
              </div>
            </motion.div>

            {/* Multi-device Card */}
            <motion.div 
              className="border border-[#E0E0E0] w-[320px] h-[192px] rounded-[24px] p-4 flex flex-col bg-white shadow-lg"
              variants={cardVariants}
              whileHover={{ 
                scale: 1.04, 
                y: -8,
                boxShadow: "0 20px 40px rgba(0, 0, 0, 0.12)",
                transition: { duration: 0.3 }
              }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="flex-1">
                  <motion.h3 
                    className="text-[16px] text-black font-semibold mb-2"
                    variants={textRevealVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                  >
                    Accede desde cualquier dispositivo
                  </motion.h3>
                  <motion.p 
                    className="text-[#4F4F4F] text-[14px] leading-relaxed"
                    variants={textRevealVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                  >
                    Descarga nuestra app y gestiona tu suscripción IPTV España de forma simple y rápida.
                  </motion.p>
                </div>
              </div>

              {/* App Store Buttons */}
              <motion.div 
                className="flex flex-row gap-3 mt-auto"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <motion.button
                  className="bg-black text-white rounded-full flex items-center justify-center gap-3 text-sm font-medium w-32 h-10"
                  whileHover={{ 
                    scale: 1.08,
                    backgroundColor: "#333333",
                    boxShadow: "0 12px 24px rgba(0, 0, 0, 0.4)",
                    transition: { duration: 0.2 }
                  }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                >
                  <motion.svg 
                    className="w-6 h-6" 
                    viewBox="0 0 24 24" 
                    fill="currentColor"
                    variants={iconRotateVariants}
                    whileHover="hover"
                  >
                    <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.61 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.92 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z"/>
                  </motion.svg>
                  Google Play
                </motion.button>

                <motion.button
                  className="bg-black text-white rounded-full flex items-center justify-center gap-3 text-sm font-medium w-32 h-10"
                  whileHover={{ 
                    scale: 1.08,
                    backgroundColor: "#333333",
                    boxShadow: "0 12px 24px rgba(0, 0, 0, 0.4)",
                    transition: { duration: 0.2 }
                  }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                >
                  <motion.svg 
                    className="w-6 h-6" 
                    viewBox="0 0 24 24" 
                    fill="currentColor"
                    variants={iconRotateVariants}
                    whileHover="hover"
                  >
                    <path d="M18.71,19.5C17.88,20.74 17,21.95 15.66,21.97C14.32,22 13.89,21.18 12.37,21.18C10.84,21.18 10.37,21.95 9.1,22C7.79,22.05 6.8,20.68 5.96,19.47C4.25,17 2.94,12.45 4.7,9.39C5.57,7.87 7.13,6.91 8.82,6.88C10.1,6.86 11.32,7.75 12.11,7.75C12.89,7.75 14.37,6.68 15.92,6.84C16.57,6.87 18.39,7.1 19.56,8.82C19.47,8.88 17.39,10.1 17.41,12.63C17.44,15.65 20.06,16.66 20.09,16.67C20.06,16.74 19.67,18.11 18.71,19.5M13,3.5C13.73,2.67 14.94,2.04 15.94,2C16.07,3.17 15.6,4.35 14.9,5.19C14.21,6.04 13.07,6.7 11.95,6.61C11.8,5.46 12.36,4.26 13,3.5Z"/>
                  </motion.svg>
                  App Store
                </motion.button>
              </motion.div>
            </motion.div>
                      
            <motion.div 
              className="border border-[#E0E0E0] w-[320px] h-[320px] rounded-[24px] p-6 flex flex-col bg-white shadow-lg"
              variants={cardVariants}
              whileHover={{ 
                scale: 1.04, 
                y: -8,
                boxShadow: "0 20px 40px rgba(0, 0, 0, 0.12)",
                transition: { duration: 0.3 }
              }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              {/* Device columns with aligned elements */}
              <motion.div 
                className="flex justify-center items-start gap-12 mb-6"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, staggerChildren: 0.1 }}
              >
                {/* Column 1 - Tablet */}
                <motion.div 
                  className="flex flex-col items-center gap-4"
                  variants={iconRotateVariants}
                  whileHover="hover"
                >
                  {/* Icon */}
                  <motion.div
                    variants={iconRotateVariants}
                    whileHover="hover"
                  >
                    <Tablet className="w-9 h-9" />
                  </motion.div>
                  
                  {/* Border line */}
                  <motion.div 
                    className="w-16 h-0 border-2 border-gray-400"
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                  />
                  
                  {/* 100% */}
                  <motion.p 
                    className="text-2xl text-black font-medium"
                    variants={pulseVariants}
                    animate="animate"
                    whileHover={{ scale: 1.2, color: "#CB460E" }}
                  >
                    100%
                  </motion.p>
                  
                  {/* Active dot */}
                  <motion.div className="flex items-center gap-2">
                    <motion.div 
                      className="w-2 h-2 bg-green-500 rounded-full"
                      variants={pulseVariants}
                      animate="animate"
                      whileHover={{ scale: 1.5 }}
                    />
                    <motion.p 
                      className="font-medium text-green-500"
                      whileHover={{ scale: 1.1 }}
                    >
                      Active
                    </motion.p>
                  </motion.div>
                </motion.div>

                {/* Column 2 - Laptop */}
                <motion.div 
                  className="flex flex-col items-center gap-4"
                  variants={iconRotateVariants}
                  whileHover="hover"
                >
                  {/* Icon */}
                  <motion.div
                    variants={iconRotateVariants}
                    whileHover="hover"
                  >
                    <Laptop className="w-9 h-9" />
                  </motion.div>
                  
                  {/* Border line */}
                  <motion.div 
                    className="w-16 h-0 border-2 border-gray-400"
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                  />
                  
                  {/* 100% */}
                  <motion.p 
                    className="text-2xl text-black font-medium"
                    variants={pulseVariants}
                    animate="animate"
                    whileHover={{ scale: 1.2, color: "#CB460E" }}
                  >
                    100%
                  </motion.p>
                  
                  {/* Active dot */}
                  <motion.div className="flex items-center gap-2">
                    <motion.div 
                      className="w-2 h-2 bg-green-500 rounded-full"
                      variants={pulseVariants}
                      animate="animate"
                      whileHover={{ scale: 1.5 }}
                    />
                    <motion.p 
                      className="font-medium text-green-500"
                      whileHover={{ scale: 1.1 }}
                    >
                      Active
                    </motion.p>
                  </motion.div>
                </motion.div>

                {/* Column 3 - TV */}
                <motion.div 
                  className="flex flex-col items-center gap-4"
                  variants={iconRotateVariants}
                  whileHover="hover"
                >
                  {/* Icon */}
                  <motion.div
                    variants={iconRotateVariants}
                    whileHover="hover"
                  >
                    <Tv className="w-9 h-9" />
                  </motion.div>
                  
                  {/* Border line */}
                  <motion.div 
                    className="w-16 h-0 border-2 border-gray-400"
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                  />
                  
                  {/* 100% */}
                  <motion.p 
                    className="text-2xl text-black font-medium"
                    variants={pulseVariants}
                    animate="animate"
                    whileHover={{ scale: 1.2, color: "#CB460E" }}
                  >
                    100%
                  </motion.p>
                  
                  {/* Active dot */}
                  <motion.div className="flex items-center gap-2">
                    <motion.div 
                      className="w-2 h-2 bg-green-500 rounded-full"
                      variants={pulseVariants}
                      animate="animate"
                      whileHover={{ scale: 1.5 }}
                    />
                    <motion.p 
                      className="font-medium text-green-500"
                      whileHover={{ scale: 1.1 }}
                    >
                      Active
                    </motion.p>
                  </motion.div>
                </motion.div>
              </motion.div>
              
              <motion.div 
                className="flex items-center gap-4 mb-4"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
              >
                <div className="flex-1">
                  <motion.h3 
                    className="text-[16px] text-black font-semibold mb-2"
                    variants={textRevealVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                  >
                    Compatible con todos tus dispositivos
                  </motion.h3>
                  <motion.p 
                    className="text-gray-600 text-sm leading-relaxed text-center"
                    variants={textRevealVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                  >
                    TV, móvil, tablet, Android Box, FireStick. Solo necesitas internet.
                  </motion.p>
                </div>
              </motion.div>
            </motion.div>
                      </div>

                      {/* Column 3 - Main Features */}
          <div className="space-y-6">
            {/* Large Main Card */}
            <motion.div 
              className="border border-[#E0E0E0] w-[450px] h-[559px] rounded-[40px] p-8 flex flex-col bg-gradient-to-br from-white via-orange-50 to-white shadow-lg overflow-hidden relative"
              variants={cardVariants}
              whileHover={{ 
                scale: 1.03, 
                y: -12,
                boxShadow: "0 30px 60px rgba(203, 70, 14, 0.12)",
                transition: { duration: 0.4 }
              }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-orange-100 to-transparent opacity-0"
                variants={shimmerVariants}
                animate="animate"
              />
              
              <motion.div 
                className="text-left mb-8"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <motion.h2 
                  className="text-[28px] font-bold text-black mb-6 leading-tight"
                  variants={textRevealVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                >
                  +34.000 Canales en Vivo de todo el mundo
                </motion.h2>
                <motion.p 
                  className="text-[16px] text-[#888888] leading-relaxed mb-8"
                  variants={textRevealVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 }}
                >
                  Manage your finances effortlessly with our free transfer admin finance app. Hold money in over 30 currencies, say goodbye to hidden fees, and enjoy smooth.
                </motion.p>
              </motion.div>

              {/* Currency Flags Grid */}
              <motion.div 
                className="flex-1 flex flex-col justify-center"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.3 }}
              >
                {/* First Row */}
                <motion.div 
                  className="flex justify-center items-center gap-6 mb-6"
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.4, staggerChildren: 0.1 }}
                >
                  {[
                    { src: "https://flagcdn.com/w40/us.png", alt: "USD", label: "USD" },
                    { src: "https://flagcdn.com/w40/eu.png", alt: "EUR", label: "EUR" },
                    { src: "https://flagcdn.com/w40/gb.png", alt: "GBP", label: "GBP" },
                    { src: "https://flagcdn.com/w40/jp.png", alt: "JPY", label: "JPY" },
                    { src: "https://flagcdn.com/w40/sd.png", alt: "SD", label: "" }
                  ].map((item, index) => (
                    <motion.div 
                      key={index}
                      className="flex items-center gap-3"
                      initial={{ opacity: 0, scale: 0 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                      whileHover={{ 
                        scale: 1.15, 
                        y: -5,
                        transition: { duration: 0.2 }
                      }}
                    >
                      <motion.div 
                        className="w-8 h-8 rounded-full overflow-hidden border-2 border-transparent hover:border-orange-300"
                        variants={floatingVariants}
                        animate="animate"
                      >
                        <img src={item.src} alt={item.alt} className="w-full h-full object-cover" />
                      </motion.div>
                      {item.label && (
                        <motion.span 
                          className="text-[14px] font-medium text-black"
                          whileHover={{ color: "#CB460E" }}
                        >
                          {item.label}
                        </motion.span>
                      )}
                    </motion.div>
                  ))}
                </motion.div>

                {/* Dotted Line */}
                <motion.div 
                  className="flex justify-center mb-6"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  transition={{ duration: 1, delay: 0.6 }}
                >
                  <div className="w-64 h-px border-t-2 border-dotted border-gray-300"></div>
                </motion.div>

                {/* Second Row */}
                <motion.div 
                  className="flex justify-center items-center gap-6"
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.7, staggerChildren: 0.1 }}
                >
                  {[
                    { src: "https://flagcdn.com/w40/au.png", alt: "AUD", label: "AUD" },
                    { src: "https://flagcdn.com/w40/ca.png", alt: "CAD", label: "CAD" },
                    { src: "https://flagcdn.com/w40/ch.png", alt: "CHF", label: "CHF" },
                    { src: "https://flagcdn.com/w40/in.png", alt: "INR", label: "INR" },
                    { src: "https://flagcdn.com/w40/gb.png", alt: "GBP", label: "" }
                  ].map((item, index) => (
                    <motion.div 
                      key={index}
                      className="flex items-center gap-3"
                      initial={{ opacity: 0, scale: 0 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                      whileHover={{ 
                        scale: 1.15, 
                        y: -5,
                        transition: { duration: 0.2 }
                      }}
                    >
                      <motion.div 
                        className="w-8 h-8 rounded-full overflow-hidden border-2 border-transparent hover:border-orange-300"
                        variants={floatingVariants}
                        animate="animate"
                        style={{ animationDelay: `${index * 0.2}s` }}
                      >
                        <img src={item.src} alt={item.alt} className="w-full h-full object-cover" />
                      </motion.div>
                      {item.label && (
                        <motion.span 
                          className="text-[14px] font-medium text-black"
                          whileHover={{ color: "#CB460E" }}
                        >
                          {item.label}
                        </motion.span>
                      )}
                    </motion.div>
                  ))}
                </motion.div>
              </motion.div>
            </motion.div>

            {/* Devices Compatibility Card */}
            <motion.div 
              className="bg-gradient-to-br from-[#FAFAFA] via-orange-25 to-[#FFF8F0] w-[450px] h-[546px] rounded-[40px] p-8 flex flex-col shadow-lg overflow-hidden relative"
              variants={cardVariants}
              whileHover={{ 
                scale: 1.03, 
                y: -12,
                boxShadow: "0 30px 60px rgba(203, 70, 14, 0.1)",
                transition: { duration: 0.4 }
              }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-orange-50 to-transparent opacity-0"
                variants={shimmerVariants}
                animate="animate"
              />
              
              <motion.div 
                className="text-left mb-8"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <motion.h2 
                  className="text-[28px] font-bold text-black mb-4 leading-tight"
                  variants={textRevealVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                >
                  Precio justo,<br />sin sorpresas
                </motion.h2>
                <motion.p 
                  className="text-[16px] text-[#888888] leading-relaxed mb-8"
                  variants={textRevealVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 }}
                >
                  Planes desde solo 14€/mes. Sin contratos. Sin gastos ocultos. IPTV España accesible para todos.
                </motion.p>
              </motion.div>

              {/* TV Device Visual */}
              <motion.div 
                className="flex-1 flex flex-col items-center justify-center mb-8"
                initial={{ opacity: 0, scale: 0.8, y: 30 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <motion.img 
                  src="/telev.png" 
                  alt="Television"
                  className="max-w-full h-auto"
                  variants={floatingVariants}
                  animate="animate"
                  whileHover={{ 
                    scale: 1.05,
                    rotate: 2,
                    transition: { duration: 0.3 }
                  }}
                />
              </motion.div>
              
              {/* Pricing Highlights */}
              <motion.div 
                className="mt-auto"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                <motion.div 
                  className="flex justify-center gap-4"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.6, staggerChildren: 0.1 }}
                >
                  {["14€/mes", "Sin contrato", "Sin gastos"].map((text, index) => (
                    <motion.div
                      key={index}
                      className="px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full border border-orange-200"
                      initial={{ opacity: 0, scale: 0 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                      whileHover={{ 
                        scale: 1.05,
                        backgroundColor: "#FFF4E6",
                        borderColor: "#CB460E"
                      }}
                    >
                      <motion.p 
                        className="text-sm font-semibold text-[#CB460E]"
                        whileHover={{ scale: 1.05 }}
                      >
                        {text}
                      </motion.p>
                    </motion.div>
                  ))}
                </motion.div>
              </motion.div>
            </motion.div>
          </div>

          {/* Column 4 - Right Cards */}
          <div className="space-y-4 mt-[54px]">
            {/* Security Card */}
            <motion.div 
              className="border border-[#E0E0E0] w-[304px] h-[350px] rounded-[40px] p-6 flex flex-col bg-gradient-to-br from-blue-50 via-white to-cyan-50 shadow-lg overflow-hidden relative"
              variants={cardVariants}
              whileHover={{ 
                scale: 1.04, 
                y: -8,
                boxShadow: "0 25px 50px rgba(59, 130, 246, 0.15)",
                transition: { duration: 0.3 }
              }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-100 to-transparent opacity-0"
                variants={shimmerVariants}
                animate="animate"
              />
              
              {/* World Map Visual */}
              <motion.div 
                className="flex-1 flex items-center justify-center mb-6"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <motion.div 
                  className="relative w-full h-40"
                  variants={floatingVariants}
                  animate="animate"
                >
                  {/* Simplified World Map Background */}
                  <motion.div 
                    className="absolute inset-0 bg-gray-100 rounded-2xl overflow-hidden"
                    whileHover={{ 
                      scale: 1.02,
                      transition: { duration: 0.3 }
                    }}
                  >
                    <motion.img 
                      src="/world Image.png" 
                      alt="World Map" 
                      className="w-full h-full object-cover"
                      initial={{ opacity: 0.8 }}
                      whileInView={{ opacity: 1 }}
                      transition={{ duration: 0.6 }}
                    />
                    
                    {/* Animated Connection Lines */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-cyan-500/20"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: [0, 0.3, 0] }}
                      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                    />
                  </motion.div>
                  
                  {/* Floating Connection Points */}
                  <motion.div
                    className="absolute top-4 left-8 w-2 h-2 bg-blue-500 rounded-full"
                    variants={pulseVariants}
                    animate="animate"
                  />
                  <motion.div
                    className="absolute bottom-6 right-6 w-2 h-2 bg-cyan-500 rounded-full"
                    variants={pulseVariants}
                    animate="animate"
                    style={{ animationDelay: "1s" }}
                  />
                  <motion.div
                    className="absolute top-8 right-4 w-2 h-2 bg-blue-400 rounded-full"
                    variants={pulseVariants}
                    animate="animate"
                    style={{ animationDelay: "2s" }}
                  />
                </motion.div>
              </motion.div>

              {/* Content */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                <motion.h3 
                  className="text-[18px] font-bold text-black mb-3"
                  variants={textRevealVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                >
                  Cobertura global con VPN
                </motion.h3>
                <motion.p 
                  className="text-[14px] text-[#4F4F4F] leading-relaxed"
                  variants={textRevealVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 }}
                >
                  Activa tu IPTV España incluso si estás de viaje gracias a nuestra red privada virtual.
                </motion.p>
              </motion.div>
            </motion.div>

            {/* Premium Features Card */}
            <motion.div 
              className="border border-[#E0E0E0] w-[304px] h-[410px] rounded-[25px] p-6 bg-gradient-to-br from-gray-50 via-white to-blue-50 shadow-lg overflow-hidden relative"
              variants={cardVariants}
              whileHover={{ 
                scale: 1.04, 
                y: -8,
                boxShadow: "0 25px 50px rgba(0, 0, 0, 0.12)",
                transition: { duration: 0.3 }
              }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-gray-100 to-transparent opacity-0"
                variants={shimmerVariants}
                animate="animate"
              />
              
              {/* Device Icons Grid */}
              <motion.div 
                className="flex flex-col items-center gap-3 mb-8"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, staggerChildren: 0.1 }}
              >
                {/* First Row - 2 icons */}
                <motion.div 
                  className="flex gap-6"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                >
                  {/* FireStick */}
                  <motion.div 
                    className="flex flex-col items-center"
                    whileHover={{ y: -5 }}
                    transition={{ type: "spring", stiffness: 400, damping: 17 }}
                  >
                    <motion.div 
                      className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center mb-2 border-2 border-transparent hover:border-orange-300"
                      variants={floatingVariants}
                      animate="animate"
                      whileHover={{ 
                        scale: 1.1,
                        backgroundColor: "#FFF4E6",
                        transition: { duration: 0.2 }
                      }}
                    >
                      <motion.img 
                        src="fire.png" 
                        alt="FireStick" 
                        className="w-8 h-8 object-contain"
                        variants={iconRotateVariants}
                        whileHover="hover"
                      />
                    </motion.div>
                  </motion.div>

                  {/* Smart TV */}
                  <motion.div 
                    className="flex flex-col items-center"
                    whileHover={{ y: -5 }}
                    transition={{ type: "spring", stiffness: 400, damping: 17 }}
                  >
                    <motion.div 
                      className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center mb-2 border-2 border-transparent hover:border-orange-300"
                      variants={floatingVariants}
                      animate="animate"
                      style={{ animationDelay: "0.5s" }}
                      whileHover={{ 
                        scale: 1.1,
                        backgroundColor: "#FFF4E6",
                        transition: { duration: 0.2 }
                      }}
                    >
                      <motion.img 
                        src="smart.png" 
                        alt="Smart TV" 
                        className="w-8 h-8 object-contain"
                        variants={iconRotateVariants}
                        whileHover="hover"
                      />
                    </motion.div>
                  </motion.div>
                </motion.div>

                {/* Second Row - 3 icons */}
                <motion.div 
                  className="flex gap-10"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                >
                  {[
                    { src: "prime.png", alt: "Prime Video" },
                    { src: "android.png", alt: "Android" },
                    { src: "apple.png", alt: "Apple" }
                  ].map((device, index) => (
                    <motion.div 
                      key={index}
                      className="flex flex-col items-center"
                      whileHover={{ y: -5 }}
                      transition={{ type: "spring", stiffness: 400, damping: 17 }}
                    >
                      <motion.div 
                        className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center mb-2 border-2 border-transparent hover:border-orange-300"
                        variants={floatingVariants}
                        animate="animate"
                        style={{ animationDelay: `${index * 0.3}s` }}
                        whileHover={{ 
                          scale: 1.1,
                          backgroundColor: "#FFF4E6",
                          transition: { duration: 0.2 }
                        }}
                      >
                        <motion.img 
                          src={device.src} 
                          alt={device.alt} 
                          className="w-8 h-8 object-contain"
                          variants={iconRotateVariants}
                          whileHover="hover"
                        />
                      </motion.div>
                    </motion.div>
                  ))}
                </motion.div>

                {/* Third Row - 2 icons */}
                <motion.div 
                  className="flex gap-6"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.6 }}
                >
                  {[
                    { src: "watch.png", alt: "Apple Watch" },
                    { src: "windows.png", alt: "Windows" }
                  ].map((device, index) => (
                    <motion.div 
                      key={index}
                      className="flex flex-col items-center"
                      whileHover={{ y: -5 }}
                      transition={{ type: "spring", stiffness: 400, damping: 17 }}
                    >
                      <motion.div 
                        className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center mb-2 border-2 border-transparent hover:border-orange-300"
                        variants={floatingVariants}
                        animate="animate"
                        style={{ animationDelay: `${(index + 1) * 0.4}s` }}
                        whileHover={{ 
                          scale: 1.1,
                          backgroundColor: "#FFF4E6",
                          transition: { duration: 0.2 }
                        }}
                      >
                        <motion.img 
                          src={device.src} 
                          alt={device.alt} 
                          className="w-8 h-8 object-contain"
                          variants={iconRotateVariants}
                          whileHover="hover"
                        />
                      </motion.div>
                    </motion.div>
                  ))}
                </motion.div>
              </motion.div>

              {/* Content */}
              <motion.div 
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
              >
                <motion.h3 
                  className="text-[18px] font-bold text-black mb-3"
                  variants={textRevealVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                >
                  MaxTv con todos tus dispositivos
                </motion.h3>
                <motion.p 
                  className="text-[14px] text-[#4F4F4F] leading-relaxed"
                  variants={textRevealVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 }}
                >
                  Usa tu suscripción IPTV España en Smart TV, Android TV Box, FireStick, móviles iPhone y Android, tablets, PC o Mac.
                </motion.p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
