import { motion, useScroll, useTransform } from 'framer-motion'
import {
  BadgeCheck,
  Calendar,
  ChevronRight,
  Home,
  KeyRound,
  Mail,
  MapPin,
  MessageCircle,
  Moon,
  PhoneCall,
  ShieldCheck,
  Sun,
  TrendingUp,
} from 'lucide-react'
import { useState, useEffect, useMemo, useRef } from 'react'
import { toast } from 'react-hot-toast'
import AnimatedCounter from './components/AnimatedCounter.jsx'
import Lightbox from './components/Lightbox.jsx'
import MobileStickyCtas from './components/MobileStickyCtas.jsx'
import Section from './components/Section.jsx'
import TestimonialsCarousel from './components/TestimonialsCarousel.jsx'
import WhatsAppFloat from './components/WhatsAppFloat.jsx'
import { BLOG_POSTS, PROPERTIES_SOLD, SERVICES, STATS, TESTIMONIALS, AGENT } from './config/agent.js'
import { useTheme } from './hooks/useTheme.js'

function buildWhatsAppLink(number, text) {
  const encoded = encodeURIComponent(text || '')
  return `https://wa.me/${number}?text=${encoded}`
}

function Pill({ children }) {
  return (
    <span className="inline-flex items-center rounded-full border border-[rgb(var(--border)/0.65)] bg-[rgb(var(--card)/0.55)] px-3 py-1 text-xs font-semibold text-[rgb(var(--muted))] backdrop-blur">
      {children}
    </span>
  )
}

function PrimaryButton({ href, icon: Icon, children, variant = 'gold' }) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition focus:outline-none focus:ring-4'

  const styles =
    variant === 'gold'
      ? 'bg-[rgb(var(--gold))] text-black hover:brightness-95 focus:ring-[rgb(var(--gold))]/25'
      : 'border border-white/15 bg-white/5 text-white hover:bg-white/10 focus:ring-white/15'

  return (
    <a href={href} className={`${base} ${styles}`}>
      {Icon ? <Icon className="h-4 w-4" /> : null}
      {children}
      <ChevronRight className="h-4 w-4 opacity-70" />
    </a>
  )
}

function HeroGhostButton({ href, icon: Icon, children, isDark }) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition focus:outline-none focus:ring-4'

  const styles = isDark
    ? 'border border-white/15 bg-white/5 text-white hover:bg-white/10 focus:ring-white/15'
    : 'border border-[rgb(var(--border)/0.75)] bg-[rgb(var(--card)/0.7)] text-[rgb(var(--fg))] hover:bg-[rgb(var(--card)/0.85)] focus:ring-[rgb(var(--border)/0.35)]'

  return (
    <a href={href} className={`${base} ${styles}`}>
      {Icon ? <Icon className="h-4 w-4" /> : null}
      {children}
      <ChevronRight className="h-4 w-4 opacity-70" />
    </a>
  )
}

function ServiceIcon({ name }) {
  const Icon =
    name === 'Home'
      ? Home
      : name === 'BadgeCheck'
        ? BadgeCheck
        : name === 'KeyRound'
          ? KeyRound
          : TrendingUp

  return <Icon className="h-5 w-5 text-[rgb(var(--gold))]" />
}

