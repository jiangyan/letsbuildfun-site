'use client'

import { useState } from 'react'
import Image from 'next/image'
import { JetBrains_Mono } from 'next/font/google'

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
})

type CardData = {
  name: string
  role: string
  company: string
  location: string
  passions: string[]
  stack: string[]
  status: string
  motto: string
}

type StoryData = {
  title: string
  p1: string
  p2: string
  p3: string
}

function JsonLine({ indent, propKey, value, isString = true, isArray = false, isLast = false, color = 'text-[#a5d6ff]' }: {
  indent: number
  propKey: string
  value?: string
  isString?: boolean
  isArray?: boolean
  isLast?: boolean
  color?: string
}) {
  return (
    <div className="leading-7" style={{ paddingLeft: `${indent * 2.5}em` }}>
      <span className="text-[#7ee787]">&quot;{propKey}&quot;</span>
      <span className="text-white">: </span>
      {isArray ? null : (
        <>
          {isString ? (
            <span className={color}>&quot;{value}&quot;</span>
          ) : (
            <span className="text-[#ffa657]">{value}</span>
          )}
          {!isLast && <span className="text-white">,</span>}
        </>
      )}
      {isArray && <span className="text-white">[</span>}
    </div>
  )
}

function JsonArrayItem({ indent, value, isLast = false }: {
  indent: number
  value: string
  isLast?: boolean
}) {
  return (
    <div className="leading-7" style={{ paddingLeft: `${indent * 2.5}em` }}>
      <span className="text-[#a5d6ff]">&quot;{value}&quot;</span>
      {!isLast && <span className="text-white">,</span>}
    </div>
  )
}

// Simple flip icon - two cards with arrow
function FlipIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {/* Back card */}
      <rect x="8" y="4" width="12" height="16" rx="2" opacity="0.4" />
      {/* Front card */}
      <rect x="4" y="4" width="12" height="16" rx="2" />
      {/* Flip arrow */}
      <path d="M20 12h2m0 0l-2-2m2 2l-2 2" strokeWidth="2" />
    </svg>
  )
}

