'use client'

import {
  FileSearch,
  Scale,
  Receipt,
  Radar,
  ClipboardCheck,
  MessageSquareText,
  BarChart3,
  Play,
  HelpCircle,
  Sparkles,
  ArrowRight,
  Zap,
} from 'lucide-react'
import { useTranslations } from 'next-intl'
import Image from 'next/image'

const DOCUEXTRACT_URL = "https://docuextract.howtobuild.app/"

const productKeys = [
  { key: 'contractLens', icon: Scale },
  { key: 'invoicePilot', icon: Receipt },
  { key: 'resumeRadar', icon: Radar },
  { key: 'formFiller', icon: ClipboardCheck },
  { key: 'miniRag', icon: MessageSquareText },
  { key: 'reviewMiner', icon: BarChart3 },
  { key: 'browserTask', icon: Play },
  { key: 'explainMess', icon: HelpCircle },
] as const

const productTitles: Record<string, string> = {
  contractLens: 'ContractLens',
  invoicePilot: 'InvoicePilot',
  resumeRadar: 'ResumeRadar',
  formFiller: 'FormFiller',
  miniRag: 'MiniRAG-in-a-Box',
  reviewMiner: 'Review & Feedback Miner',
  browserTask: 'Browser Task Runner',
  explainMess: 'Explain This Mess',
}

