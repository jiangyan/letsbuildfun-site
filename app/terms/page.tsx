import Header from '@/components/Header'
import Footer from '@/components/Footer'

export const metadata = {
  title: 'Terms of Service - Let\'s Build Fun, Inc.',
  description: 'Terms of Service for Let\'s Build Fun, Inc.',
}

export default function TermsOfService() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow bg-white py-16">
        <div className="container mx-auto px-6 max-w-4xl">
          <h1 className="text-4xl font-bold mb-2">Terms of Service</h1>
          <p className="text-gray-500 mb-8">Last updated: January 2025</p>

          <div className="prose prose-lg max-w-none">
            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">1. Acceptance of Terms</h2>
              <p className="text-gray-700 mb-4">
                By accessing or using the services provided by Lets Build Fun, Inc. (&quot;Company,&quot; &quot;we,&quot; &quot;us,&quot; or &quot;our&quot;), you agree to be bound by these Terms of Service (&quot;Terms&quot;). If you do not agree to these Terms, please do not use our services.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">2. Description of Services</h2>
              <p className="text-gray-700 mb-4">
                Lets Build Fun, Inc. provides AI-powered automotive diagnostic and repair solutions, including but not limited to diagnostic tools, parts lookup, labor time estimation, and repair recommendations (&quot;Services&quot;).
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">3. Account Registration</h2>
              <p className="text-gray-700 mb-4">
                To access certain features, you may need to create an account. You agree to:
              </p>
              <ul className="list-disc pl-6 text-gray-700 mb-4">
                <li>Provide accurate and complete information</li>
                <li>Maintain the security of your account credentials</li>
                <li>Notify us immediately of any unauthorized access</li>
                <li>Be responsible for all activities under your account</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">4. Subscription and Payment</h2>
              <p className="text-gray-700 mb-4">
                <strong>Billing:</strong> Subscription fees are billed in advance on a recurring basis (monthly or annually). You authorize us to charge your payment method for all applicable fees.
              </p>
              <p className="text-gray-700 mb-4">
                <strong>Auto-Renewal:</strong> Subscriptions automatically renew unless you cancel before the renewal date. You may cancel at any time through your account settings.
              </p>
              <p className="text-gray-700 mb-4">
                <strong>Refunds:</strong> Refunds are provided in accordance with our refund policy. Generally, fees are non-refundable except as required by law or as explicitly stated.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">5. Acceptable Use</h2>
              <p className="text-gray-700 mb-4">You agree not to:</p>
              <ul className="list-disc pl-6 text-gray-700 mb-4">
                <li>Use the Services for any unlawful purpose</li>
                <li>Attempt to gain unauthorized access to our systems</li>
                <li>Interfere with or disrupt the Services</li>
                <li>Reverse engineer or decompile any part of the Services</li>
                <li>Share account credentials with unauthorized parties</li>
                <li>Use the Services to transmit malware or harmful content</li>
                <li>Resell or redistribute the Services without authorization</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">6. Intellectual Property</h2>
              <p className="text-gray-700 mb-4">
                All content, features, and functionality of our Services, including but not limited to software, text, graphics, logos, and trademarks, are owned by Lets Build Fun, Inc. and are protected by intellectual property laws. You may not copy, modify, distribute, or create derivative works without our express written consent.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">7. Disclaimer of Warranties</h2>
              <p className="text-gray-700 mb-4">
                THE SERVICES ARE PROVIDED &quot;AS IS&quot; AND &quot;AS AVAILABLE&quot; WITHOUT WARRANTIES OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT.
              </p>
              <p className="text-gray-700 mb-4">
                Our AI-powered diagnostic tools are intended to assist qualified technicians and should not replace professional judgment. We do not guarantee the accuracy or completeness of diagnostic results.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">8. Limitation of Liability</h2>
              <p className="text-gray-700 mb-4">
                TO THE MAXIMUM EXTENT PERMITTED BY LAW, Lets BUILD FUN, INC. SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, INCLUDING BUT NOT LIMITED TO LOSS OF PROFITS, DATA, OR USE, ARISING OUT OF OR RELATED TO YOUR USE OF THE SERVICES.
              </p>
              <p className="text-gray-700 mb-4">
                OUR TOTAL LIABILITY SHALL NOT EXCEED THE AMOUNT YOU PAID US IN THE TWELVE (12) MONTHS PRECEDING THE CLAIM.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">9. Indemnification</h2>
              <p className="text-gray-700 mb-4">
                You agree to indemnify and hold harmless Lets Build Fun, Inc. and its officers, directors, employees, and agents from any claims, damages, losses, or expenses arising from your use of the Services or violation of these Terms.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">10. Termination</h2>
              <p className="text-gray-700 mb-4">
                We may suspend or terminate your access to the Services at any time for any reason, including violation of these Terms. Upon termination, your right to use the Services will immediately cease. Provisions that by their nature should survive termination will survive.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">11. Dispute Resolution</h2>
              <p className="text-gray-700 mb-4">
                <strong>Governing Law:</strong> These Terms shall be governed by the laws of the State of Delaware, without regard to conflict of law principles.
              </p>
              <p className="text-gray-700 mb-4">
                <strong>Arbitration:</strong> Any dispute arising from these Terms or your use of the Services shall be resolved through binding arbitration in accordance with the rules of the American Arbitration Association. You agree to waive your right to a jury trial and to participate in class actions.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">12. Changes to Terms</h2>
              <p className="text-gray-700 mb-4">
                We reserve the right to modify these Terms at any time. We will provide notice of material changes by updating the &quot;Last updated&quot; date and, where appropriate, notifying you via email or through the Services. Continued use after changes constitutes acceptance.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">13. Contact Information</h2>
              <p className="text-gray-700">
                For questions about these Terms, please contact us at:
              </p>
              <p className="text-gray-700 mt-4">
                <strong>Lets Build Fun, Inc.</strong><br />
                Email: legal@letsbuild.fun<br />
                Address: 1111B S Governors Ave STE 25259, Dover, DE 19904
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
