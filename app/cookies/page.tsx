import Header from '@/components/Header'
import Footer from '@/components/Footer'

export const metadata = {
  title: 'Cookie Policy - Let\'s Build Fun, Inc.',
  description: 'Cookie Policy for Let\'s Build Fun, Inc.',
}

export default function CookiePolicy() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow bg-white py-16">
        <div className="container mx-auto px-6 max-w-4xl">
          <h1 className="text-4xl font-bold mb-2">Cookie Policy</h1>
          <p className="text-gray-500 mb-8">Last updated: January 2025</p>

          <div className="prose prose-lg max-w-none">
            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">1. What Are Cookies</h2>
              <p className="text-gray-700 mb-4">
                Cookies are small text files that are stored on your device when you visit a website. They help websites remember your preferences, understand how you use the site, and improve your overall experience.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">2. How We Use Cookies</h2>
              <p className="text-gray-700 mb-4">
                Lets Build Fun, Inc. uses cookies and similar technologies for the following purposes:
              </p>

              <h3 className="text-xl font-medium mb-2 mt-6">Essential Cookies</h3>
              <p className="text-gray-700 mb-4">
                These cookies are necessary for the website to function properly. They enable core functionality such as security, authentication, and session management. You cannot opt out of these cookies.
              </p>
              <table className="w-full border-collapse mb-6">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="border p-2 text-left">Cookie</th>
                    <th className="border p-2 text-left">Purpose</th>
                    <th className="border p-2 text-left">Duration</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border p-2">session_id</td>
                    <td className="border p-2">User authentication</td>
                    <td className="border p-2">Session</td>
                  </tr>
                  <tr>
                    <td className="border p-2">csrf_token</td>
                    <td className="border p-2">Security protection</td>
                    <td className="border p-2">Session</td>
                  </tr>
                </tbody>
              </table>

              <h3 className="text-xl font-medium mb-2 mt-6">Analytics Cookies</h3>
              <p className="text-gray-700 mb-4">
                These cookies help us understand how visitors interact with our website by collecting and reporting information anonymously.
              </p>
              <table className="w-full border-collapse mb-6">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="border p-2 text-left">Cookie</th>
                    <th className="border p-2 text-left">Purpose</th>
                    <th className="border p-2 text-left">Duration</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border p-2">_ga</td>
                    <td className="border p-2">Google Analytics - visitor tracking</td>
                    <td className="border p-2">2 years</td>
                  </tr>
                  <tr>
                    <td className="border p-2">_gid</td>
                    <td className="border p-2">Google Analytics - session tracking</td>
                    <td className="border p-2">24 hours</td>
                  </tr>
                </tbody>
              </table>

              <h3 className="text-xl font-medium mb-2 mt-6">Functional Cookies</h3>
              <p className="text-gray-700 mb-4">
                These cookies enable enhanced functionality and personalization, such as remembering your preferences and settings.
              </p>
              <table className="w-full border-collapse mb-6">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="border p-2 text-left">Cookie</th>
                    <th className="border p-2 text-left">Purpose</th>
                    <th className="border p-2 text-left">Duration</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border p-2">preferences</td>
                    <td className="border p-2">User preferences</td>
                    <td className="border p-2">1 year</td>
                  </tr>
                  <tr>
                    <td className="border p-2">language</td>
                    <td className="border p-2">Language preference</td>
                    <td className="border p-2">1 year</td>
                  </tr>
                </tbody>
              </table>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">3. Third-Party Cookies</h2>
              <p className="text-gray-700 mb-4">
                We may use third-party services that set their own cookies, including:
              </p>
              <ul className="list-disc pl-6 text-gray-700 mb-4">
                <li><strong>Google Analytics</strong> - For website analytics and performance monitoring</li>
                <li><strong>Stripe</strong> - For secure payment processing</li>
                <li><strong>Intercom</strong> - For customer support chat functionality</li>
              </ul>
              <p className="text-gray-700 mb-4">
                These third parties have their own privacy policies governing how they use cookies.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">4. Managing Cookies</h2>
              <p className="text-gray-700 mb-4">
                You can control and manage cookies in several ways:
              </p>
              <h3 className="text-xl font-medium mb-2 mt-4">Browser Settings</h3>
              <p className="text-gray-700 mb-4">
                Most browsers allow you to block or delete cookies through their settings. Here are links to manage cookies in popular browsers:
              </p>
              <ul className="list-disc pl-6 text-gray-700 mb-4">
                <li><a href="https://support.google.com/chrome/answer/95647" className="text-[#25BDB0] hover:underline" target="_blank" rel="noopener noreferrer">Google Chrome</a></li>
                <li><a href="https://support.mozilla.org/en-US/kb/cookies-information-websites-store-on-your-computer" className="text-[#25BDB0] hover:underline" target="_blank" rel="noopener noreferrer">Mozilla Firefox</a></li>
                <li><a href="https://support.apple.com/guide/safari/manage-cookies-and-website-data-sfri11471/mac" className="text-[#25BDB0] hover:underline" target="_blank" rel="noopener noreferrer">Safari</a></li>
                <li><a href="https://support.microsoft.com/en-us/microsoft-edge/delete-cookies-in-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09" className="text-[#25BDB0] hover:underline" target="_blank" rel="noopener noreferrer">Microsoft Edge</a></li>
              </ul>
              <h3 className="text-xl font-medium mb-2 mt-4">Opt-Out Tools</h3>
              <p className="text-gray-700 mb-4">
                You can opt out of Google Analytics by installing the <a href="https://tools.google.com/dlpage/gaoptout" className="text-[#25BDB0] hover:underline" target="_blank" rel="noopener noreferrer">Google Analytics Opt-out Browser Add-on</a>.
              </p>
              <p className="text-gray-700 mb-4">
                <strong>Note:</strong> Disabling cookies may affect the functionality of our website and limit your ability to use certain features.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">5. Updates to This Policy</h2>
              <p className="text-gray-700 mb-4">
                We may update this Cookie Policy from time to time to reflect changes in our practices or for operational, legal, or regulatory reasons. We will post any changes on this page with an updated revision date.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">6. Contact Us</h2>
              <p className="text-gray-700">
                If you have questions about our use of cookies, please contact us at:
              </p>
              <p className="text-gray-700 mt-4">
                <strong>Lets Build Fun, Inc.</strong><br />
                Email: privacy@letsbuild.fun<br />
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
