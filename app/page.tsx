"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  FaPhoneAlt, FaEnvelope, FaWhatsapp, FaDownload,
  FaInstagram, FaFacebook, FaLinkedin
} from "react-icons/fa";

export default function Home() {
  const container = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, staggerChildren: 0.15 } } };
  const item = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } };

  const contacts = [
    { href: "https://wa.me/2348101769497", icon: FaWhatsapp, label: "WhatsApp", color: "bg-green-600 hover:bg-red-700" },
    { href: "tel:+2348101769497", icon: FaPhoneAlt, label: "Call", color: "bg-black hover:bg-gray-800" },
    { href: "mailto:Qudus.dada@speednet.com.ng", icon: FaEnvelope, label: "Email", color: "bg-red-500 hover:bg-red-600" },
    { href: "/qudweb.vcf", icon: FaDownload, label: "Save Contact", color: "bg-gray-700 hover:bg-black" },
  ];

  const socials = [
    { href: "https://www.instagram.com/qudweb/", icon: FaInstagram, label: "Instagram" },
    { href: "https://www.facebook.com/qudweb", icon: FaFacebook, label: "Facebook" },
    { href: "https://linkedin.com/in/qudweb", icon: FaLinkedin, label: "LinkedIn" },
  ];

  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <motion.div
        variants={container} initial="hidden" animate="visible"
        className="relative w-full max-w-sm p-8 bg-white dark:bg-gray-900 rounded-3xl shadow-2xl border border-gray-200 dark:border-gray-700 flex flex-col items-center"
      >
        {/* Logo */}
        <motion.div variants={item} className="w-32 h-32 overflow-hidden rounded-full border-4 border-red-600 shadow-lg">
          <Image
            src="/logo.jpg"
            alt="Qudweb Logo"
            width={128}   // can match container size or leave for optimization
            height={128}
            className="object-cover w-full h-full"
          />
        </motion.div>


        {/* Name */}
        <motion.h1 variants={item} className="mt-5 text-2xl font-bold text-black dark:text-white font-[Poppins] text-center">
          Qudweb Computer Technology
        </motion.h1>
        <motion.p variants={item} className="mt-1 text-gray-600 dark:text-gray-300 italic text-center">
          CEO • Solution Provider
        </motion.p>

        {/* Contacts */}
        <motion.div variants={item} className="mt-6 w-full flex flex-col gap-3">
          {contacts.map(({ href, icon: Icon, label, color }, i) => (
            <a key={i} href={href} target="_blank" rel="noopener noreferrer"
               className={`${color} flex items-center justify-center gap-3 py-2 rounded-lg text-white font-medium text-sm transition-transform hover:scale-105`}>
              <Icon size={18}/> {label}
            </a>
          ))}
        </motion.div>

        {/* Socials */}
          <motion.div variants={item} className="mt-6 flex gap-6">
            {socials.map(({ href, icon: Icon, label }, i) => {
              // Map brand colors
              const brandColor = {
                Instagram: "text-pink-500",
                Facebook: "text-blue-600",
                LinkedIn: "text-blue-700",
              }[label];

              const brandHover = {
                Instagram: "hover:text-pink-400",
                Facebook: "hover:text-blue-500",
                LinkedIn: "hover:text-blue-500",
              }[label];

              return (
                <a
                  key={i}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className={`${brandColor} ${brandHover} transition-transform hover:scale-125`}
                >
                  <Icon size={28} />
                </a>
              );
            })}
          </motion.div>

      </motion.div>
    </main>
  );
}

