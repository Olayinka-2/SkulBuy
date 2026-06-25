"use client";
import { motion, AnimatePresence, useScroll, useTransform } from "motion/react";

import React, { useState, useEffect } from "react";

import { ArrowRight, Menu } from "lucide-react";

interface HomepageViewProps {
  onEnterApp: () => void;
}

const Header = ({ onEnterApp }: HomepageViewProps) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Monitor navbar scroll
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      id="skulbuy-public"
      className="min-h-screen bg-[#FFFDF9] text-[#0F172A] font-sans selection:bg-[#F59E0B]/20 scroll-smooth overflow-x-hidden"
    >
      {/* EXCLUSIVELY DESIGNED NAVIGATION HEADER */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-white/80 backdrop-blur-xl shadow-sm border-b border-gray-100/80 py-3 h-16"
            : "bg-transparent py-5 h-20"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
          {/* Logo */}
          <div
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            <div className="bg-gradient-to-r from-[#F59E0B] to-[#FFB703] p-1.5 rounded-xl flex items-center justify-center shadow-sm shadow-amber-500/10">
              <span className="font-black text-white text-sm tracking-widest px-1">
                SB
              </span>
            </div>
            <span className="text-lg font-black tracking-tight text-[#0F172A] flex items-center">
              SKUL<span className="text-[#F59E0B]">BUY</span>
              <span className="ml-1.5 text-[9px] bg-amber-50 text-[#F59E0B] border border-amber-100 px-2 py-0.5 rounded-md uppercase font-bold tracking-wider">
                Nigeria
              </span>
            </span>
          </div>

          {/* Nav items */}
          <div className="hidden md:flex items-center gap-8">
            <a
              href="#hero"
              className="text-xs font-bold uppercase tracking-wider text-[#0F172A] hover:text-[#F59E0B] transition-colors"
            >
              Home
            </a>
            <a
              href="#categories"
              className="text-xs font-bold uppercase tracking-wider text-gray-500 hover:text-[#F59E0B] transition-colors"
            >
              Marketplace
            </a>
            <a
              href="#universities"
              className="text-xs font-bold uppercase tracking-wider text-gray-500 hover:text-[#F59E0B] transition-colors"
            >
              Campuses
            </a>
            <a
              href="#how"
              className="text-xs font-bold uppercase tracking-wider text-gray-500 hover:text-[#F59E0B] transition-colors"
            >
              How It Works
            </a>
            <a
              href="#opportunities"
              className="text-xs font-bold uppercase tracking-wider text-gray-500 hover:text-[#F59E0B] transition-colors"
            >
              Events & News
            </a>
          </div>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center gap-4">
            <button
              onClick={onEnterApp}
              className="text-xs font-bold uppercase tracking-wider text-gray-600 hover:text-[#F59E0B] transition-colors cursor-pointer"
            >
              Sign In
            </button>
            <span className="text-gray-200">|</span>
            <button
              onClick={onEnterApp}
              className="bg-[#1E293B] hover:bg-[#0F172A] text-white text-[11px] font-bold px-4 py-2 rounded-lg transition-transform cursor-pointer"
            >
              Become a Vendor
            </button>
            <button
              onClick={onEnterApp}
              className="bg-gradient-to-r from-[#F59E0B] to-[#FFB703] text-white text-[11px] font-extrabold px-5 py-2.5 rounded-lg shadow-sm hover:scale-102 transition shadow-amber-500/10 cursor-pointer flex items-center gap-1.5 uppercase tracking-wider"
            >
              <span>Get Started</span>
              <ArrowRight size={13} />
            </button>
          </div>

          {/* Hamburguer */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-[#0F172A] hover:text-amber-500"
          >
            <Menu size={20} />
          </button>
        </div>
      </nav>

        {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="fixed top-16 left-0 right-0 bg-white border-b border-gray-150 shadow-lg z-40 p-6 flex flex-col gap-4 md:hidden"
          >
            <a href="#hero" onClick={() => setMobileMenuOpen(false)} className="text-sm font-bold text-gray-800 hover:text-[#F59E0B]">Home</a>
            <a href="#categories" onClick={() => setMobileMenuOpen(false)} className="text-sm font-bold text-gray-800 hover:text-[#F59E0B]">Marketplace</a>
            <a href="#universities" onClick={() => setMobileMenuOpen(false)} className="text-sm font-bold text-gray-800 hover:text-[#F59E0B]">Campuses</a>
            <a href="#how" onClick={() => setMobileMenuOpen(false)} className="text-sm font-bold text-gray-800 hover:text-[#F59E0B]">How It Works</a>
            <a href="#opportunities" onClick={() => setMobileMenuOpen(false)} className="text-sm font-bold text-gray-800 hover:text-[#F59E0B]">Events & News</a>
            
            <div className="flex flex-col gap-2 pt-2 border-t border-gray-100">
              <button onClick={() => { setMobileMenuOpen(false); onEnterApp(); }} className="py-2.5 border border-gray-200 rounded-lg text-xs font-bold text-gray-650">
                Sign In
              </button>
              <button onClick={() => { setMobileMenuOpen(false); onEnterApp(); }} className="py-2.5 bg-[#F59E0B] text-white rounded-lg text-xs font-black uppercase tracking-wider">
                Get Started
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Header;
