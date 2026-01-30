'use client'

import Image from "next/image"
import { useTranslations } from 'next-intl'
import { ArrowRight } from 'lucide-react'

const DOCUEXTRACT_URL = "https://docuextract.howtobuild.app/"

export default function Hero() {
  const t = useTranslations('Hero')

  return (
    <section className="bg-gradient-to-br from-[var(--theme-gradient-from)] via-[var(--theme-gradient-via)] to-[var(--theme-gradient-to)] text-white py-24">
      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center gap-12">
        <div className="md:w-1/2 mb-10 md:mb-0">
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight tracking-tight animate-fade-in-up">
            {t('title1')}<br className="hidden md:block" />
            <span className="text-gradient-hero">{t('title2')}</span>
          </h1>
          <p className="text-lg md:text-xl mb-8 text-gray-200 leading-relaxed animate-fade-in-up stagger-2">
            {t('subtitle')}
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <a
              href={DOCUEXTRACT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex items-center gap-2 px-6 py-3 rounded-full
                         bg-[var(--theme-accent-hover)]
                         text-white font-semibold text-base
                         transition-all duration-300
                         hover:scale-[1.03]
                         overflow-hidden
                         animate-[btn-glow-pulse_3s_ease-in-out_infinite]
                         hover:shadow-[0_0_35px_rgba(var(--theme-accent-rgb),0.5),0_0_70px_rgba(var(--theme-accent-rgb),0.3)]"
            >
              <span className="relative z-10 flex items-center gap-2.5">
                {t('tryDocuExtract')}
                <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
              </span>
              {/* Shimmer sweep on hover */}
              <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/25 to-transparent pointer-events-none" />
            </a>
            <a
              href="#features"
              className="inline-flex items-center px-6 py-3 rounded-full
                         text-base font-semibold text-white
                         border border-white/30
                         transition-all duration-300
                         hover:bg-white hover:text-[var(--theme-primary-dark)]"
            >
              {t('seeAllProducts')}
            </a>
          </div>
        </div>
        <div className="md:w-1/2 flex justify-center">
          <div className="relative w-full max-w-[600px]">
            <Image
              src="/hero.png"
              alt="AI-powered document extraction and workflow automation tools"
              width={800}
              height={450}
              className="rounded-2xl shadow-2xl"
              style={{ width: '100%', height: 'auto' }}
              priority
            />
          </div>
        </div>
      </div>
    </section>
  )
}
