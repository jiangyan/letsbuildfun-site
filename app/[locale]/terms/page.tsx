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
  const t = await getTranslations({ locale, namespace: 'TermsOfService' })

  return {
    title: t('meta.title'),
    description: t('meta.description'),
  }
}

export default function TermsOfService() {
  const t = useTranslations('TermsOfService')
  const registrationItems = t.raw('sections.registration.items') as string[]
  const acceptableItems = t.raw('sections.acceptableUse.items') as string[]

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow bg-white py-16">
        <div className="container mx-auto px-6 max-w-4xl">
          <h1 className="text-4xl font-bold mb-2">{t('title')}</h1>
          <p className="text-gray-500 mb-8">{t('lastUpdated')}</p>

          <div className="prose prose-lg max-w-none">
            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">{t('sections.acceptance.title')}</h2>
              <p className="text-gray-700 mb-4">
                {t('sections.acceptance.body')}
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">{t('sections.description.title')}</h2>
              <p className="text-gray-700 mb-4">
                {t('sections.description.body')}
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">{t('sections.registration.title')}</h2>
              <p className="text-gray-700 mb-4">
                {t('sections.registration.intro')}
              </p>
              <ul className="list-disc pl-6 text-gray-700 mb-4">
                {registrationItems.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">{t('sections.subscription.title')}</h2>
              <p className="text-gray-700 mb-4">
                <strong>{t('sections.subscription.billingLabel')}</strong> {t('sections.subscription.billingText')}
              </p>
              <p className="text-gray-700 mb-4">
                <strong>{t('sections.subscription.autoRenewalLabel')}</strong> {t('sections.subscription.autoRenewalText')}
              </p>
              <p className="text-gray-700 mb-4">
                <strong>{t('sections.subscription.refundsLabel')}</strong> {t('sections.subscription.refundsText')}
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">{t('sections.acceptableUse.title')}</h2>
              <p className="text-gray-700 mb-4">{t('sections.acceptableUse.intro')}</p>
              <ul className="list-disc pl-6 text-gray-700 mb-4">
                {acceptableItems.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">{t('sections.intellectualProperty.title')}</h2>
              <p className="text-gray-700 mb-4">
                {t('sections.intellectualProperty.body')}
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">{t('sections.disclaimer.title')}</h2>
              <p className="text-gray-700 mb-4">
                {t('sections.disclaimer.body1')}
              </p>
              <p className="text-gray-700 mb-4">
                {t('sections.disclaimer.body2')}
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">{t('sections.limitation.title')}</h2>
              <p className="text-gray-700 mb-4">
                {t('sections.limitation.body1')}
              </p>
              <p className="text-gray-700 mb-4">
                {t('sections.limitation.body2')}
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">{t('sections.indemnification.title')}</h2>
              <p className="text-gray-700 mb-4">
                {t('sections.indemnification.body')}
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">{t('sections.termination.title')}</h2>
              <p className="text-gray-700 mb-4">
                {t('sections.termination.body')}
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">{t('sections.dispute.title')}</h2>
              <p className="text-gray-700 mb-4">
                <strong>{t('sections.dispute.governingLabel')}</strong> {t('sections.dispute.governingText')}
              </p>
              <p className="text-gray-700 mb-4">
                <strong>{t('sections.dispute.arbitrationLabel')}</strong> {t('sections.dispute.arbitrationText')}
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
              <p className="text-gray-700">
                {t('sections.contact.intro')}
              </p>
              <p className="text-gray-700 mt-4">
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
