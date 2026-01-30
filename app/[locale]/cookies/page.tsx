import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { useTranslations } from 'next-intl'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

type Props = {
  params: Promise<{ locale: string }>
}

type CookieRow = {
  cookie: string
  purpose: string
  duration: string
}

type ThirdPartyItem = {
  label: string
  text: string
}

const browserLinks = [
  { key: 'chrome', href: 'https://support.google.com/chrome/answer/95647' },
  { key: 'firefox', href: 'https://support.mozilla.org/en-US/kb/cookies-information-websites-store-on-your-computer' },
  { key: 'safari', href: 'https://support.apple.com/guide/safari/manage-cookies-and-website-data-sfri11471/mac' },
  { key: 'edge', href: 'https://support.microsoft.com/en-us/microsoft-edge/delete-cookies-in-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09' },
]

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'CookiePolicy' })

  return {
    title: t('meta.title'),
    description: t('meta.description'),
  }
}

export default function CookiePolicy() {
  const t = useTranslations('CookiePolicy')
  const essentialRows = t.raw('sections.use.essential.rows') as CookieRow[]
  const analyticsRows = t.raw('sections.use.analytics.rows') as CookieRow[]
  const functionalRows = t.raw('sections.use.functional.rows') as CookieRow[]
  const thirdPartyItems = t.raw('sections.thirdParty.items') as ThirdPartyItem[]
  const optOutText = t.rich('sections.managing.optOutText', {
    link: (chunks) => (
      <a
        href="https://tools.google.com/dlpage/gaoptout"
        className="text-[var(--theme-accent)] hover:underline"
        target="_blank"
        rel="noopener noreferrer"
      >
        {chunks}
      </a>
    ),
  })

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow bg-white py-16">
        <div className="container mx-auto px-6 max-w-4xl">
          <h1 className="text-4xl font-bold mb-2">{t('title')}</h1>
          <p className="text-gray-500 mb-8">{t('lastUpdated')}</p>

          <div className="prose prose-lg max-w-none">
            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">{t('sections.what.title')}</h2>
              <p className="text-gray-700 mb-4">
                {t('sections.what.body')}
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">{t('sections.use.title')}</h2>
              <p className="text-gray-700 mb-4">
                {t('sections.use.intro')}
              </p>

              <h3 className="text-xl font-medium mb-2 mt-6">{t('sections.use.essential.title')}</h3>
              <p className="text-gray-700 mb-4">
                {t('sections.use.essential.body')}
              </p>
              <table className="w-full border-collapse mb-6">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="border p-2 text-left">{t('sections.use.tableHeaders.cookie')}</th>
                    <th className="border p-2 text-left">{t('sections.use.tableHeaders.purpose')}</th>
                    <th className="border p-2 text-left">{t('sections.use.tableHeaders.duration')}</th>
                  </tr>
                </thead>
                <tbody>
                  {essentialRows.map((row) => (
                    <tr key={`${row.cookie}-${row.purpose}`}>
                      <td className="border p-2">{row.cookie}</td>
                      <td className="border p-2">{row.purpose}</td>
                      <td className="border p-2">{row.duration}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <h3 className="text-xl font-medium mb-2 mt-6">{t('sections.use.analytics.title')}</h3>
              <p className="text-gray-700 mb-4">
                {t('sections.use.analytics.body')}
              </p>
              <table className="w-full border-collapse mb-6">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="border p-2 text-left">{t('sections.use.tableHeaders.cookie')}</th>
                    <th className="border p-2 text-left">{t('sections.use.tableHeaders.purpose')}</th>
                    <th className="border p-2 text-left">{t('sections.use.tableHeaders.duration')}</th>
                  </tr>
                </thead>
                <tbody>
                  {analyticsRows.map((row) => (
                    <tr key={`${row.cookie}-${row.purpose}`}>
                      <td className="border p-2">{row.cookie}</td>
                      <td className="border p-2">{row.purpose}</td>
                      <td className="border p-2">{row.duration}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <h3 className="text-xl font-medium mb-2 mt-6">{t('sections.use.functional.title')}</h3>
              <p className="text-gray-700 mb-4">
                {t('sections.use.functional.body')}
              </p>
              <table className="w-full border-collapse mb-6">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="border p-2 text-left">{t('sections.use.tableHeaders.cookie')}</th>
                    <th className="border p-2 text-left">{t('sections.use.tableHeaders.purpose')}</th>
                    <th className="border p-2 text-left">{t('sections.use.tableHeaders.duration')}</th>
                  </tr>
                </thead>
                <tbody>
                  {functionalRows.map((row) => (
                    <tr key={`${row.cookie}-${row.purpose}`}>
                      <td className="border p-2">{row.cookie}</td>
                      <td className="border p-2">{row.purpose}</td>
                      <td className="border p-2">{row.duration}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">{t('sections.thirdParty.title')}</h2>
              <p className="text-gray-700 mb-4">
                {t('sections.thirdParty.intro')}
              </p>
              <ul className="list-disc pl-6 text-gray-700 mb-4">
                {thirdPartyItems.map((item) => (
                  <li key={item.label}>
                    <strong>{item.label}</strong> - {item.text}
                  </li>
                ))}
              </ul>
              <p className="text-gray-700 mb-4">
                {t('sections.thirdParty.outro')}
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">{t('sections.managing.title')}</h2>
              <p className="text-gray-700 mb-4">
                {t('sections.managing.intro')}
              </p>
              <h3 className="text-xl font-medium mb-2 mt-4">{t('sections.managing.browserTitle')}</h3>
              <p className="text-gray-700 mb-4">
                {t('sections.managing.browserBody')}
              </p>
              <ul className="list-disc pl-6 text-gray-700 mb-4">
                {browserLinks.map((link) => (
                  <li key={link.key}>
                    <a
                      href={link.href}
                      className="text-[var(--theme-accent)] hover:underline"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {t(`sections.managing.browserLinks.${link.key}`)}
                    </a>
                  </li>
                ))}
              </ul>
              <h3 className="text-xl font-medium mb-2 mt-4">{t('sections.managing.optOutTitle')}</h3>
              <p className="text-gray-700 mb-4">
                {optOutText}
              </p>
              <p className="text-gray-700 mb-4">
                <strong>{t('sections.managing.noteLabel')}</strong> {t('sections.managing.noteText')}
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">{t('sections.updates.title')}</h2>
              <p className="text-gray-700 mb-4">
                {t('sections.updates.body')}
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