export default function Features() {
  const t = useTranslations('Features')

  return (
    <section
      id="features"
      className="relative py-24 bg-gradient-to-b from-[var(--theme-features-from)] via-[var(--theme-features-via)] to-[var(--theme-features-to)] overflow-hidden"
    >
      {/* Subtle grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)`,
          backgroundSize: '50px 50px',
        }}
      />

      {/* Accent glow effects */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[var(--theme-accent)]/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[var(--theme-accent)]/5 rounded-full blur-3xl" />
      <div className="absolute top-1/2 right-0 w-64 h-64 bg-[var(--theme-secondary)]/5 rounded-full blur-3xl" />

      <div className="container relative mx-auto px-4">
        {/* Section heading */}
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[var(--theme-accent)]/10 border border-[var(--theme-accent)]/20 mb-6">
            <Sparkles className="h-4 w-4 text-[var(--theme-accent)]" />
            <span className="text-sm font-medium text-[var(--theme-accent)]">{t('badge')}</span>
          </div>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 tracking-tight">
            {t('title')}
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            {t('subtitle')}
          </p>
        </div>

        {/* ── Flagship: DocuExtract ── */}
        <div className="mb-12 animate-fade-in-up">
          <div
            className="group relative rounded-3xl border border-[var(--theme-accent)]/30 bg-gradient-to-br from-[var(--theme-accent)]/[0.08] to-transparent
                        backdrop-blur-sm overflow-hidden transition-all duration-500
                        hover:border-[var(--theme-accent)]/50 hover:shadow-xl hover:shadow-[var(--theme-accent)]/10"
          >
            {/* inner glow */}
            <div className="absolute -top-24 -right-24 w-72 h-72 bg-[var(--theme-accent)]/10 rounded-full blur-3xl pointer-events-none" />

            <div className="relative flex flex-col lg:flex-row gap-6 p-8 lg:p-10">
              {/* Left — info */}
              <div className="lg:w-[28%] flex flex-col justify-center flex-shrink-0">
                <div className="flex flex-wrap items-center gap-3 mb-5">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-br from-[var(--theme-accent)]/30 to-[var(--theme-accent)]/10 border border-[var(--theme-accent)]/30">
                    <FileSearch className="h-6 w-6 text-[var(--theme-accent)]" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl lg:text-2xl font-bold text-white tracking-tight">DocuExtract</h3>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-[var(--theme-accent)]/20 text-[var(--theme-accent)] border border-[var(--theme-accent)]/30">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--theme-accent)] opacity-75" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--theme-accent)]" />
                    </span>
                    {t('live')}
                  </span>
                </div>

                <p className="text-[rgba(var(--theme-accent-rgb),0.8)] text-sm font-medium mb-2">{t('flagship.tagline')}</p>
                <p className="text-gray-300 text-sm leading-relaxed mb-5">{t('flagship.description')}</p>

                <a
                  href={DOCUEXTRACT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/btn inline-flex items-center gap-2 text-[var(--theme-accent)] font-semibold text-sm hover:gap-3 transition-all duration-300"
                >
                  {t('tryDocuExtract')}
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
                </a>
              </div>

              {/* Center — screenshot showcase */}
              <div className="lg:w-[46%] flex items-center justify-center py-4">
                <div
                  className="relative w-full max-w-[480px]"
                  style={{ perspective: '1200px' }}
                >
                  {/* Back layer — landing page */}
                  <div
                    className="relative z-10 animate-[hero-float_6s_ease-in-out_infinite]"
                    style={{ transformStyle: 'preserve-3d', transform: 'rotateY(-4deg) rotateX(3deg)' }}
                  >
                    <Image
                      src="/docuextract-landingpage.png"
                      alt="DocuExtract landing page"
                      width={800}
                      height={500}
                      className="rounded-lg shadow-[0_16px_50px_rgba(0,0,0,0.4)] border border-white/10"
                      style={{ width: '100%', height: 'auto' }}
                    />
                  </div>

                  {/* Front layer — extraction interface */}
                  <div
                    className="absolute -bottom-4 -right-3 z-20 w-[68%] animate-[hero-float_6s_ease-in-out_infinite_0.5s]"
                    style={{ transformStyle: 'preserve-3d', transform: 'rotateY(-3deg) rotateX(2deg)' }}
                  >
                    <Image
                      src="/docuextract-template-extractionpage.png"
                      alt="DocuExtract extraction interface"
                      width={800}
                      height={450}
                      className="rounded-lg shadow-[0_20px_60px_rgba(0,0,0,0.5)] border border-white/10"
                      style={{ width: '100%', height: 'auto' }}
                    />
                  </div>
                </div>
              </div>

              {/* Right — highlights */}
              <div className="lg:w-[26%] flex items-center flex-shrink-0">
                <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
                  {[0, 1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className="flex items-start gap-2.5 p-3 rounded-xl bg-white/[0.04] border border-white/[0.06]"
                    >
                      <Zap className="h-4 w-4 text-[var(--theme-secondary)] flex-shrink-0 mt-0.5" />
                      <span className="text-xs text-gray-200 leading-relaxed">{t(`flagship.highlights.${i}`)}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── Product grid ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {productKeys.map((product, index) => {
            const Icon = product.icon
            return (
              <div
                key={product.key}
                className={`group relative bg-white/[0.03] backdrop-blur-sm border border-white/10 rounded-2xl p-6
                           hover:bg-white/[0.06] hover:border-[var(--theme-accent)]/30 transition-all duration-300
                           hover:shadow-lg hover:shadow-[var(--theme-accent)]/10 hover:-translate-y-1
                           flex flex-col animate-fade-in-up stagger-${index + 1}`}
              >
                {/* Status badge */}
                <div className="absolute top-4 right-4">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-white/[0.06] text-gray-400 border border-white/[0.08]">
                    {t('comingSoon')}
                  </span>
                </div>

                {/* Icon */}
                <div className="mb-5 inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-[var(--theme-accent)]/20 to-[var(--theme-accent)]/5 border border-[var(--theme-accent)]/20 group-hover:border-[var(--theme-accent)]/40 transition-all duration-300">
                  <Icon className="h-6 w-6 text-[var(--theme-accent)]" />
                </div>

                {/* Content */}
                <h3 className="font-display text-lg font-semibold text-white mb-1 group-hover:text-[var(--theme-accent)] transition-colors tracking-tight">
                  {productTitles[product.key]}
                </h3>
                <p className="text-[rgba(var(--theme-accent-rgb),0.6)] text-xs font-medium mb-3">{t(`products.${product.key}.tagline`)}</p>
                <p className="text-gray-400 text-sm leading-relaxed flex-grow">
                  {t(`products.${product.key}.description`)}
                </p>
              </div>
            )
          })}
        </div>

        {/* Bottom CTA hint */}
        <div className="mt-16 text-center">
          <p className="text-gray-500 text-sm">
            {t('bottomHint')}
          </p>
        </div>
      </div>
    </section>
  )
}
