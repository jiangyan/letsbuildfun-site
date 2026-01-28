import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import FounderFlipCard from '@/components/FounderFlipCard'
import { Heart, Code, Rocket } from 'lucide-react'

type Props = {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'About' })

  return {
    title: t('meta.title'),
    description: t('meta.description'),
  }
}

export default function About() {
  const t = useTranslations('About')
  const values = t.raw('values') as { icon: string; title: string; description: string }[]
  const card = t.raw('card') as {
    name: string
    role: string
    company: string
    location: string
    passions: string[]
    stack: string[]
    status: string
    motto: string
  }
  const story = t.raw('story') as {
    title: string
    p1: string
    p2: string
    p3: string
  }

  const iconMap: Record<string, typeof Heart> = {
    heart: Heart,
    code: Code,
    rocket: Rocket,
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        {/* Hero with flip card */}
        <section className="relative bg-gradient-to-b from-[#1a2e38] via-[#1F3440] to-[#1a2e38] text-white py-16 md:py-24 overflow-hidden">
          {/* Background glow */}
          <div className="absolute top-0 left-1/3 w-96 h-96 bg-[#25BDB0]/8 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-[#25BDB0]/5 rounded-full blur-3xl" />

          <div className="container relative mx-auto px-6 max-w-5xl">
            <div className="flex flex-col lg:flex-row items-center gap-12">
              {/* Left — intro text */}
              <div className="lg:w-2/5 text-center lg:text-left flex flex-col items-center lg:items-start">
                <div className="mb-6">
                  <div className="relative w-28 h-28 md:w-36 md:h-36 rounded-full ring-2 ring-[#25BDB0]/40 ring-offset-2 ring-offset-[#1F3440] overflow-hidden">
                    <Image
                      src="/profile.png"
                      alt="Jiang Yan"
                      fill
                      className="object-cover"
                      style={{ transform: 'translate(-41.5%, 55.0%) scale(2.70)' }}
                      sizes="800px"
                    />
                  </div>
                </div>
                <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-4 tracking-tight">{t('title')}</h1>
                <p className="text-lg text-gray-300 mb-6">{t('subtitle')}</p>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#25BDB0]/10 border border-[#25BDB0]/20">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#25BDB0] opacity-75" />
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#25BDB0]" />
                  </span>
                  <span className="text-sm text-[#25BDB0] font-medium">{t('statusBadge')}</span>
                </div>
              </div>

              {/* Right — Flip card */}
              <FounderFlipCard card={card} story={story} />
            </div>
          </div>
        </section>

        {/* Section divider */}
        <div className="relative bg-[#1a2e38]">
          <div className="container mx-auto px-6 max-w-4xl">
            <div className="relative flex items-center justify-center py-1">
              <div className="flex-1 h-px bg-gradient-to-r from-transparent via-[#25BDB0]/20 to-transparent" />
              <div className="mx-4 flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-[#25BDB0]/40" />
                <div className="w-2 h-2 rounded-full bg-[#25BDB0]/60 shadow-[0_0_8px_rgba(37,189,176,0.4)]" />
                <div className="w-1.5 h-1.5 rounded-full bg-[#25BDB0]/40" />
              </div>
              <div className="flex-1 h-px bg-gradient-to-l from-transparent via-[#25BDB0]/20 to-transparent" />
            </div>
          </div>
        </div>

        {/* Values section - Dark theme with glass cards */}
        <section className="relative bg-gradient-to-b from-[#1a2e38] via-[#162530] to-[#1F3440] py-20 overflow-hidden">
          {/* Background decorations */}
          <div className="absolute top-1/2 left-0 w-72 h-72 bg-[#25BDB0]/5 rounded-full blur-3xl -translate-y-1/2" />
          <div className="absolute top-1/3 right-0 w-96 h-96 bg-[#25BDB0]/3 rounded-full blur-3xl" />

          <div className="container relative mx-auto px-6 max-w-4xl">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-4 text-white tracking-tight">{t('valuesTitle')}</h2>
            <p className="text-gray-400 text-center mb-12 max-w-xl mx-auto">Building with purpose, shipping with passion</p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {values.map((value) => {
                const Icon = iconMap[value.icon] || Heart
                return (
                  <div
                    key={value.title}
                    className="group relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 text-center hover:bg-white/10 hover:border-[#25BDB0]/30 transition-all duration-300 hover:-translate-y-1"
                  >
                    {/* Glow effect on hover */}
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-[#25BDB0]/0 to-[#25BDB0]/0 group-hover:from-[#25BDB0]/5 group-hover:to-transparent transition-all duration-300" />

                    <div className="relative">
                      <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-[#25BDB0]/20 to-[#25BDB0]/5 border border-[#25BDB0]/20 mb-5 group-hover:scale-110 group-hover:border-[#25BDB0]/40 transition-all duration-300">
                        <Icon className="h-7 w-7 text-[#25BDB0]" />
                      </div>
                      <h3 className="font-display text-lg font-semibold text-white mb-3 tracking-tight">{value.title}</h3>
                      <p className="text-gray-400 text-sm leading-relaxed">{value.description}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Section divider */}
        <div className="relative bg-[#1F3440]">
          <div className="container mx-auto px-6 max-w-4xl">
            <div className="relative flex items-center justify-center py-1">
              <div className="flex-1 h-px bg-gradient-to-r from-transparent via-[#25BDB0]/20 to-transparent" />
              <div className="mx-4 flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-[#25BDB0]/40" />
                <div className="w-2 h-2 rounded-full bg-[#25BDB0]/60 shadow-[0_0_8px_rgba(37,189,176,0.4)]" />
                <div className="w-1.5 h-1.5 rounded-full bg-[#25BDB0]/40" />
              </div>
              <div className="flex-1 h-px bg-gradient-to-l from-transparent via-[#25BDB0]/20 to-transparent" />
            </div>
          </div>
        </div>

        {/* Company info - Dark theme */}
        <section className="relative bg-[#1F3440] py-16 overflow-hidden">
          {/* Subtle background accent */}
          <div className="absolute top-0 right-1/4 w-64 h-64 bg-[#25BDB0]/5 rounded-full blur-3xl" />

          <div className="container relative mx-auto px-6 max-w-3xl">
            <h2 className="font-display text-2xl font-bold mb-8 text-white text-center tracking-tight">{t('company.title')}</h2>
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
                <div>
                  <p className="text-gray-400 mb-1">{t('company.nameLabel')}</p>
                  <p className="text-white font-medium">Lets Build Fun, Inc.</p>
                </div>
                <div>
                  <p className="text-gray-400 mb-1">{t('company.typeLabel')}</p>
                  <p className="text-white font-medium">{t('company.type')}</p>
                </div>
                <div>
                  <p className="text-gray-400 mb-1">{t('company.locationLabel')}</p>
                  <p className="text-white font-medium">Dover, Delaware, USA</p>
                </div>
                <div>
                  <p className="text-gray-400 mb-1">{t('company.focusLabel')}</p>
                  <p className="text-white font-medium">{t('company.focus')}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Footer divider */}
        <div className="relative bg-[#1F3440]">
          <div className="container mx-auto px-6 max-w-4xl">
            <div className="relative flex items-center justify-center py-1">
              <div className="flex-1 h-px bg-gradient-to-r from-transparent via-[#25BDB0]/20 to-transparent" />
              <div className="mx-4 flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-[#25BDB0]/40" />
                <div className="w-2 h-2 rounded-full bg-[#25BDB0]/60 shadow-[0_0_8px_rgba(37,189,176,0.4)]" />
                <div className="w-1.5 h-1.5 rounded-full bg-[#25BDB0]/40" />
              </div>
              <div className="flex-1 h-px bg-gradient-to-l from-transparent via-[#25BDB0]/20 to-transparent" />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
