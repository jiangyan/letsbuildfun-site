import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { useTranslations } from 'next-intl'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

type Props = {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'PrivacyPolicy' })

  return {
    title: t('meta.title'),
    description: t('meta.description'),
  }
}

export default function PrivacyPolicy() {
  const t = useTranslations('PrivacyPolicy')
  const personalItems = t.raw('sections.information.personalItems') as string[]
  const autoItems = t.raw('sections.information.autoItems') as string[]
  const useItems = t.raw('sections.use.items') as string[]
  const sharingItems = t.raw('sections.sharing.items') as string[]
  const rightsItems = t.raw('sections.rights.items') as string[]

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow bg-white py-16">
        <div className="container mx-auto px-6 max-w-4xl">
          <h1 className="text-4xl font-bold mb-2">{t('title')}</h1>
          <p className="text-gray-500 mb-8">{t('lastUpdated')}</p>

          <div className="prose prose-lg max-w-none">
            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">{t('sections.introduction.title')}</h2>
              <p className="text-gray-700 mb-4">
                {t('sections.introduction.body')}
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">{t('sections.information.title')}</h2>
              <h3 className="text-xl font-medium mb-2">{t('sections.information.personalTitle')}</h3>
              <ul className="list-disc pl-6 text-gray-700 mb-4">
                {personalItems.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <h3 className="text-xl font-medium mb-2">{t('sections.information.autoTitle')}</h3>
              <ul className="list-disc pl-6 text-gray-700 mb-4">
                {autoItems.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">{t('sections.use.title')}</h2>
              <ul className="list-disc pl-6 text-gray-700 mb-4">
                {useItems.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">{t('sections.sharing.title')}</h2>
              <p className="text-gray-700 mb-4">
                {t('sections.sharing.intro')}
              </p>
              <ul className="list-disc pl-6 text-gray-700 mb-4">
                {sharingItems.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">{t('sections.retention.title')}</h2>
              <p className="text-gray-700 mb-4">
                {t('sections.retention.body')}
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">{t('sections.rights.title')}</h2>
              <p className="text-gray-700 mb-4">{t('sections.rights.intro')}</p>
              <ul className="list-disc pl-6 text-gray-700 mb-4">
                {rightsItems.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className="text-gray-700 mb-4">
                <strong>{t('sections.rights.californiaLabel')}</strong> {t('sections.rights.californiaText')}
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">{t('sections.security.title')}</h2>
              <p className="text-gray-700 mb-4">
                {t('sections.security.body')}
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">{t('sections.children.title')}</h2>
              <p className="text-gray-700 mb-4">
                {t('sections.children.body')}
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">{t('sections.changes.title')}</h2>
              <p className="text-gray-700 mb-4">
                {t('sections.changes.body')}
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">{t('sections.contact.title')}</h2>
              <p className="text-gray-700 mb-4">
                {t('sections.contact.intro')}
              </p>
              <p className="text-gray-700">
                <strong>{t('sections.contact.company')}</strong><br />
                {t('sections.contact.email')}<br />
                {t('sections.contact.address')}
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