export default function App() {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'
  const [lightbox, setLightbox] = useState({ open: false, url: '', title: '' })
  const [bookingStatus, setBookingStatus] = useState('idle')
  const [bookingError, setBookingError] = useState('')
  const [contactStatus, setContactStatus] = useState('idle')
  const [contactError, setContactError] = useState('')

  const { scrollY } = useScroll()
  const heroY = useTransform(scrollY, [0, 600], [0, 60])

  const heroBackgroundImage = isDark
    ? 'linear-gradient(to bottom, rgba(0,0,0,0.65), rgba(0,0,0,0.2)), url(https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=2400&q=80)'
    : 'linear-gradient(to bottom, rgba(255,255,255,0.72), rgba(255,255,255,0.22)), url(https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=2400&q=80)'

  const navItems = useMemo(
    () => [
      { label: 'About', href: '#about' },
      { label: 'Results', href: '#results' },
      { label: 'Portfolio', href: '#portfolio' },
      { label: 'Testimonials', href: '#testimonials' },
      { label: 'Services', href: '#services' },
      { label: 'Schedule', href: '#schedule' },
      { label: 'Contact', href: '#contact' },
    ],
    [],
  )

  return (
    <div className="min-h-screen bg-[rgb(var(--bg))] text-[rgb(var(--fg))]">
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(1200px_circle_at_20%_0%,rgb(var(--gold)_/_0.18),transparent_52%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(1000px_circle_at_90%_20%,rgb(59_130_246_/_0.18),transparent_55%)]" />
      </div>

      <header className="sticky top-0 z-20 border-b border-[rgb(var(--border)/0.75)] bg-[rgb(var(--card)/0.7)] backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <a href="#" className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-2xl bg-[rgb(var(--card)/0.6)] ring-1 ring-[rgb(var(--border)/0.75)]">
              <ShieldCheck className="h-5 w-5 text-[rgb(var(--gold))]" />
            </div>
            <div>
              <div className="text-sm font-semibold">{AGENT.name}</div>
              <div className="text-xs text-[rgb(var(--muted))]">{AGENT.title}</div>
            </div>
          </a>

          <nav className="hidden items-center gap-6 md:flex">
            {navItems.map((it) => (
              <a
                key={it.href}
                href={it.href}
                className="text-sm font-medium text-[rgb(var(--muted))] transition hover:text-[rgb(var(--fg))]"
              >
                {it.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={buildWhatsAppLink(AGENT.whatsappNumber, AGENT.whatsappPrefill)}
              target="_blank"
              rel="noreferrer"
              className="hidden rounded-xl border border-[rgb(var(--border)/0.75)] bg-[rgb(var(--card)/0.6)] px-3 py-2 text-sm font-semibold transition hover:bg-[rgb(var(--card)/0.8)] sm:inline-flex"
            >
              WhatsApp
            </a>
            <button
              type="button"
              onClick={toggleTheme}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[rgb(var(--border)/0.75)] bg-[rgb(var(--card)/0.6)] transition hover:bg-[rgb(var(--card)/0.8)]"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      <main className="pb-24 sm:pb-0">
        <section className="relative overflow-hidden">
          <motion.div style={{ y: heroY }} className="absolute inset-0 -z-10">
            <div
              className="h-full w-full bg-cover bg-center"
              style={{
                backgroundImage: heroBackgroundImage,
              }}
            />
          </motion.div>
          <div className="mx-auto max-w-6xl px-4 py-20 md:py-28">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="grid gap-10 md:grid-cols-[1.2fr_0.8fr] md:items-center"
            >
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <Pill>
                    <BadgeCheck className="mr-2 h-4 w-4 text-[rgb(var(--gold))]" />
                    RERA: {AGENT.rera}
                  </Pill>
                  <Pill>
                    <MapPin className="mr-2 h-4 w-4 text-[rgb(var(--gold))]" />
                    Serving {AGENT.city}
                  </Pill>
                </div>

                <h1
                  className={`mt-6 font-display text-4xl leading-tight tracking-tight md:text-6xl ${isDark ? 'text-white' : 'text-[rgb(var(--fg))]'
                    }`}
                >
                  {AGENT.tagline}
                </h1>
                <p
                  className={`mt-4 max-w-2xl text-base leading-relaxed md:text-lg ${isDark ? 'text-white/80' : 'text-[rgb(var(--muted))]'
                    }`}
                >
                  Premium guidance for buying, selling, and investing — with verified inventory, sharp negotiation,
                  and a client-first process built on trust.
                </p>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <PrimaryButton href={`tel:${AGENT.phoneTel}`} icon={PhoneCall}>
                    Call Now
                  </PrimaryButton>
                  <HeroGhostButton
                    href={buildWhatsAppLink(AGENT.whatsappNumber, AGENT.whatsappPrefill)}
                    icon={MessageCircle}
                    isDark={isDark}
                  >
                    WhatsApp Chat
                  </HeroGhostButton>
                  <HeroGhostButton href="#schedule" icon={Calendar} isDark={isDark}>
                    Schedule a Meeting
                  </HeroGhostButton>
                </div>

                <div className="mt-10 flex flex-wrap gap-3">
                  {AGENT.areas.map((a) => (
                    <Pill key={a}>{a}</Pill>
                  ))}
                </div>
              </div>

              <div
                className={`rounded-3xl border p-4 shadow-soft backdrop-blur ${isDark
                  ? 'border-white/10 bg-white/5'
                  : 'border-[rgb(var(--border)/0.75)] bg-[rgb(var(--card)/0.7)]'
                  }`}
              >
                <div className="aspect-[4/5] overflow-hidden rounded-2xl">
                  <img
                    src="https://images.unsplash.com/photo-1520975867597-0fbb1d13b827?auto=format&fit=crop&w=1200&q=80"
                    alt="Agent"
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="mt-4 grid gap-2">
                  <div className={`text-sm font-semibold ${isDark ? 'text-white' : ''}`}>{AGENT.name}</div>
                  <div className={`text-sm ${isDark ? 'text-white/70' : 'text-[rgb(var(--muted))]'}`}>{AGENT.title}</div>
                  <div
                    className={`mt-2 rounded-2xl border px-4 py-3 text-xs ${isDark
                      ? 'border-white/10 bg-black/30 text-white/80'
                      : 'border-[rgb(var(--border)/0.75)] bg-[rgb(var(--card)/0.6)] text-[rgb(var(--muted))]'
                      }`}
                  >
                    Available for:
                    <div className={`mt-1 font-semibold ${isDark ? 'text-white' : 'text-[rgb(var(--fg))]'}`}>
                      Home Tours • Pricing Strategy • Closing Support
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <Section
          id="about"
          className="mx-auto max-w-6xl px-4 py-20"
          eyebrow="Meet your agent"
          title="A relationship-first approach to real estate"
          subtitle="Clients work with me for clarity, speed, and a premium experience — from discovery to closing."
        >
          <div className="grid gap-8 md:grid-cols-3">
            <div className="rounded-3xl border border-[rgb(var(--border)/0.75)] bg-[rgb(var(--card)/0.7)] p-6 shadow-soft backdrop-blur">
              <div className="text-sm font-semibold">Personal story</div>
              <p className="mt-3 text-sm leading-relaxed text-[rgb(var(--muted))]">
                I focus on high-integrity transactions with transparent pricing, verified listings, and calm,
                consistent communication.
              </p>
            </div>
            <div className="rounded-3xl border border-[rgb(var(--border)/0.75)] bg-[rgb(var(--card)/0.7)] p-6 shadow-soft backdrop-blur">
              <div className="text-sm font-semibold">Specialization</div>
              <p className="mt-3 text-sm leading-relaxed text-[rgb(var(--muted))]">
                Luxury apartments, resale homes, and investment-driven deals across key growth corridors.
              </p>
            </div>
            <div className="rounded-3xl border border-[rgb(var(--border)/0.75)] bg-[rgb(var(--card)/0.7)] p-6 shadow-soft backdrop-blur">
              <div className="text-sm font-semibold">Trust signals</div>
              <p className="mt-3 text-sm leading-relaxed text-[rgb(var(--muted))]">
                RERA-compliant process, documentation support, and a qualified buyer/tenant pipeline.
              </p>
            </div>
          </div>
        </Section>

        <Section
          id="results"
          className="mx-auto max-w-6xl px-4 pb-20"
          eyebrow="Achievements"
          title="Proven performance — backed by results"
          subtitle="A track record that builds instant trust with new buyers, sellers, and investors."
        >
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {STATS.map((s) => (
              <div
                key={s.label}
                className="rounded-3xl border border-[rgb(var(--border)/0.75)] bg-[rgb(var(--card)/0.7)] p-6 shadow-soft backdrop-blur"
              >
                <div className="font-display text-3xl">
                  <AnimatedCounter value={s.value} suffix={s.suffix} />
                </div>
                <div className="mt-2 text-sm text-[rgb(var(--muted))]">{s.label}</div>
              </div>
            ))}
          </div>
        </Section>

        <Section
          id="portfolio"
          className="mx-auto max-w-6xl px-4 pb-20"
          eyebrow="Sold portfolio"
          title="Recent closings"
          subtitle="A curated snapshot of properties successfully sold across prime locations."
        >
          <div className="grid gap-6 md:grid-cols-2">
            {PROPERTIES_SOLD.map((p) => (
              <div
                key={p.id}
                className="group overflow-hidden rounded-3xl border border-[rgb(var(--border)/0.75)] bg-[rgb(var(--card)/0.7)] shadow-soft backdrop-blur transition hover:-translate-y-0.5 hover:bg-[rgb(var(--card)/0.85)]"
              >
                <button
                  type="button"
                  className="relative block w-full"
                  onClick={() => setLightbox({ open: true, url: p.images[0], title: p.name })}
                >
                  <img
                    src={p.images[0]}
                    alt={p.name}
                    className="h-56 w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                  <div className="absolute left-4 top-4 rounded-full bg-black/60 px-3 py-1 text-xs font-semibold text-white ring-1 ring-white/10">
                    Sold
                  </div>
                </button>
                <div className="p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="text-base font-semibold">{p.name}</div>
                      <div className="mt-1 text-sm text-[rgb(var(--muted))]">{p.type}</div>
                      <div className="mt-2 flex items-center gap-2 text-sm text-[rgb(var(--muted))]">
                        <MapPin className="h-4 w-4" />
                        {p.location}
                      </div>
                    </div>
                    <div className="rounded-2xl border border-[rgb(var(--border)/0.75)] bg-[rgb(var(--card)/0.6)] px-3 py-2 text-xs font-semibold">
                      {p.soldAt}
                    </div>
                  </div>

                  <div className="mt-5 grid grid-cols-3 gap-2">
                    {p.images.slice(0, 3).map((img) => (
                      <button
                        type="button"
                        key={img}
                        onClick={() => setLightbox({ open: true, url: img, title: p.name })}
                        className="overflow-hidden rounded-xl"
                      >
                        <img src={img} alt={p.name} className="h-20 w-full object-cover" loading="lazy" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section
          id="testimonials"
          className="mx-auto max-w-6xl px-4 pb-20"
          eyebrow="Client love"
          title="Testimonials"
          subtitle="High-trust relationships. Smooth closings. Real outcomes."
        >
          <TestimonialsCarousel items={TESTIMONIALS} />
        </Section>

        <Section
          id="services"
          className="mx-auto max-w-6xl px-4 pb-20"
          eyebrow="What I do"
          title="Services designed for speed & confidence"
          subtitle="From discovery to closing — every step is optimized for clarity, safety, and premium results."
        >
          <div className="grid gap-6 md:grid-cols-2">
            {SERVICES.map((s) => (
              <div
                key={s.title}
                className="group rounded-3xl border border-[rgb(var(--border)/0.75)] bg-[rgb(var(--card)/0.7)] p-6 shadow-soft backdrop-blur transition hover:-translate-y-0.5 hover:bg-[rgb(var(--card)/0.85)]"
              >
                <div className="flex items-center gap-3">
                  <div className="grid h-10 w-10 place-items-center rounded-2xl bg-[rgb(var(--card)/0.6)] ring-1 ring-[rgb(var(--border)/0.75)] transition group-hover:ring-[rgb(var(--border))]">
                    <ServiceIcon name={s.icon} />
                  </div>
                  <div className="text-base font-semibold">{s.title}</div>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[rgb(var(--muted))]">{s.description}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section
          id="schedule"
          className="mx-auto max-w-6xl px-4 pb-20"
          eyebrow="Book a meeting"
          title="Schedule a consultation"
          subtitle="Pick a time. Share your goal. I’ll confirm quickly with next steps."
        >
          <div className="grid gap-8 md:grid-cols-[1fr_0.9fr]">
            <form
              className="rounded-3xl border border-[rgb(var(--border)/0.75)] bg-[rgb(var(--card)/0.7)] p-6 shadow-soft backdrop-blur"
              onSubmit={(e) => {
                e.preventDefault()
                  ; (async () => {
                    try {
                      setBookingError('')
                      setBookingStatus('loading')

                      const form = e.currentTarget
                      const fd = new FormData(form)
                      const payload = Object.fromEntries(fd.entries())
                      console.log('Submitting booking:', payload)

                      const res = await fetch('/api/bookings', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(payload),
                      })

                      const data = await res.json().catch(() => ({}))
                      console.log('Booking response:', { status: res.status, data })
                      if (!res.ok) {
                        throw new Error(data?.message || 'Failed to submit booking')
                      }

                      setBookingStatus('success')
                      form.reset()
                      toast.success('Meeting request received! I’ll confirm shortly.')
                      if (data.whatsappUrl) {
                        console.log('WhatsApp URL (agent):', data.whatsappUrl)
                        window.open(data.whatsappUrl, '_blank')
                      }
                      window.setTimeout(() => setBookingStatus('idle'), 4500)
                    } catch (err) {
                      console.error('Booking error:', err)
                      setBookingStatus('error')
                      setBookingError(err?.message || 'Something went wrong')
                      toast.error(err?.message || 'Failed to submit booking. Please try again.')
                    }
                  })()
              }}
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="grid gap-2 text-sm">
                  <span className="font-semibold">Name</span>
                  <input
                    name="name"
                    required
                    className="rounded-xl border border-[rgb(var(--border)/0.75)] bg-[rgb(var(--card)/0.6)] px-3 py-3 outline-none transition focus:border-[rgb(var(--border))]"
                    placeholder="Your full name"
                  />
                </label>
                <label className="grid gap-2 text-sm">
                  <span className="font-semibold">Email</span>
                  <input
                    name="email"
                    required
                    type="email"
                    className="rounded-xl border border-[rgb(var(--border)/0.75)] bg-[rgb(var(--card)/0.6)] px-3 py-3 outline-none transition focus:border-[rgb(var(--border))]"
                    placeholder="you@example.com"
                  />
                </label>
                <label className="grid gap-2 text-sm">
                  <span className="font-semibold">Phone</span>
                  <input
                    name="phone"
                    required
                    className="rounded-xl border border-[rgb(var(--border)/0.75)] bg-[rgb(var(--card)/0.6)] px-3 py-3 outline-none transition focus:border-[rgb(var(--border))]"
                    placeholder="+91..."
                  />
                </label>
                <label className="grid gap-2 text-sm">
                  <span className="font-semibold">Date</span>
                  <input
                    name="date"
                    required
                    type="date"
                    className="rounded-xl border border-[rgb(var(--border)/0.75)] bg-[rgb(var(--card)/0.6)] px-3 py-3 outline-none transition focus:border-[rgb(var(--border))]"
                  />
                </label>
                <label className="grid gap-2 text-sm">
                  <span className="font-semibold">Time</span>
                  <input
                    name="time"
                    required
                    type="time"
                    className="rounded-xl border border-[rgb(var(--border)/0.75)] bg-[rgb(var(--card)/0.6)] px-3 py-3 outline-none transition focus:border-[rgb(var(--border))]"
                  />
                </label>
              </div>

              <label className="mt-4 grid gap-2 text-sm">
                <span className="font-semibold">Meeting purpose</span>
                <select
                  name="purpose"
                  required
                  className="rounded-xl border border-[rgb(var(--border)/0.75)] bg-[rgb(var(--card)/0.6)] px-3 py-3 outline-none transition focus:border-[rgb(var(--border))]"
                >
                  <option value="">Select one</option>
                  <option>Buying a property</option>
                  <option>Selling a property</option>
                  <option>Rent / leasing</option>
                  <option>Investment planning</option>
                </select>
              </label>

              <label className="mt-4 grid gap-2 text-sm">
                <span className="font-semibold">Details</span>
                <textarea
                  name="details"
                  rows={4}
                  className="resize-none rounded-xl border border-[rgb(var(--border)/0.75)] bg-[rgb(var(--card)/0.6)] px-3 py-3 outline-none transition focus:border-[rgb(var(--border))]"
                  placeholder="Budget, location, timeline, etc."
                />
              </label>

              <div className="mt-5">
                <button
                  type="submit"
                  disabled={bookingStatus === 'loading'}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[rgb(var(--gold))] px-4 py-3 text-sm font-semibold text-black transition hover:brightness-95 focus:outline-none focus:ring-4 focus:ring-[rgb(var(--gold))]/25"
                >
                  <Calendar className="h-4 w-4" />
                  {bookingStatus === 'loading' ? 'Sending...' : 'Request booking'}
                </button>
              </div>
            </form>

            <div className="rounded-3xl border border-[rgb(var(--border)/0.75)] bg-[rgb(var(--card)/0.7)] p-6 shadow-soft backdrop-blur">
              <div className="text-sm font-semibold">Instant confirmation</div>
              <p className="mt-2 text-sm leading-relaxed text-[rgb(var(--muted))]">
                Prefer WhatsApp? Send your availability and goal — I’ll reply with a confirmed time and next steps.
              </p>
              <div className="mt-5 grid gap-3">
                <a
                  href={buildWhatsAppLink(AGENT.whatsappNumber, 'Hi, I would like to schedule a consultation. My preferred time is...')}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-2xl border border-[rgb(var(--border)/0.75)] bg-[rgb(var(--card)/0.6)] px-4 py-3 text-sm font-semibold transition hover:bg-[rgb(var(--card)/0.8)]"
                >
                  WhatsApp scheduling
                </a>
                <a
                  href={`tel:${AGENT.phoneTel}`}
                  className="rounded-2xl border border-[rgb(var(--border)/0.75)] bg-[rgb(var(--card)/0.6)] px-4 py-3 text-sm font-semibold transition hover:bg-[rgb(var(--card)/0.8)]"
                >
                  Call for quick booking
                </a>
              </div>
              <div className="mt-6 rounded-2xl border border-[rgb(var(--border)/0.75)] bg-[rgb(var(--card)/0.6)] p-4">
                <div className="text-xs font-semibold uppercase tracking-[0.22em] text-[rgb(var(--muted))]">
                  Availability
                </div>
                <div className="mt-2 text-sm">Mon–Sat • 10:00 AM – 8:00 PM</div>
              </div>
            </div>
          </div>
        </Section>

        <Section
          id="blog"
          className="mx-auto max-w-6xl px-4 pb-20"
          eyebrow="Knowledge"
          title="Real estate tips"
          subtitle="Short, practical guides for confident decisions."
        >
          <div className="grid gap-6 md:grid-cols-3">
            {BLOG_POSTS.map((p) => (
              <div
                key={p.title}
                className="rounded-3xl border border-[rgb(var(--border)/0.75)] bg-[rgb(var(--card)/0.7)] p-6 shadow-soft backdrop-blur transition hover:-translate-y-0.5 hover:bg-[rgb(var(--card)/0.85)]"
              >
                <div className="text-xs font-semibold uppercase tracking-[0.22em] text-[rgb(var(--muted))]">
                  {p.category}
                </div>
                <div className="mt-3 text-base font-semibold">{p.title}</div>
                <div className="mt-2 text-sm text-[rgb(var(--muted))]">{p.date}</div>
                <div className="mt-5 text-sm font-semibold text-[rgb(var(--gold))]">Read soon</div>
              </div>
            ))}
          </div>
        </Section>

        <Section
          id="contact"
          className="mx-auto max-w-6xl px-4 pb-20"
          eyebrow="Get in touch"
          title="Contact"
          subtitle="Reach out for listings, pricing strategy, site visits, or a quick consultation."
        >
          <div className="grid gap-8 md:grid-cols-[1fr_0.9fr]">
            <form
              className="rounded-3xl border border-[rgb(var(--border)/0.75)] bg-[rgb(var(--card)/0.7)] p-6 shadow-soft backdrop-blur"
              onSubmit={(e) => {
                e.preventDefault()
                  ; (async () => {
                    try {
                      setContactError('')
                      setContactStatus('loading')

                      const form = e.currentTarget
                      const fd = new FormData(form)
                      const payload = Object.fromEntries(fd.entries())
                      console.log('Submitting lead:', payload)

                      const res = await fetch('/api/leads', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(payload),
                      })

                      const data = await res.json().catch(() => ({}))
                      console.log('Lead response:', { status: res.status, data })
                      if (!res.ok) {
                        throw new Error(data?.message || 'Failed to submit message')
                      }

                      setContactStatus('success')
                      form.reset()
                      toast.success('Message sent! I’ll reply shortly.')
                      if (data.whatsappUrl) {
                        console.log('WhatsApp URL (agent):', data.whatsappUrl)
                        window.open(data.whatsappUrl, '_blank')
                      }
                      window.setTimeout(() => setContactStatus('idle'), 4500)
                    } catch (err) {
                      console.error('Lead error:', err)
                      setContactStatus('error')
                      setContactError(err?.message || 'Something went wrong')
                      toast.error(err?.message || 'Failed to send message. Please try again.')
                    }
                  })()
              }}
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="grid gap-2 text-sm">
                  <span className="font-semibold">Name</span>
                  <input
                    name="name"
                    required
                    className="rounded-xl border border-[rgb(var(--border)/0.75)] bg-[rgb(var(--card)/0.6)] px-3 py-3 outline-none transition focus:border-[rgb(var(--border))]"
                    placeholder="Your full name"
                  />
                </label>
                <label className="grid gap-2 text-sm">
                  <span className="font-semibold">Email</span>
                  <input
                    name="email"
                    required
                    type="email"
                    className="rounded-xl border border-[rgb(var(--border)/0.75)] bg-[rgb(var(--card)/0.6)] px-3 py-3 outline-none transition focus:border-[rgb(var(--border))]"
                    placeholder="you@example.com"
                  />
                </label>
              </div>

              <label className="mt-4 grid gap-2 text-sm">
                <span className="font-semibold">Message</span>
                <textarea
                  name="message"
                  required
                  rows={5}
                  className="resize-none rounded-xl border border-[rgb(var(--border)/0.75)] bg-[rgb(var(--card)/0.6)] px-3 py-3 outline-none transition focus:border-[rgb(var(--border))]"
                  placeholder="Tell me what you’re looking for..."
                />
              </label>

              <div className="mt-5">
                <button
                  type="submit"
                  disabled={contactStatus === 'loading'}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[rgb(var(--gold))] px-4 py-3 text-sm font-semibold text-black transition hover:brightness-95 focus:outline-none focus:ring-4 focus:ring-[rgb(var(--gold))]/25"
                >
                  <Mail className="h-4 w-4" />
                  {contactStatus === 'loading' ? 'Sending...' : 'Send message'}
                </button>
              </div>
            </form>

            <div className="grid gap-4">
              <div className="rounded-3xl border border-[rgb(var(--border)/0.75)] bg-[rgb(var(--card)/0.7)] p-6 shadow-soft backdrop-blur">
                <div className="text-sm font-semibold">Direct</div>
                <div className="mt-4 grid gap-3 text-sm">
                  <a
                    href={`tel:${AGENT.phoneTel}`}
                    className="flex items-center gap-2 rounded-2xl border border-[rgb(var(--border)/0.75)] bg-[rgb(var(--card)/0.6)] px-4 py-3 transition hover:bg-[rgb(var(--card)/0.8)]"
                  >
                    <PhoneCall className="h-4 w-4" />
                    {AGENT.phoneDisplay}
                  </a>
                  <a
                    href={buildWhatsAppLink(AGENT.whatsappNumber, AGENT.whatsappPrefill)}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 rounded-2xl border border-[rgb(var(--border)/0.75)] bg-[rgb(var(--card)/0.6)] px-4 py-3 transition hover:bg-[rgb(var(--card)/0.8)]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp chat
                  </a>
                  <a
                    href={`https://mail.google.com/mail/?view=cm&fs=1&to=${AGENT.email}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 rounded-2xl border border-[rgb(var(--border)/0.75)] bg-[rgb(var(--card)/0.6)] px-4 py-3 transition hover:bg-[rgb(var(--card)/0.8)]"
                  >
                    <Mail className="h-4 w-4" />
                    {AGENT.email}
                  </a>
                </div>
              </div>

              <div className="overflow-hidden rounded-3xl border border-[rgb(var(--border)/0.75)] bg-[rgb(var(--card)/0.7)] shadow-soft backdrop-blur">
                <div className="border-b border-[rgb(var(--border)/0.75)] p-6">
                  <div className="text-sm font-semibold">Map</div>
                  <div className="mt-2 text-sm text-[rgb(var(--muted))]">
                    Replace this embed with your Google Maps link.
                  </div>
                </div>
                <iframe
                  title="Google Map"
                  className="h-64 w-full"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  src={
                    AGENT.mapEmbedUrl
                      ? AGENT.mapEmbedUrl
                      : `https://www.google.com/maps?q=${encodeURIComponent(AGENT.mapQuery || AGENT.city)}&output=embed`
                  }
                />
              </div>
            </div>
          </div>
        </Section>
      </main>

      <footer className="border-t border-[rgb(var(--border)/0.75)] bg-[rgb(var(--card)/0.6)] backdrop-blur">
        <div className="mx-auto max-w-6xl px-4 py-10">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div>
              <div className="text-sm font-semibold">{AGENT.name}</div>
              <div className="mt-1 text-sm text-[rgb(var(--muted))]">
                Luxury real estate • {AGENT.city}
              </div>
            </div>
            <div className="text-sm text-[rgb(var(--muted))]">
              © {new Date().getFullYear()} {AGENT.name}. All rights reserved.
            </div>
          </div>
        </div>
      </footer>

      <WhatsAppFloat number={AGENT.whatsappNumber} text={AGENT.whatsappPrefill} />
      <MobileStickyCtas
        phoneTel={AGENT.phoneTel}
        whatsappNumber={AGENT.whatsappNumber}
        whatsappText={AGENT.whatsappPrefill}
      />

      <Lightbox
        open={lightbox.open}
        imageUrl={lightbox.url}
        title={lightbox.title}
        onClose={() => setLightbox({ open: false, url: '', title: '' })}
      />
    </div>
  )
}
