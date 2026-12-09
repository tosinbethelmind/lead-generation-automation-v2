'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { MessageSquare, Menu, X, ArrowRight } from 'lucide-react';
import { BRAND_IDENTITY } from '@/lib/commerce/brandIdentity';

const NAV_ITEMS = [
  { label: 'Extensions', href: '/home?tab=extensions#products-matrix' },
  { label: 'Zyla APIs', href: '/home?tab=apis#products-matrix' },
  { label: 'Business Solutions', href: '/business-solutions' },
  { label: 'Academic', href: '/academic-research' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Blog', href: '/blog' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  const waLink = `https://wa.me/${BRAND_IDENTITY.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${BRAND_IDENTITY.companyName}! I would like to discuss a website, automation, API, or research project.`
  )}`;

  return (
    <header
      role="banner"
      className={`fixed top-3 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-24px)] max-w-7xl h-16 px-4 sm:px-6 flex items-center justify-between rounded-2xl border transition-all duration-200 ${
        scrolled
          ? 'bg-[#030712]/95 border-white/15 shadow-2xl backdrop-blur-xl'
          : 'bg-[#0A0F1D]/85 border-white/10 shadow-xl backdrop-blur-lg'
      }`}
    >
      <Link
        href="/home"
        aria-label={`${BRAND_IDENTITY.companyName} Home`}
        className="flex items-center gap-2.5 shrink-0 min-w-0"
      >
        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#F59E0B]/25 to-[#00F2FE]/10 border border-[#F59E0B]/40 flex items-center justify-center font-bold text-xs text-[#F59E0B] shrink-0">
          BM
        </div>
        <div className="flex flex-col min-w-0">
          <span className="text-xs sm:text-sm font-bold text-slate-50 tracking-tight leading-tight truncate">
            {BRAND_IDENTITY.companyName}
          </span>
          <span className="text-[10px] text-slate-400 hidden sm:flex items-center gap-1.5 mt-0.5 font-mono">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00F2FE]" />
            {BRAND_IDENTITY.cacReg}
          </span>
        </div>
      </Link>

      <nav aria-label="Primary navigation" className="hidden xl:flex items-center gap-1 text-xs text-slate-300">
        {NAV_ITEMS.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className="px-3 py-2 rounded-xl hover:text-[#F59E0B] hover:bg-white/[0.05] transition-colors whitespace-nowrap font-medium"
          >
            {item.label}
          </Link>
        ))}
      </nav>

      <div className="flex items-center gap-2">
        <Link
          href="/home#products-matrix"
          className="hidden md:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#F59E0B] hover:bg-[#fbbf24] text-slate-950 font-bold text-xs transition shrink-0"
        >
          <span>Explore Tools</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>

        <a
          href={waLink}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-slate-100 font-semibold text-xs transition shrink-0"
        >
          <MessageSquare className="w-3.5 h-3.5 text-[#00F2FE]" />
          <span>WhatsApp</span>
        </a>

        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="xl:hidden p-2 rounded-xl bg-white/[0.05] text-slate-200 hover:bg-white/10"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {menuOpen && (
        <div className="xl:hidden absolute top-[72px] left-0 right-0 rounded-2xl bg-[#030712]/95 border border-white/10 p-4 shadow-2xl backdrop-blur-xl flex flex-col gap-2">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="px-4 py-3 rounded-xl text-sm font-medium text-slate-200 hover:bg-white/[0.06] hover:text-[#F59E0B]"
            >
              {item.label}
            </Link>
          ))}
          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#F59E0B] text-slate-950 font-bold text-sm"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Chat on WhatsApp</span>
          </a>
        </div>
      )}
    </header>
  );
}
