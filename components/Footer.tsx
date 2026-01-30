'use client'

import { Link } from '@/i18n/navigation'
import { useTranslations } from 'next-intl'
import Logo from './Logo'

const DOCUEXTRACT_URL = "https://docuextract.howtobuild.app/"

export default function Footer() {
  const t = useTranslations('Footer')
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-[var(--theme-primary-dark)] text-white py-12">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Logo className="w-8 h-8" />
              <span className="font-display text-lg font-bold tracking-tight">Lets Build Fun</span>
            </div>
            <p className="text-gray-300 text-sm">
              {t('tagline')}
            </p>
          </div>
          <div>
            <h3 className="font-display text-lg font-semibold mb-4 tracking-tight">{t('products')}</h3>
            <ul className="space-y-2 text-sm">
              <li><a href={DOCUEXTRACT_URL} target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-[var(--theme-accent)]">DocuExtract</a></li>
              <li><Link href="/#features" className="text-gray-300 hover:text-[var(--theme-accent)]">ContractLens</Link></li>
              <li><Link href="/#features" className="text-gray-300 hover:text-[var(--theme-accent)]">InvoicePilot</Link></li>
              <li><Link href="/#features" className="text-gray-300 hover:text-[var(--theme-accent)]">ResumeRadar</Link></li>
              <li><Link href="/#features" className="text-gray-300 hover:text-[var(--theme-accent)]">{t('moreProducts')}</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-display text-lg font-semibold mb-4 tracking-tight">{t('legal')}</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/privacy" className="text-gray-300 hover:text-[var(--theme-accent)]">{t('privacyPolicy')}</Link></li>
              <li><Link href="/terms" className="text-gray-300 hover:text-[var(--theme-accent)]">{t('termsOfService')}</Link></li>
              <li><Link href="/cookies" className="text-gray-300 hover:text-[var(--theme-accent)]">{t('cookiePolicy')}</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-display text-lg font-semibold mb-4 tracking-tight">{t('contact')}</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>(404) 533-5559</li>
              <li>legal@letsbuild.fun</li>
              <li>1111B S Governors Ave STE 25259</li>
              <li>Dover, DE 19904</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
            <p>&copy; {currentYear} Lets Build Fun, Inc. {t('allRightsReserved')}</p>
            <div className="flex space-x-4 mt-4 md:mt-0">
              <Link href="/privacy" className="hover:text-[var(--theme-accent)]">{t('privacy')}</Link>
              <Link href="/terms" className="hover:text-[var(--theme-accent)]">{t('terms')}</Link>
              <Link href="/cookies" className="hover:text-[var(--theme-accent)]">{t('cookies')}</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
