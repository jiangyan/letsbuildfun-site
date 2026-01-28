'use client'

import { Button } from "@/components/ui/button"
import { useTranslations } from 'next-intl'

const DOCUEXTRACT_URL = "https://docuextract.howtobuild.app/"

export default function CTA() {
  const t = useTranslations('CTA')

  return (
    <section className="bg-[#2C6566] text-white py-20">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold mb-4">{t('title')}</h2>
        <p className="text-xl mb-8 max-w-2xl mx-auto">
          {t('subtitle')}
        </p>
        <a href={DOCUEXTRACT_URL} target="_blank" rel="noopener noreferrer">
          <Button className="bg-[#EDBF43] text-[#1F3440] hover:bg-[#EDBF43]/90" size="lg">
            {t('button')}
          </Button>
        </a>
      </div>
    </section>
  )
}
