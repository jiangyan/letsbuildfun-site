import Link from 'next/link'
import Image from 'next/image'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-[#1F3440] text-white py-12">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Image src="/logo.svg" alt="Lets Build Fun" width={32} height={32} />
              <span className="text-lg font-bold">Lets Build Fun</span>
            </div>
            <p className="text-gray-300 text-sm">
              Revolutionizing the automotive industry through innovative AI solutions.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Products</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="#features" className="text-gray-300 hover:text-[#25BDB0]">AI Diagnosis</Link></li>
              <li><Link href="#features" className="text-gray-300 hover:text-[#25BDB0]">Parts Query</Link></li>
              <li><Link href="#features" className="text-gray-300 hover:text-[#25BDB0]">Labor Time App</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Legal</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/privacy" className="text-gray-300 hover:text-[#25BDB0]">Privacy Policy</Link></li>
              <li><Link href="/terms" className="text-gray-300 hover:text-[#25BDB0]">Terms of Service</Link></li>
              <li><Link href="/cookies" className="text-gray-300 hover:text-[#25BDB0]">Cookie Policy</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact</h3>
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
            <p>&copy; {currentYear} Lets Build Fun, Inc. All rights reserved.</p>
            <div className="flex space-x-4 mt-4 md:mt-0">
              <Link href="/privacy" className="hover:text-[#25BDB0]">Privacy</Link>
              <Link href="/terms" className="hover:text-[#25BDB0]">Terms</Link>
              <Link href="/cookies" className="hover:text-[#25BDB0]">Cookies</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
