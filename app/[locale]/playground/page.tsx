'use client'

import { useState, useRef, useEffect } from 'react'
import Image from 'next/image'
import { useTheme, themes, ThemeName } from '@/components/ThemeProvider'
import { Check, Palette, Image as ImageIcon, Type, Sparkles } from 'lucide-react'

type Tab = 'theme' | 'image' | 'text'

export default function Playground() {
  const [activeTab, setActiveTab] = useState<Tab>('theme')

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 rounded-xl bg-gradient-to-br from-[var(--theme-accent)]/20 to-[var(--theme-accent)]/5 border border-[var(--theme-accent)]/20">
            <Sparkles className="h-6 w-6 text-[var(--theme-accent)]" />
          </div>
          <h1 className="text-2xl font-bold">Playground</h1>
        </div>
        <p className="text-gray-500 text-sm mb-6">Dev tools for adjusting site visuals</p>

        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setActiveTab('theme')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition ${
              activeTab === 'theme'
                ? 'bg-[var(--theme-accent)] text-black'
                : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
            }`}
          >
            <Palette className="h-4 w-4" />
            Theme
          </button>
          <button
            onClick={() => setActiveTab('image')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition ${
              activeTab === 'image'
                ? 'bg-[var(--theme-accent)] text-black'
                : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
            }`}
          >
            <ImageIcon className="h-4 w-4" />
            Profile Image
          </button>
          <button
            onClick={() => setActiveTab('text')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition ${
              activeTab === 'text'
                ? 'bg-[var(--theme-accent)] text-black'
                : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
            }`}
          >
            <Type className="h-4 w-4" />
            Text Position
          </button>
        </div>

        {activeTab === 'theme' && <ThemeSelector />}
        {activeTab === 'image' && <ImageAdjuster />}
        {activeTab === 'text' && <TextAdjuster />}
      </div>
    </div>
  )
}

// ============ THEME SELECTOR ============
function ThemeSelector() {
  const { theme, setTheme } = useTheme()

  return (
    <>
      <p className="text-gray-400 mb-6">
        Select a color theme to preview across the entire site. Changes persist in your browser.
      </p>

      {/* Theme Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {themes.map((t) => {
          const isActive = theme === t.name
          return (
            <button
              key={t.name}
              onClick={() => setTheme(t.name)}
              className={`group relative p-5 rounded-2xl border-2 text-left transition-all duration-300 ${
                isActive
                  ? 'border-white bg-white/10 shadow-lg shadow-white/5'
                  : 'border-white/10 bg-white/[0.02] hover:border-white/30 hover:bg-white/[0.05]'
              }`}
            >
              {/* Active indicator */}
              {isActive && (
                <div className="absolute top-3 right-3 p-1 rounded-full bg-white">
                  <Check className="h-4 w-4 text-gray-900" />
                </div>
              )}

              {/* Color swatches */}
              <div className="flex gap-2 mb-4">
                <div
                  className="w-12 h-12 rounded-xl shadow-lg border border-white/10"
                  style={{ backgroundColor: t.colors.primary }}
                  title="Primary"
                />
                <div
                  className="w-12 h-12 rounded-xl shadow-lg border border-white/10"
                  style={{ backgroundColor: t.colors.accent }}
                  title="Accent"
                />
                <div
                  className="w-12 h-12 rounded-xl shadow-lg border border-white/10"
                  style={{ backgroundColor: t.colors.secondary }}
                  title="Secondary"
                />
              </div>

              {/* Theme info */}
              <h3 className={`font-semibold text-lg mb-1 ${isActive ? 'text-white' : 'text-gray-200'}`}>
                {t.label}
                {t.name === 'ocean' && (
                  <span className="ml-2 text-xs font-normal text-gray-500">(Default)</span>
                )}
              </h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                {t.description}
              </p>

              {/* Preview bar */}
              <div className="mt-4 h-2 rounded-full overflow-hidden flex">
                <div className="flex-1" style={{ backgroundColor: t.colors.primary }} />
                <div className="w-1/3" style={{ backgroundColor: t.colors.accent }} />
                <div className="w-1/6" style={{ backgroundColor: t.colors.secondary }} />
              </div>
            </button>
          )
        })}
      </div>

      {/* Live Preview Section */}
      <div className="rounded-2xl border border-white/10 overflow-hidden">
        <div className="px-4 py-3 border-b border-white/10 bg-white/[0.02]">
          <h3 className="font-semibold text-sm text-gray-300">Live Preview</h3>
        </div>
        <div className="p-6">
          {/* Mini header preview */}
          <div
            className="rounded-xl p-4 mb-4 transition-colors duration-500"
            style={{ backgroundColor: 'var(--theme-primary-dark)' }}
          >
            <div className="flex items-center justify-between">
              <span className="font-semibold">Lets Build Fun</span>
              <div className="flex gap-4 text-sm">
                <span className="text-gray-400 hover:text-[var(--theme-accent)] cursor-pointer transition-colors">Products</span>
                <span className="text-gray-400 hover:text-[var(--theme-accent)] cursor-pointer transition-colors">About</span>
                <span className="text-gray-400 hover:text-[var(--theme-accent)] cursor-pointer transition-colors">Contact</span>
              </div>
            </div>
          </div>

          {/* Mini hero preview */}
          <div
            className="rounded-xl p-6 mb-4 transition-all duration-500"
            style={{
              background: `linear-gradient(135deg, var(--theme-gradient-from), var(--theme-gradient-via), var(--theme-gradient-to))`
            }}
          >
            <h2 className="text-xl font-bold mb-2">
              AI tools that <span style={{ color: 'var(--theme-accent)' }}>actually work</span>
            </h2>
            <p className="text-gray-300 text-sm mb-4">We build AI solutions that save you real time.</p>
            <div className="flex gap-3">
              <button
                className="px-4 py-2 rounded-full text-sm font-semibold text-black transition-all duration-300"
                style={{ backgroundColor: 'var(--theme-accent)' }}
              >
                Try DocuExtract
              </button>
              <button className="px-4 py-2 rounded-full text-sm font-semibold border border-white/30 hover:bg-white hover:text-gray-900 transition-all">
                Learn More
              </button>
            </div>
          </div>

          {/* Mini card preview */}
          <div className="grid grid-cols-3 gap-3">
            {['Product A', 'Product B', 'Product C'].map((name, i) => (
              <div
                key={i}
                className="rounded-xl p-4 border transition-all duration-300"
                style={{
                  backgroundColor: 'rgba(255,255,255,0.03)',
                  borderColor: 'rgba(var(--theme-accent-rgb), 0.2)'
                }}
              >
                <div
                  className="w-8 h-8 rounded-lg mb-3 flex items-center justify-center"
                  style={{ backgroundColor: 'rgba(var(--theme-accent-rgb), 0.2)' }}
                >
                  <Sparkles className="h-4 w-4" style={{ color: 'var(--theme-accent)' }} />
                </div>
                <h4 className="font-semibold text-sm mb-1">{name}</h4>
                <p className="text-xs text-gray-400">Description text here</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CSS Variables output */}
      <div className="mt-6 rounded-2xl border border-white/10 overflow-hidden">
        <div className="px-4 py-3 border-b border-white/10 bg-white/[0.02]">
          <h3 className="font-semibold text-sm text-gray-300">Current CSS Variables</h3>
        </div>
        <pre className="p-4 text-xs font-mono text-[var(--theme-accent)] overflow-x-auto">
{`[data-theme="${theme}"] {
  --theme-primary-dark: ${themes.find(t => t.name === theme)?.colors.primary};
  --theme-accent: ${themes.find(t => t.name === theme)?.colors.accent};
  --theme-secondary: ${themes.find(t => t.name === theme)?.colors.secondary};
}`}
        </pre>
      </div>
    </>
  )
}

// ============ IMAGE ADJUSTER ============
function ImageAdjuster() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [translate, setTranslate] = useState({ x: -41.5, y: 55.0 })
  const [scale, setScale] = useState(2.70)
  const [isDragging, setIsDragging] = useState(false)
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 })

  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault()
    setIsDragging(true)
    setDragStart({ x: e.clientX, y: e.clientY })
  }

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault()
    const delta = e.deltaY > 0 ? -0.05 : 0.05
    setScale(prev => Math.max(1, Math.min(5, prev + delta)))
  }

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging) return
      const deltaX = e.clientX - dragStart.x
      const deltaY = e.clientY - dragStart.y
      const sensitivity = 0.8
      setTranslate(prev => ({
        x: prev.x + deltaX * sensitivity * 0.5,
        y: prev.y - deltaY * sensitivity * 0.5,
      }))
      setDragStart({ x: e.clientX, y: e.clientY })
    }

    const handleMouseUp = () => setIsDragging(false)

    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove)
      window.addEventListener('mouseup', handleMouseUp)
    }
    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseup', handleMouseUp)
    }
  }, [isDragging, dragStart])

  const cssTransform = `translate(${translate.x.toFixed(1)}%, ${translate.y.toFixed(1)}%) scale(${scale.toFixed(2)})`

  return (
    <>
      <p className="text-gray-400 mb-6">Drag to pan, scroll to zoom. Adjust the profile image position.</p>

      <div className="flex gap-8 items-start">
        <div
          ref={containerRef}
          className="relative w-[300px] h-[300px] rounded-full overflow-hidden border-4 border-[var(--theme-accent)]/40 cursor-move"
          onMouseDown={handleMouseDown}
          onWheel={handleWheel}
        >
          <Image
            src="/profile.png"
            alt="Profile"
            fill
            className="object-cover pointer-events-none"
            style={{ transform: cssTransform }}
            sizes="800px"
            draggable={false}
          />
        </div>

        <div className="space-y-4">
          <div className="bg-black/50 p-4 rounded-lg font-mono text-sm">
            <div>translateX: {translate.x.toFixed(1)}%</div>
            <div>translateY: {translate.y.toFixed(1)}%</div>
            <div>scale: {scale.toFixed(2)}</div>
          </div>
          <div>
            <h3 className="font-semibold mb-2">CSS Transform:</h3>
            <pre className="bg-black/50 p-3 rounded text-[var(--theme-accent)] text-xs break-all">
              {cssTransform}
            </pre>
          </div>
        </div>
      </div>
    </>
  )
}

// ============ TEXT ADJUSTER ============
function TextAdjuster() {
  const containerRef = useRef<HTMLDivElement>(null)

  // Text 1 state
  const [pos1, setPos1] = useState({ x: 35, y: 75 })
  const [rot1, setRot1] = useState(3)
  const [size1, setSize1] = useState(11)
  const [width1, setWidth1] = useState(30)

  // Text 2 state
  const [pos2, setPos2] = useState({ x: 65, y: 75 })
  const [rot2, setRot2] = useState(3)
  const [size2, setSize2] = useState(11)
  const [width2, setWidth2] = useState(30)

  const [activeBox, setActiveBox] = useState<1 | 2 | null>(null)
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 })

  const text1 = "I build AI tools that save people real time on real tasks."
  const text2 = "Not demos — actual products you can use today."

  const handleMouseDown = (box: 1 | 2) => (e: React.MouseEvent) => {
    e.preventDefault()
    setActiveBox(box)
    setDragStart({ x: e.clientX, y: e.clientY })
  }

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!activeBox || !containerRef.current) return
      const rect = containerRef.current.getBoundingClientRect()
      const deltaX = e.clientX - dragStart.x
      const deltaY = e.clientY - dragStart.y
      const deltaXPercent = (deltaX / rect.width) * 100
      const deltaYPercent = (deltaY / rect.height) * 100

      const setPos = activeBox === 1 ? setPos1 : setPos2
      setPos(prev => ({
        x: Math.max(0, Math.min(100, prev.x + deltaXPercent)),
        y: Math.max(0, Math.min(100, prev.y + deltaYPercent)),
      }))
      setDragStart({ x: e.clientX, y: e.clientY })
    }

    const handleMouseUp = () => setActiveBox(null)

    if (activeBox) {
      window.addEventListener('mousemove', handleMouseMove)
      window.addEventListener('mouseup', handleMouseUp)
    }
    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseup', handleMouseUp)
    }
  }, [activeBox, dragStart])

  const bottom1 = 100 - pos1.y
  const bottom2 = 100 - pos2.y

  const css1 = `/* Text 1 */
bottom-[${bottom1.toFixed(0)}%] left-[${pos1.x.toFixed(0)}%] w-[${width1}%]
transform: translateX(-50%) rotate(${rot1}deg)
font-size: ${size1}px`

  const css2 = `/* Text 2 */
bottom-[${bottom2.toFixed(0)}%] left-[${pos2.x.toFixed(0)}%] w-[${width2}%]
transform: translateX(-50%) rotate(${rot2}deg)
font-size: ${size2}px`

  return (
    <>
      <p className="text-gray-400 mb-6">Drag each text box separately. Two texts to avoid the Apple logo.</p>

      {/* Controls for Text 1 */}
      <div className="mb-4 p-4 bg-blue-900/30 rounded-lg border border-blue-500/30">
        <h3 className="font-semibold text-blue-400 mb-3">Text 1: &quot;I build AI tools...&quot;</h3>
        <div className="flex flex-wrap gap-4">
          <div>
            <label className="block text-xs text-gray-400 mb-1">Rotation</label>
            <input type="range" min="-15" max="15" step="0.5" value={rot1}
              onChange={(e) => setRot1(parseFloat(e.target.value))} className="w-24" />
            <span className="ml-2 text-xs">{rot1}°</span>
          </div>
          <div>
            <label className="block text-xs text-gray-400 mb-1">Size</label>
            <input type="range" min="8" max="16" step="1" value={size1}
              onChange={(e) => setSize1(parseInt(e.target.value))} className="w-24" />
            <span className="ml-2 text-xs">{size1}px</span>
          </div>
          <div>
            <label className="block text-xs text-gray-400 mb-1">Width</label>
            <input type="range" min="15" max="50" step="1" value={width1}
              onChange={(e) => setWidth1(parseInt(e.target.value))} className="w-24" />
            <span className="ml-2 text-xs">{width1}%</span>
          </div>
        </div>
      </div>

      {/* Controls for Text 2 */}
      <div className="mb-6 p-4 bg-orange-900/30 rounded-lg border border-orange-500/30">
        <h3 className="font-semibold text-orange-400 mb-3">Text 2: &quot;Not demos...&quot;</h3>
        <div className="flex flex-wrap gap-4">
          <div>
            <label className="block text-xs text-gray-400 mb-1">Rotation</label>
            <input type="range" min="-15" max="15" step="0.5" value={rot2}
              onChange={(e) => setRot2(parseFloat(e.target.value))} className="w-24" />
            <span className="ml-2 text-xs">{rot2}°</span>
          </div>
          <div>
            <label className="block text-xs text-gray-400 mb-1">Size</label>
            <input type="range" min="8" max="16" step="1" value={size2}
              onChange={(e) => setSize2(parseInt(e.target.value))} className="w-24" />
            <span className="ml-2 text-xs">{size2}px</span>
          </div>
          <div>
            <label className="block text-xs text-gray-400 mb-1">Width</label>
            <input type="range" min="15" max="50" step="1" value={width2}
              onChange={(e) => setWidth2(parseInt(e.target.value))} className="w-24" />
            <span className="ml-2 text-xs">{width2}%</span>
          </div>
        </div>
      </div>

      {/* Image container */}
      <div
        ref={containerRef}
        className="relative w-full max-w-2xl aspect-square bg-[#0d1117] rounded-xl overflow-hidden border border-white/10"
      >
        <Image src="/profile.png" alt="Profile" fill className="object-cover" sizes="800px" />

        {/* Text Box 1 - Blue */}
        <div
          className="absolute cursor-move select-none"
          style={{
            left: `${pos1.x}%`,
            bottom: `${bottom1}%`,
            width: `${width1}%`,
            transform: `translateX(-50%) rotate(${rot1}deg)`,
          }}
          onMouseDown={handleMouseDown(1)}
        >
          <p
            className="text-center leading-relaxed border-2 border-dashed border-blue-500 p-2 rounded bg-black/30"
            style={{
              color: 'rgba(180, 190, 200, 0.6)',
              textShadow: '0 1px 1px rgba(0,0,0,0.5)',
              fontSize: `${size1}px`,
            }}
          >
            {text1}
          </p>
        </div>

        {/* Text Box 2 - Orange */}
        <div
          className="absolute cursor-move select-none"
          style={{
            left: `${pos2.x}%`,
            bottom: `${bottom2}%`,
            width: `${width2}%`,
            transform: `translateX(-50%) rotate(${rot2}deg)`,
          }}
          onMouseDown={handleMouseDown(2)}
        >
          <p
            className="text-center leading-relaxed border-2 border-dashed border-orange-500 p-2 rounded bg-black/30"
            style={{
              color: 'rgba(180, 190, 200, 0.6)',
              textShadow: '0 1px 1px rgba(0,0,0,0.5)',
              fontSize: `${size2}px`,
            }}
          >
            {text2}
          </p>
        </div>

        {/* Position indicators */}
        <div className="absolute top-2 left-2 bg-blue-900/80 px-2 py-1 rounded text-xs font-mono">
          T1: {pos1.x.toFixed(0)}%, {bottom1.toFixed(0)}%
        </div>
        <div className="absolute top-2 right-2 bg-orange-900/80 px-2 py-1 rounded text-xs font-mono">
          T2: {pos2.x.toFixed(0)}%, {bottom2.toFixed(0)}%
        </div>
      </div>

      {/* CSS Output */}
      <div className="mt-6 max-w-2xl grid grid-cols-2 gap-4">
        <div>
          <h3 className="font-semibold mb-2 text-blue-400">Text 1 CSS:</h3>
          <pre className="bg-black/50 p-3 rounded-lg text-xs font-mono text-[var(--theme-accent)] whitespace-pre-wrap">
{css1}
          </pre>
        </div>
        <div>
          <h3 className="font-semibold mb-2 text-orange-400">Text 2 CSS:</h3>
          <pre className="bg-black/50 p-3 rounded-lg text-xs font-mono text-[var(--theme-accent)] whitespace-pre-wrap">
{css2}
          </pre>
        </div>
      </div>
    </>
  )
}
