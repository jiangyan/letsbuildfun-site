import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { useTranslations } from 'next-intl'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import ContactForm from '@/components/ContactForm'
import { Mail, MapPin, Phone } from 'lucide-react'

type Props = {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'Contact' })

  return {
    title: t('meta.title'),
    description: t('meta.description'),
  }
}

export default function Contact() {
  const t = useTranslations('Contact')

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        {/* Hero */}
        <section className="bg-gradient-to-br from-[#1F3440] via-[#234550] to-[#2C6566] text-white py-20">
          <div className="container mx-auto px-6 max-w-4xl text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">{t('title')}</h1>
            <p className="text-xl text-gray-300">{t('subtitle')}</p>
          </div>
        </section>

        {/* Content */}
        <section className="bg-white py-16">
          <div className="container mx-auto px-6 max-w-5xl">
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
              {/* Contact info */}
              <div className="lg:col-span-2">
                <h2 className="text-2xl font-bold text-[#1F3440] mb-6">{t('info.title')}</h2>
                <p className="text-gray-600 mb-8">{t('info.description')}</p>

                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-[#25BDB0]/10 flex items-center justify-center">
                      <Mail className="h-5 w-5 text-[#25BDB0]" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">{t('info.emailLabel')}</p>
                      <a href="mailto:jiangyan@letsbuild.fun" className="text-[#1F3440] font-medium hover:text-[#25BDB0] transition-colors">
                        jiangyan@letsbuild.fun
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-[#25BDB0]/10 flex items-center justify-center">
                      <Phone className="h-5 w-5 text-[#25BDB0]" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">{t('info.phoneLabel')}</p>
                      <p className="text-[#1F3440] font-medium">(404) 533-5559</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-[#25BDB0]/10 flex items-center justify-center">
                      <MapPin className="h-5 w-5 text-[#25BDB0]" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">{t('info.addressLabel')}</p>
                      <p className="text-[#1F3440] font-medium">
                        1111B S Governors Ave STE 25259<br />
                        Dover, DE 19904
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Contact form */}
              <div className="lg:col-span-3">
                <div className="bg-gray-50 rounded-2xl p-8">
                  <h2 className="text-2xl font-bold text-[#1F3440] mb-6">{t('form.title')}</h2>
                  <ContactForm />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