export default function FounderFlipCard({ card, story }: { card: CardData; story: StoryData }) {
  const [isFlipped, setIsFlipped] = useState(false)

  return (
    <div className="lg:w-3/5 w-full" style={{ perspective: '1000px' }}>
      <div
        className="relative w-full cursor-pointer grid"
        onClick={() => setIsFlipped(!isFlipped)}
        style={{
          transformStyle: 'preserve-3d',
          transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
          transition: 'transform 0.7s',
        }}
      >
        {/* Front - JSON Card */}
        <div
          className="w-full col-start-1 row-start-1"
          style={{ backfaceVisibility: 'hidden' }}
        >
          <div className="rounded-xl overflow-hidden shadow-2xl shadow-black/40 border border-white/10">
            {/* Terminal title bar */}
            <div className="bg-[#161b22] px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
                  <div className="w-3 h-3 rounded-full bg-[#febc2e]" />
                  <div className="w-3 h-3 rounded-full bg-[#28c840]" />
                </div>
                <span className={`text-gray-400 text-xs ml-2 ${jetbrainsMono.className}`}>founder.json</span>
              </div>
              <div className="text-gray-500 hover:text-[var(--theme-accent)] transition-colors">
                <FlipIcon className="w-5 h-5" />
              </div>
            </div>

            {/* JSON content */}
            <div className={`bg-[#0d1117] p-5 md:p-6 text-sm md:text-[13px] overflow-x-auto ${jetbrainsMono.className}`}>
              <div className="leading-7">
                <span className="text-white">{'{'}</span>
              </div>
              <JsonLine indent={1} propKey="name" value={card.name} />
              <JsonLine indent={1} propKey="role" value={card.role} />
              <JsonLine indent={1} propKey="company" value={card.company} color="text-[#ffa657]" />
              <JsonLine indent={1} propKey="location" value={card.location} />
              <JsonLine indent={1} propKey="passions" isArray />
              {card.passions.map((p, i) => (
                <JsonArrayItem key={p} indent={2} value={p} isLast={i === card.passions.length - 1} />
              ))}
              <div className="leading-7" style={{ paddingLeft: '2.5em' }}>
                <span className="text-white">],</span>
              </div>
              <JsonLine indent={1} propKey="stack" isArray />
              {card.stack.map((s, i) => (
                <JsonArrayItem key={s} indent={2} value={s} isLast={i === card.stack.length - 1} />
              ))}
              <div className="leading-7" style={{ paddingLeft: '2.5em' }}>
                <span className="text-white">],</span>
              </div>
              <JsonLine indent={1} propKey="status" value={card.status} color="text-[#79c0ff]" />
              <JsonLine indent={1} propKey="motto" value={card.motto} color="text-[#d2a8ff]" isLast />
              <div className="leading-7">
                <span className="text-white">{'}'}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Back - Story Card */}
        <div
          className="w-full col-start-1 row-start-1"
          style={{
            backfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
          }}
        >
          <div className="rounded-xl overflow-hidden shadow-2xl shadow-black/40 border border-white/10 bg-[#0d1117] h-full flex flex-col">
            {/* Title bar */}
            <div className="bg-[#161b22] px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
                  <div className="w-3 h-3 rounded-full bg-[#febc2e]" />
                  <div className="w-3 h-3 rounded-full bg-[#28c840]" />
                </div>
                <span className={`text-gray-400 text-xs ml-2 ${jetbrainsMono.className}`}>story.md</span>
              </div>
              <div className="text-gray-500 hover:text-[var(--theme-accent)] transition-colors">
                <FlipIcon className="w-5 h-5" />
              </div>
            </div>

            {/* Story content - full photo with gradient text overlays */}
            <div className="relative flex-1 min-h-[320px] md:min-h-[380px]">
              {/* Full photo */}
              <Image
                src="/profile.png"
                alt="Jiang Yan"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 1600px"
                quality={100}
                priority
              />

              {/* Left gradient overlay with title */}
              <div className="absolute inset-y-0 left-0 w-[55%] md:w-[45%] bg-gradient-to-r from-[#0d1117] via-[#0d1117]/80 to-transparent flex flex-col justify-start pt-6 md:pt-8 pl-4 md:pl-6 pr-8">
                <h3 className="text-lg md:text-xl font-bold text-white leading-tight">{story.title}</h3>
                <p className="text-xs md:text-sm text-gray-200/90 mt-2 leading-relaxed">{story.p1}</p>
              </div>

              {/* Inscribed text 1 on laptop lid - left side */}
              <div
                className="absolute bottom-[20%] left-[46%] w-[21%] h-[18%] flex items-center justify-center"
                style={{
                  transform: 'translateX(-50%) rotate(3deg)',
                  transformOrigin: 'center center',
                }}
              >
                <p
                  className="text-[12px] text-center"
                  style={{
                    color: 'rgba(245, 240, 235, 0.7)',
                    textShadow: '0 1px 2px rgba(0,0,0,0.6)',
                    lineHeight: '1.5',
                  }}
                >
                  {story.p2}
                </p>
              </div>

              {/* Inscribed text 2 on laptop lid - right side */}
              <div
                className="absolute bottom-[19%] left-[71%] w-[19%] h-[18%] flex items-center justify-center"
                style={{
                  transform: 'translateX(-50%) rotate(3deg)',
                  transformOrigin: 'center center',
                }}
              >
                <p
                  className="text-[12px] text-center"
                  style={{
                    color: 'rgba(245, 240, 235, 0.7)',
                    textShadow: '0 1px 2px rgba(0,0,0,0.6)',
                    lineHeight: '1.5',
                  }}
                >
                  {story.p3}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
