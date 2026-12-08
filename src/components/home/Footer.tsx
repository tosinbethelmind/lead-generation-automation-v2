'use client';

import React from 'react';
import Link from 'next/link';
import { Sparkles, ShieldCheck, ArrowUpRight, Linkedin, BookOpen, FileCode2 } from 'lucide-react';
import { BRAND_IDENTITY } from '@/lib/commerce/brandIdentity';
import { STORE_LINKS } from '@/data/productsCatalog';

const LEGAL_LINKS = [
  { label: 'Terms of Service', href: '/legal/terms' },
  { label: 'Privacy Policy', href: '/legal/privacy' },
  { label: 'Delivery & Milestone SLA', href: '/legal/delivery' },
  { label: 'Refund & Cancellation', href: '/legal/refund' },
  { label: 'Responsible Outreach', href: '/legal/responsible-outreach' },
];

const DIVISION_LINKS = [
  { label: 'Business Solutions', href: '/business-solutions' },
  { label: 'Bethelmind Foods', href: '/foods' },
  { label: 'Academic Research', href: '/academic-research' },
  { label: 'Commercial Pricing', href: '/pricing' },
  { label: 'Authority Blog', href: '/blog' },
  { label: 'Contact & Consultation', href: '/contact' },
];

export default function Footer() {
  return (
    <footer
      role="contentinfo"
      className="border-t border-white/[0.08] bg-[#030712] text-slate-300 pt-14 pb-10 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          <div className="space-y-4 lg:col-span-2">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#F59E0B]/15 border border-[#F59E0B]/30 flex items-center justify-center shrink-0">
                <Sparkles className="w-4 h-4 text-[#F59E0B]" aria-hidden="true" />
              </div>
              <span className="font-serif text-lg font-normal text-slate-50 tracking-tight">
                {BRAND_IDENTITY.companyName}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 font-light leading-relaxed max-w-md">
              Cross-sector engineering studio building Chrome Extensions, AI/RAG Developer APIs on Zyla, B2B Lead Intelligence, Autonomous Browser Workflows, Enterprise ESG/CleanTech Systems, and Nigerian SME Digital Solutions.
            </p>
            <div className="flex flex-wrap gap-2.5 pt-1">
              <a
                href={STORE_LINKS.linkedinProfile}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/10 text-xs text-slate-200 hover:border-[#F59E0B]/40 hover:text-[#F59E0B] transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5" />
                <span>LinkedIn</span>
              </a>
              <Link
                href="/blog"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/10 text-xs text-slate-200 hover:border-[#00F2FE]/40 hover:text-[#00F2FE] transition-colors"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Blog</span>
              </Link>
              <a
                href="/llms.txt"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/10 text-xs font-mono text-slate-300 hover:border-[#00F2FE]/40 hover:text-[#00F2FE] transition-colors"
              >
                <FileCode2 className="w-3.5 h-3.5" />
                <span>llms.txt</span>
              </a>
            </div>
            <div className="pt-1 flex flex-wrap items-center gap-3 text-[11px] text-[#F59E0B]">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>{BRAND_IDENTITY.cacReg}</span>
              </span>
              <span>•</span>
              <span>
                {BRAND_IDENTITY.settlementBank}: {BRAND_IDENTITY.settlementAccountNumber}
              </span>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">Storefronts</h3>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <a href={STORE_LINKS.selarCreator} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-[#F59E0B]">
                  <span>Selar Creator Store</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a href={STORE_LINKS.gumroadEnterprise} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-[#F59E0B]">
                  <span>Gumroad ($499 Suite)</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a href={STORE_LINKS.payhipDirectories} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-[#F59E0B]">
                  <span>Payhip ($14 Pack)</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a href={STORE_LINKS.contraProfile} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-[#00F2FE]">
                  <span>Contra (0% Escrow)</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">Divisions &amp; Pages</h3>
            <ul className="space-y-2 text-xs text-slate-400">
              {DIVISION_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-[#F59E0B] transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">Governance &amp; Legal</h3>
            <ul className="space-y-2 text-xs text-slate-400">
              {LEGAL_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-[#F59E0B] transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t border-white/[0.06] flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-slate-500">
          <span>
            &copy; {new Date().getFullYear()} {BRAND_IDENTITY.companyName}. All rights reserved.
          </span>
          <span>
            WhatsApp: {BRAND_IDENTITY.whatsappDisplay} &bull; Email: {BRAND_IDENTITY.email}
          </span>
        </div>
      </div>
    </footer>
  );
}
