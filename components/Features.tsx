import { Search, Clock, Wrench, Settings } from 'lucide-react'

const features = [
  {
    title: "Automotive AI Diagnosis",
    description: "Identify causes and find solutions for auto symptoms and fault codes with our advanced AI system.",
    icon: Settings
  },
  {
    title: "Natural Language Parts Query",
    description: "Easily find complex parts and assembly illustrations using natural language queries.",
    icon: Search
  },
  {
    title: "AI Labor Time App",
    description: "Generate accurate labor time estimates using AI and parts data, eliminating manual calculations.",
    icon: Clock
  },
  {
    title: "Smart Repair Recommendations",
    description: "Get AI-powered suggestions for efficient repair procedures and best practices.",
    icon: Wrench
  }
]

export default function Features() {
  return (
    <section id="features" className="relative py-24 bg-gradient-to-b from-[#1a2e38] via-[#1F3440] to-[#1a2e38] overflow-hidden">
      {/* Subtle grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }}
      />

      {/* Accent glow effects */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#25BDB0]/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#25BDB0]/5 rounded-full blur-3xl" />

      <div className="container relative mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Our AI-Powered Solutions
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Cutting-edge tools designed to transform how automotive professionals work
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative bg-white/[0.03] backdrop-blur-sm border border-white/10 rounded-2xl p-6
                         hover:bg-white/[0.06] hover:border-[#25BDB0]/30 transition-all duration-300
                         hover:shadow-lg hover:shadow-[#25BDB0]/10"
            >
              {/* Icon with gradient background */}
              <div className="mb-5 inline-flex items-center justify-center w-12 h-12 rounded-xl
                              bg-gradient-to-br from-[#25BDB0]/20 to-[#25BDB0]/5
                              border border-[#25BDB0]/20 group-hover:border-[#25BDB0]/40
                              transition-all duration-300">
                <feature.icon className="h-6 w-6 text-[#25BDB0]" />
              </div>

              <h3 className="text-lg font-semibold text-white mb-3 group-hover:text-[#25BDB0] transition-colors">
                {feature.title}
              </h3>

              <p className="text-gray-400 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

