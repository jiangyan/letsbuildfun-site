'use client'

import { useState } from 'react'
import { useTranslations } from 'next-intl'
import { Send, CheckCircle, AlertCircle } from 'lucide-react'
import { sendContactEmail } from '@/app/actions/contact'

export default function ContactForm() {
  const t = useTranslations('Contact')
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus('sending')
    setErrorMessage('')

    const form = e.currentTarget
    const formData = new FormData(form)

    const result = await sendContactEmail(formData)

    if (result.success) {
      setStatus('success')
      form.reset()
    } else {
      setStatus('error')
      setErrorMessage(result.error || 'Something went wrong')
    }
  }

  if (status === 'success') {
    return (
      <div className="text-center py-12">
        <CheckCircle className="h-16 w-16 text-[var(--theme-accent)] mx-auto mb-4" />
        <h3 className="text-xl font-semibold text-[var(--theme-primary-dark)] mb-2">{t('form.successTitle')}</h3>
        <p className="text-gray-600">{t('form.successMessage')}</p>
        <button
          onClick={() => setStatus('idle')}
          className="mt-6 px-6 py-2 rounded-full text-sm font-medium text-[var(--theme-accent)] border border-[var(--theme-accent)] hover:bg-[var(--theme-accent)]/10 transition-colors"
        >
          {t('form.sendAnother')}
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1.5">
            {t('form.name')} <span className="text-red-400">*</span>
          </label>
          <input
            type="text"
            id="name"
            name="name"
            required
            className="w-full px-4 py-2.5 rounded-lg border border-gray-300 text-gray-900 text-sm
                       focus:ring-2 focus:ring-[var(--theme-accent)]/50 focus:border-[var(--theme-accent)] outline-none transition-colors"
            placeholder={t('form.namePlaceholder')}
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1.5">
            {t('form.email')} <span className="text-red-400">*</span>
          </label>
          <input
            type="email"
            id="email"
            name="email"
            required
            className="w-full px-4 py-2.5 rounded-lg border border-gray-300 text-gray-900 text-sm
                       focus:ring-2 focus:ring-[var(--theme-accent)]/50 focus:border-[var(--theme-accent)] outline-none transition-colors"
            placeholder={t('form.emailPlaceholder')}
          />
        </div>
      </div>

      <div>
        <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1.5">
          {t('form.subject')} <span className="text-red-400">*</span>
        </label>
        <input
          type="text"
          id="subject"
          name="subject"
          required
          className="w-full px-4 py-2.5 rounded-lg border border-gray-300 text-gray-900 text-sm
                     focus:ring-2 focus:ring-[var(--theme-accent)]/50 focus:border-[var(--theme-accent)] outline-none transition-colors"
          placeholder={t('form.subjectPlaceholder')}
        />
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1.5">
          {t('form.message')} <span className="text-red-400">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className="w-full px-4 py-2.5 rounded-lg border border-gray-300 text-gray-900 text-sm
                     focus:ring-2 focus:ring-[var(--theme-accent)]/50 focus:border-[var(--theme-accent)] outline-none transition-colors resize-none"
          placeholder={t('form.messagePlaceholder')}
        />
      </div>

      {status === 'error' && (
        <div className="flex items-center gap-2 p-3 rounded-lg bg-red-50 border border-red-200">
          <AlertCircle className="h-5 w-5 text-red-500 flex-shrink-0" />
          <p className="text-sm text-red-600">{errorMessage || t('form.errorMessage')}</p>
        </div>
      )}

      <button
        type="submit"
        disabled={status === 'sending'}
        className="inline-flex items-center gap-2 px-6 py-3 rounded-full
                   bg-[var(--theme-accent-hover)] text-white font-semibold text-sm
                   hover:scale-[1.02] transition-all duration-300
                   disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100"
      >
        {status === 'sending' ? (
          <>
            <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            {t('form.sending')}
          </>
        ) : (
          <>
            <Send className="h-4 w-4" />
            {t('form.submit')}
          </>
        )}
      </button>
    </form>
  )
}
