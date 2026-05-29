"use client";
import React from "react";
import { motion } from "framer-motion";

const ContactFormZen = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="p-8 rounded-xl bg-black/50 border border-white/[0.1] backdrop-blur-sm"
    >
      <h3 className="text-2xl font-bold text-white mb-4">Отправьте нам сообщение</h3>
      <form>
        <div className="mb-4">
          <label htmlFor="name" className="block text-neutral-400 text-sm font-bold mb-2">
            Ваше имя
          </label>
          <input
            type="text"
            id="name"
            className="w-full p-3 rounded-lg bg-white/10 border border-white/20 text-white focus:outline-none focus:ring-2 focus:ring-white/50 transition-all duration-300"
          />
        </div>
        <div className="mb-4">
          <label htmlFor="email" className="block text-neutral-400 text-sm font-bold mb-2">
            Email
          </label>
          <input
            type="email"
            id="email"
            className="w-full p-3 rounded-lg bg-white/10 border border-white/20 text-white focus:outline-none focus:ring-2 focus:ring-white/50 transition-all duration-300"
          />
        </div>
        <div className="mb-4">
          <label htmlFor="message" className="block text-neutral-400 text-sm font-bold mb-2">
            Сообщение
          </label>
          <textarea
            id="message"
            rows={4}
            className="w-full p-3 rounded-lg bg-white/10 border border-white/20 text-white focus:outline-none focus:ring-2 focus:ring-white/50 transition-all duration-300"
          ></textarea>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          type="submit"
          className="w-full py-3 px-4 bg-white/10 border border-white/20 rounded-lg text-white font-bold hover:bg-white/20 transition-all duration-300"
        >
          Отправить
        </motion.button>
      </form>
    </motion.div>
  );
};

export default ContactFormZen;
