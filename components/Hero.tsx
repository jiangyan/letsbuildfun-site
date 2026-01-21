import { Button } from "@/components/ui/button"
import Image from "next/image"

export default function Hero() {
  return (
    <section className="bg-gradient-to-br from-[#1F3440] via-[#234550] to-[#2C6566] text-white py-24">
      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center gap-12">
        <div className="md:w-1/2 mb-10 md:mb-0">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            Powerful AI Tools for Automotive Excellence
          </h1>
          <p className="text-lg md:text-xl mb-8 text-gray-200 leading-relaxed">
            Empowering technicians and workshops with cutting-edge AI solutions for faster, more accurate diagnostics and repairs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button variant="secondary" size="lg" className="text-lg px-8 py-6">
              Get Started
            </Button>
            <Button variant="outline" size="lg" className="text-lg px-8 py-6 border-white text-white hover:bg-white hover:text-[#1F3440]">
              Learn More
            </Button>
          </div>
        </div>
        <div className="md:w-1/2 flex justify-center">
          <div className="relative w-full max-w-[600px]">
            <Image
              src="/hero.png"
              alt="Powerful AI Tools for Everyone - Database, Analytics, Workflow, and User Management"
              width={800}
              height={450}
              className="rounded-2xl shadow-2xl"
              style={{ width: '100%', height: 'auto' }}
              priority
            />
          </div>
        </div>
      </div>
    </section>
  )
}
