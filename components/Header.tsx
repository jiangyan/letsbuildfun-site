'use client'

import Image from 'next/image'
import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import LanguageSwitcher from './LanguageSwitcher'

export default function Header() {
  const t = useTranslations('Header')

  return (
    <header className="bg-[#1F3440] text-white py-4">
      <div className="container mx-auto px-6">
        <nav className="flex justify-between items-center">
          <Link href="/" className="flex items-center space-x-2 hover:opacity-90 transition-opacity">
            <Image src="/logo.svg" alt="Lets Build Fun" width={36} height={36} />
            <span className="text-xl font-bold">Lets Build Fun</span>
          </Link>
          <div className="flex items-center space-x-6">
            <ul className="flex space-x-6">
              <li><Link href="/#features" className="text-gray-300 hover:text-[#25BDB0]">{t('products')}</Link></li>
              <li><Link href="/about" className="text-gray-300 hover:text-[#25BDB0]">{t('about')}</Link></li>
              <li><Link href="/contact" className="text-gray-300 hover:text-[#25BDB0]">{t('contact')}</Link></li>
            </ul>
            <LanguageSwitcher />
          </div>
        </nav>
      </div>
    </header>
  )
}
