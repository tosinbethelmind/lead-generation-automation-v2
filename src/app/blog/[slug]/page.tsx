import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ArrowLeft, ArrowUpRight, Sparkles, MessageSquare, Cpu } from 'lucide-react';
import { BlogEngine } from '@/lib/blog/blogEngine';

export const dynamic = 'force-dynamic';

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = BlogEngine.getPostBySlug(slug);
  if (!post) {
    return {
      title: 'Article Not Found | Bethelmind Digital Solutions',
    };
  }
  return {
    title: `${post.title} | Bethelmind Digital Solutions`,
    description: post.excerpt,
    alternates: {
      canonical: `https://www.bethelmindanalytics.com/blog/${post.slug}`,
    },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url: `https://www.bethelmindanalytics.com/blog/${post.slug}`,
      siteName: 'Bethelmind Digital Solutions',
      type: 'article',
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = BlogEngine.getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <div
      className="min-h-screen text-slate-100 selection:bg-amber-400 selection:text-slate-950"
      style={{ background: 'linear-gradient(160deg, #030712 0%, #070a14 40%, #0a0f1e 100%)' }}
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-slate-400 hover:text-amber-400 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Playbooks</span>
          </Link>
          <span className="px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/25 text-amber-400 text-xs font-mono">
            {post.category} • {post.read_time}
          </span>
        </div>

        <article className="rounded-3xl bg-[#0A0F1D]/85 border border-white/[0.08] p-6 sm:p-10 shadow-2xl">
          <h1 className="text-3xl sm:text-5xl font-serif font-bold tracking-tight text-slate-50 leading-tight mb-5">
            {post.title}
          </h1>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed mb-8 border-l-2 border-amber-400 pl-4">
            {post.excerpt}
          </p>

          {/* Free-Usage-First Funnel Banner */}
          <div className="mb-10 rounded-2xl p-5 bg-gradient-to-r from-[#0D1426] to-[#111827] border border-[#00F2FE]/25">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#00F2FE] mb-2">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>Free-Usage-First AI &amp; B2B Automation Funnel</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 mb-4">
              Test our live AI &amp; B2B tools free on Hugging Face, join our Telegram growth channel, or unlock full Pro access on Selar.
            </p>
            <div className="flex flex-wrap gap-2.5">
              <a
                href="https://huggingface.co/spaces/tosinoye/bethelmind-ai-b2b-suite"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#00F2FE]/15 hover:bg-[#00F2FE]/25 border border-[#00F2FE]/30 text-[#00F2FE] font-semibold text-xs"
              >
                <Cpu className="w-3.5 h-3.5" />
                <span>Try Free on Hugging Face</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://t.me/BethelmindGrowth"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-slate-100 font-semibold text-xs"
              >
                <MessageSquare className="w-3.5 h-3.5 text-emerald-400" />
                <span>Join Telegram Channel</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://selar.com/98i8q790p0"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs"
              >
                <span>Get Pro Access on Selar</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div
            className="prose prose-invert prose-slate max-w-none prose-headings:font-serif prose-a:text-amber-400 hover:prose-a:text-amber-300 prose-pre:bg-[#030712] prose-pre:border prose-pre:border-white/10"
            dangerouslySetInnerHTML={{ __html: post.content_html }}
          />
        </article>
      </div>
    </div>
  );
}
